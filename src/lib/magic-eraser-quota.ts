import { randomUUID } from 'node:crypto';
import type { PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { getMagicEraserDbPool } from '@/lib/magic-eraser-db';

const DAILY_LIMIT = 10;

type UsageRow = RowDataPacket & {
  successful_count: number;
};

type PendingRow = RowDataPacket & {
  pending_count: number | string;
};

type ReservationRow = RowDataPacket & {
  visitor_hash: string;
  usage_date: string;
  status: 'pending' | 'succeeded' | 'cancelled' | 'expired';
  is_active: number;
};

export type ReserveResult =
  | { allowed: true; reservationId: string; remaining: number }
  | { allowed: false; remaining: number };

function getCairoDate(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${values.year}-${values.month}-${values.day}`;
}

async function lockDailyUsage(
  connection: PoolConnection,
  visitorHash: string,
  usageDate: string
): Promise<number> {
  await connection.execute(
    `INSERT IGNORE INTO magic_eraser_daily_usage
      (visitor_hash, usage_date, successful_count)
     VALUES (?, ?, 0)`,
    [visitorHash, usageDate]
  );

  const [rows] = await connection.execute<UsageRow[]>(
    `SELECT successful_count
     FROM magic_eraser_daily_usage
     WHERE visitor_hash = ? AND usage_date = ?
     FOR UPDATE`,
    [visitorHash, usageDate]
  );

  if (!rows[0]) {
    throw new Error('Unable to lock daily usage row');
  }

  return Number(rows[0].successful_count);
}

export async function reserveMagicEraserAttempt(
  visitorHash: string
): Promise<ReserveResult> {
  const pool = getMagicEraserDbPool();
  const connection = await pool.getConnection();
  const usageDate = getCairoDate();

  try {
    await connection.beginTransaction();

    const successfulCount = await lockDailyUsage(
      connection,
      visitorHash,
      usageDate
    );

    await connection.execute(
      `UPDATE magic_eraser_reservations
       SET status = 'expired'
       WHERE visitor_hash = ?
         AND usage_date = ?
         AND status = 'pending'
         AND expires_at <= UTC_TIMESTAMP(3)`,
      [visitorHash, usageDate]
    );

    const [pendingRows] = await connection.execute<PendingRow[]>(
      `SELECT COUNT(*) AS pending_count
       FROM magic_eraser_reservations
       WHERE visitor_hash = ?
         AND usage_date = ?
         AND status = 'pending'
         AND expires_at > UTC_TIMESTAMP(3)`,
      [visitorHash, usageDate]
    );

    const pendingCount = Number(pendingRows[0]?.pending_count ?? 0);
    const remaining = Math.max(0, DAILY_LIMIT - successfulCount - pendingCount);

    if (remaining <= 0) {
      await connection.commit();
      return { allowed: false, remaining: 0 };
    }

    const reservationId = randomUUID();

    await connection.execute(
      `INSERT INTO magic_eraser_reservations
        (reservation_id, visitor_hash, usage_date, status, expires_at)
       VALUES (?, ?, ?, 'pending', DATE_ADD(UTC_TIMESTAMP(3), INTERVAL 10 MINUTE))`,
      [reservationId, visitorHash, usageDate]
    );

    await connection.commit();

    return {
      allowed: true,
      reservationId,
      remaining: remaining - 1,
    };
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function completeMagicEraserAttempt(
  visitorHash: string,
  reservationId: string
): Promise<boolean> {
  const pool = getMagicEraserDbPool();
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [initialRows] = await connection.execute<ReservationRow[]>(
      `SELECT visitor_hash, DATE_FORMAT(usage_date, '%Y-%m-%d') AS usage_date, status,
              (expires_at > UTC_TIMESTAMP(3)) AS is_active
       FROM magic_eraser_reservations
       WHERE reservation_id = ?`,
      [reservationId]
    );

    const initial = initialRows[0];

    if (!initial || initial.visitor_hash !== visitorHash) {
      await connection.rollback();
      return false;
    }

    if (initial.status === 'succeeded') {
      await connection.commit();
      return true;
    }

    if (initial.status !== 'pending' || !Number(initial.is_active)) {
      await connection.execute(
        `UPDATE magic_eraser_reservations
         SET status = 'expired'
         WHERE reservation_id = ? AND status = 'pending'
           AND expires_at <= UTC_TIMESTAMP(3)`,
        [reservationId]
      );
      await connection.commit();
      return false;
    }

    const [usageRows] = await connection.execute<UsageRow[]>(
      `SELECT successful_count
       FROM magic_eraser_daily_usage
       WHERE visitor_hash = ? AND usage_date = ?
       FOR UPDATE`,
      [visitorHash, initial.usage_date]
    );

    if (!usageRows[0]) {
      await connection.rollback();
      return false;
    }

    const [reservationRows] = await connection.execute<ReservationRow[]>(
      `SELECT visitor_hash, DATE_FORMAT(usage_date, '%Y-%m-%d') AS usage_date, status,
              (expires_at > UTC_TIMESTAMP(3)) AS is_active
       FROM magic_eraser_reservations
       WHERE reservation_id = ?
       FOR UPDATE`,
      [reservationId]
    );

    const reservation = reservationRows[0];

    if (!reservation || reservation.visitor_hash !== visitorHash) {
      await connection.rollback();
      return false;
    }

    if (reservation.status === 'succeeded') {
      await connection.commit();
      return true;
    }

    if (reservation.status !== 'pending' || !Number(reservation.is_active)) {
      await connection.commit();
      return false;
    }

    if (Number(usageRows[0].successful_count) >= DAILY_LIMIT) {
      await connection.rollback();
      return false;
    }

    const [usageUpdate] = await connection.execute<ResultSetHeader>(
      `UPDATE magic_eraser_daily_usage
       SET successful_count = successful_count + 1
       WHERE visitor_hash = ? AND usage_date = ?
         AND successful_count < ?`,
      [visitorHash, reservation.usage_date, DAILY_LIMIT]
    );

    if (usageUpdate.affectedRows !== 1) {
      await connection.rollback();
      return false;
    }

    const [reservationUpdate] = await connection.execute<ResultSetHeader>(
      `UPDATE magic_eraser_reservations
       SET status = 'succeeded', completed_at = UTC_TIMESTAMP(3)
       WHERE reservation_id = ? AND status = 'pending'
         AND expires_at > UTC_TIMESTAMP(3)`,
      [reservationId]
    );

    if (reservationUpdate.affectedRows !== 1) {
      await connection.rollback();
      return false;
    }

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function cancelMagicEraserAttempt(
  visitorHash: string,
  reservationId: string
): Promise<boolean> {
  const pool = getMagicEraserDbPool();
  const [result] = await pool.execute<ResultSetHeader>(
    `UPDATE magic_eraser_reservations
     SET status = CASE
       WHEN expires_at <= UTC_TIMESTAMP(3) THEN 'expired'
       ELSE 'cancelled'
     END
     WHERE reservation_id = ?
       AND visitor_hash = ?
       AND status = 'pending'`,
    [reservationId, visitorHash]
  );

  return result.affectedRows === 1;
}




