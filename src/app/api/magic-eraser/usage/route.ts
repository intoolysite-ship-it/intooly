import { NextRequest, NextResponse } from 'next/server';
import { getMagicEraserVisitor } from '@/lib/magic-eraser-identity';
import {
  reserveMagicEraserAttempt,
  completeMagicEraserAttempt,
  cancelMagicEraserAttempt,
} from '@/lib/magic-eraser-quota';

export const runtime = 'nodejs';

const MAX_BODY_SIZE = 4096;
const RESERVATION_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type UsageRequest = {
  action?: unknown;
  reservationId?: unknown;
};

export async function POST(request: NextRequest): Promise<NextResponse> {
  const origin = request.headers.get('origin');

  const expectedOrigin =
    process.env.NODE_ENV === 'production'
      ? 'https://intooly.com'
      : request.nextUrl.origin;

  if (origin && origin !== expectedOrigin) {
    return NextResponse.json(
      { success: false, error: 'الطلب غير مسموح.' },
      { status: 403 }
    );
  }

  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json(
      { success: false, error: 'الطلب غير مسموح.' },
      { status: 403 }
    );
  }

  const contentType = request.headers.get('content-type') || '';

  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json(
      { success: false, error: 'نوع الطلب غير مدعوم.' },
      { status: 415 }
    );
  }

  const contentLengthHeader = request.headers.get('content-length');

  if (contentLengthHeader !== null) {
    if (!/^\d+$/.test(contentLengthHeader)) {
      return NextResponse.json(
        { success: false, error: 'حجم الطلب غير صالح.' },
        { status: 400 }
      );
    }

    if (Number(contentLengthHeader) > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, error: 'حجم الطلب أكبر من المسموح.' },
        { status: 413 }
      );
    }
  }

  let body: UsageRequest;

  try {
    const reader = request.body?.getReader();

    if (!reader) {
      return NextResponse.json(
        { success: false, error: 'بيانات الطلب فارغة.' },
        { status: 400 }
      );
    }

    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalBytes += value.byteLength;

      if (totalBytes > MAX_BODY_SIZE) {
        await reader.cancel().catch(() => undefined);

        return NextResponse.json(
          { success: false, error: 'حجم الطلب أكبر من المسموح.' },
          { status: 413 }
        );
      }

      chunks.push(value);
    }

    const bytes = new Uint8Array(totalBytes);
    let offset = 0;

    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }

    const rawBody = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    body = JSON.parse(rawBody) as UsageRequest;
  } catch {
    return NextResponse.json(
      { success: false, error: 'بيانات الطلب غير صالحة.' },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { success: false, error: 'بيانات الطلب غير صالحة.' },
      { status: 400 }
    );
  }

  const action = body.action;

  if (!['reserve', 'complete', 'cancel'].includes(String(action))) {
    return NextResponse.json(
      { success: false, error: 'العملية المطلوبة غير معروفة.' },
      { status: 400 }
    );
  }

  if (
    action !== 'reserve' &&
    (typeof body.reservationId !== 'string' ||
      !RESERVATION_ID_PATTERN.test(body.reservationId))
  ) {
    return NextResponse.json(
      { success: false, error: 'معرّف الحجز غير صالح.' },
      { status: 400 }
    );
  }

  const cookieCarrier = NextResponse.json({});
  const respond = (data: unknown, status = 200) =>
    NextResponse.json(data, {
      status,
      headers: new Headers(cookieCarrier.headers),
    });

  try {
    const visitorHash = getMagicEraserVisitor(request, cookieCarrier);

    if (action === 'reserve') {
      const result = await reserveMagicEraserAttempt(visitorHash);

      if (!result.allowed) {
        return respond(
          {
            success: false,
            error: 'وصلت إلى الحد اليومي للمحاولات.',
            remaining: 0,
          },
          429
        );
      }

      return respond({
        success: true,
        reservationId: result.reservationId,
        remaining: result.remaining,
      });
    }

    const reservationId = body.reservationId as string;

    if (action === 'complete') {
      const completed = await completeMagicEraserAttempt(
        visitorHash,
        reservationId
      );

      if (!completed) {
        return respond(
          {
            success: false,
            error: 'تعذر تأكيد المحاولة. قد يكون الحجز منتهي الصلاحية.',
          },
          409
        );
      }

      return respond({ success: true });
    }

    const cancelled = await cancelMagicEraserAttempt(
      visitorHash,
      reservationId
    );

    if (!cancelled) {
      return respond(
        {
          success: false,
          error: 'تعذر إلغاء الحجز أو أنه لم يعد نشطًا.',
        },
        409
      );
    }

    return respond({ success: true });
  } catch {
    return respond(
      {
        success: false,
        error: 'تعذر تنفيذ الطلب حاليًا. يرجى المحاولة لاحقًا.',
      },
      503
    );
  }
}

