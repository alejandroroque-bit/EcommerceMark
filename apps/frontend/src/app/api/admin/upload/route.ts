import { NextRequest, NextResponse } from "next/server";
import { getAdminUser, unauthorized } from "@/lib/admin/requireAuth";
import { getStorageAdmin, STORAGE_BUCKET } from "@/lib/admin/storage";

const ALLOWED_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

const MAX_BYTES = 15 * 1024 * 1024;

function cleanSegment(seg: string): string {
  return seg.replace(/[\\:*?"<>|#%{}\^~\[\]]/g, "-").trim();
}

export async function POST(req: NextRequest) {
  if (!getAdminUser(req)) return unauthorized();
  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") ?? "").trim();

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "Selecciona un archivo" }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json({ error: "Formato no permitido (usa PNG, JPG, WEBP o PDF)" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "El archivo supera el límite de 15 MB" }, { status: 400 });
    }
    if (!folder) {
      return NextResponse.json({ error: "Falta la carpeta de destino" }, { status: 400 });
    }

    const cleanFolder = folder
      .split("/")
      .map(cleanSegment)
      .filter(Boolean)
      .join("/");

    const base = file.name.split(/[\\/]/).pop() ?? "archivo";
    const name = cleanSegment(base).replace(/\s+/g, " ").trim();
    const objectPath = `${cleanFolder}/${name}`;

    const storage = getStorageAdmin();
    const { error } = await storage.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, file, { contentType: file.type, upsert: true });

    if (error) {
      console.error("[admin/upload]", error);
      return NextResponse.json({ error: `No se pudo subir: ${error.message}` }, { status: 500 });
    }

    const { data } = storage.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);
    return NextResponse.json({ ok: true, url: data.publicUrl, path: objectPath });
  } catch (err) {
    console.error("[admin/upload]", err);
    return NextResponse.json({ error: "Error al subir el archivo" }, { status: 500 });
  }
}