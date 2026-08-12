import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "@/lib/admin/db";
import { getAdminUser, unauthorized } from "@/lib/admin/requireAuth";
import {
  cleanProduct,
  isValidProduct,
  type ProductPayload,
} from "@/lib/admin/productFields";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!getAdminUser(req)) return unauthorized();
  try {
    const { id } = await params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const body = await req.json().catch(() => null);
    const payload: ProductPayload = cleanProduct(body ?? {});
    const invalid = isValidProduct(payload);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }

    const db = getAdminDb();
    const { data, error } = await db
      .from("products")
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", productId)
      .select("*")
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("[admin/products PUT]", err);
    return NextResponse.json({ error: "Error al actualizar el producto" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!getAdminUser(req)) return unauthorized();
  try {
    const { id } = await params;
    const productId = Number(id);
    if (!Number.isInteger(productId)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }
    const db = getAdminDb();
    const { data, error } = await db
      .from("products")
      .delete()
      .eq("id", productId)
      .select("id")
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin/products DELETE]", err);
    return NextResponse.json({ error: "Error al eliminar el producto" }, { status: 500 });
  }
}