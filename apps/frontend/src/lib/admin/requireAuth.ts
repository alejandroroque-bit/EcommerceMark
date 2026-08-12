import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, verifyToken } from "./session";

export function getAdminUser(req: NextRequest): string | null {
  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  return verifyToken(token);
}

export function unauthorized(): NextResponse {
  return NextResponse.json({ error: "No autorizado" }, { status: 401 });
}