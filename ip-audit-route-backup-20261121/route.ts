import { NextRequest, NextResponse } from "next/server";
import { isIP } from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const token = process.env.IP_AUDIT_TOKEN;
  const suppliedToken = request.headers.get("x-audit-token");

  if (!token || !suppliedToken || suppliedToken !== token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const realIp = request.headers.get("x-real-ip")?.trim() || null;
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwarded = request.headers.get("forwarded");

  const forwardedValues = forwardedFor
    ? forwardedFor.split(",").map((value) => value.trim()).filter(Boolean)
    : [];

  const lastForwardedValue = forwardedValues.at(-1) || null;

  return NextResponse.json({
    headers: {
      xRealIp: realIp,
      xForwardedFor: forwardedFor,
      forwarded,
    },
    validation: {
      xRealIp: realIp ? isIP(realIp) : 0,
      lastXForwardedFor: lastForwardedValue
        ? isIP(lastForwardedValue)
        : 0,
    },
  });
}