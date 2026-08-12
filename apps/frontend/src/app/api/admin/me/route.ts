import { NextRequest, NextResponse } from "next/server";
import { getAdminUser, unauthorized } from "@/lib/admin/requireAuth";

export async function GET(req: NextRequest) {
  const user = getAdminUser(req);
  if (!user) return unauthorized();
  return NextResponse.json({ ok: true, username: user });
}