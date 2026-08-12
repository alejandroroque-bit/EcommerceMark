import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/admin/db";
import { getAdminUser, unauthorized } from "@/lib/admin/requireAuth";
import {
  cleanProduct,
  isValidProduct,
  type ProductPayload,
} from "@/lib/admin/productFields";

export async function GET(req: NextRequest) {
  if (!getAdminUser(req)) return unauthorized();
  try {
    const db = getAdminDb();
    const { data, error } = await db.from("products").select("*").order("id");
    if (error) throw error;
    return NextResponse.json({ data: data ?? [] });
  } catch (err) {
    console.error("[admin/products GET]", err);
    return NextResponse.json({ error: "Error al listar productos" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!getAdminUser(req)) return unauthorized();
  try {
    const body = await req.json().catch(() => null);
    const payload: ProductPayload = cleanProduct(body ?? {});
    const invalid = isValidProduct(payload);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }

    const db = getAdminDb();
    const { data: maxRow } = await db
      .from("products")
      .select("id")
      .order("id", { ascending: false })
      .limit(1);
    const id = Number(maxRow?.[0]?.id ?? 0) + 1;

    const { data, error } = await db
      .from("products")
      .insert({ id, ...payload })
      .select("*")
      .single();
    if (error) throw error;

    return NextResponse.json({ ok: true, data }, { status: 201 });
  } catch (err) {
    console.error("[admin/products POST]", err);
    return NextResponse.json({ error: "Error al crear el producto" }, { status: 500 });
  }
}