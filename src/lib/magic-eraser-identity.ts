import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import type { NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'intooly_magic_eraser_visitor';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

function getSecret(): Buffer {
  const value = process.env.MAGIC_ERASER_SECRET;

  if (!value || !/^[a-f0-9]{64}$/i.test(value)) {
    throw new Error('Invalid MAGIC_ERASER_SECRET configuration');
  }

  return Buffer.from(value, 'hex');
}

function signVisitorId(visitorId: string, secret: Buffer): string {
  return createHmac('sha256', secret)
    .update(`magic-eraser-cookie:${visitorId}`)
    .digest('hex');
}

function isValidCookie(value: string, secret: Buffer): string | null {
  const parts = value.split('.');

  if (parts.length !== 2) return null;

  const [visitorId, signature] = parts;

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitorId) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    return null;
  }

  const expected = Buffer.from(signVisitorId(visitorId, secret), 'hex');
  const received = Buffer.from(signature, 'hex');

  if (received.length !== expected.length) return null;

  return timingSafeEqual(received, expected) ? visitorId : null;
}

export function getMagicEraserVisitor(
  request: NextRequest,
  response: NextResponse
): string {
  const secret = getSecret();
  const cookieValue = request.cookies.get(COOKIE_NAME)?.value ?? '';

  let visitorId = isValidCookie(cookieValue, secret);

  if (!visitorId) {
    visitorId = randomUUID();

    response.cookies.set({
      name: COOKIE_NAME,
      value: `${visitorId}.${signVisitorId(visitorId, secret)}`,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: COOKIE_MAX_AGE,
    });
  }

  return createHmac('sha256', secret)
    .update(`magic-eraser-visitor-hash:${visitorId}`)
    .digest('hex');
}
