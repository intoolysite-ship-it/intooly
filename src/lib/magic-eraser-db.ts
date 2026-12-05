import mysql, { type Pool } from 'mysql2/promise';

const globalForMagicEraser = globalThis as typeof globalThis & {
  magicEraserDbPool?: Pool;
};

function createPool(): Pool {
  const required = [
    'MYSQL_HOST',
    'MYSQL_DATABASE',
    'MYSQL_USER',
    'MYSQL_PASSWORD',
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing Magic Eraser database environment variables: ${missing.join(', ')}`
    );
  }

  const port = Number(process.env.MYSQL_PORT || 3306);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid MYSQL_PORT configuration');
  }

  return mysql.createPool({
    host: process.env.MYSQL_HOST,
    port,
    database: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    waitForConnections: true,
    connectionLimit: 3,
    maxIdle: 1,
    idleTimeout: 60000,
    queueLimit: 10,
    charset: 'utf8mb4',
    timezone: '+00:00',
    dateStrings: true,
    multipleStatements: false,
  });
}

export function getMagicEraserDbPool(): Pool {
  if (!globalForMagicEraser.magicEraserDbPool) {
    globalForMagicEraser.magicEraserDbPool = createPool();
  }

  return globalForMagicEraser.magicEraserDbPool;
}

