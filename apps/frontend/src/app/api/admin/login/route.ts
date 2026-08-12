import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/admin/db";
import { verifyPassword } from "@/lib/admin/password";
import { createToken, adminCookieOptions, ADMIN_COOKIE } from "@/lib/admin/session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const username =
      typeof body?.username === "string" ? body.username.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username || !password) {
      return NextResponse.json({ error: "Usuario y contraseña requeridos" }, { status: 400 });
    }

    const db = getAdminDb();
    const { data, error } = await db
      .from("admins")
      .select("username, password_hash")
      .eq("username", username)
      .limit(1)
      .maybeSingle();
    if (error) throw error;

    if (!data || !verifyPassword(password, data.password_hash)) {
      return NextResponse.json({ error: "Credenciales inválidas" }, { status: 401 });
    }

    const res = NextResponse.json({ ok: true, username: data.username });
    res.cookies.set(ADMIN_COOKIE, createToken(data.username), adminCookieOptions);
    return res;
  } catch (err) {
    console.error("[admin/login]", err);
    return NextResponse.json({ error: "Error del servidor" }, { status: 500 });
  }
}