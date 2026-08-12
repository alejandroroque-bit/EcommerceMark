import { useEffect, useRef, useState } from "react";
import {
  fileInputCls,
  inputCls,
  arrowBtnCls,
  dangerBtnCls,
  darkBtnCls,
} from "./styles";

type UploadItem = {
  key: string;
  file: File;
  preview: string;
  status: "uploading" | "ok" | "error";
  url?: string;
  error?: string;
};

export default function ImagesEditor({
  value,
  onChange,
  folder,
}: {
  value: string;
  onChange: (v: string) => void;
  folder: string;
}) {
  const [manual, setManual] = useState("");
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const objectUrls = useRef<string[]>([]);

  useEffect(() => {
    const urls = objectUrls.current;
    return () => {
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const items = value.split("\n").map((s) => s.trim()).filter(Boolean);

  const commit = (next: string[]) => onChange(next.join("\n"));

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    commit(copy);
  };

  const remove = (i: number) => commit(items.filter((_, x) => x !== i));

  const addManual = () => {
    const v = manual.trim();
    if (v) {
      commit([...items, v]);
      setManual("");
    }
  };

  async function handleFiles(files: File[]) {
    if (files.length === 0) return;
    const batch = files;
    const newUploads = batch.map((file) => {
      const preview = URL.createObjectURL(file);
      objectUrls.current.push(preview);
      return {
        key: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        preview,
        status: "uploading" as const,
      };
    });
    setUploads((prev) => [...prev, ...newUploads]);

    let appended = items;
    for (const item of newUploads) {
      try {
        const fd = new FormData();
        fd.append("file", item.file);
        fd.append("folder", folder);
        const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.error ?? "No se pudo subir el archivo");
        const url = j.url as string;
        setUploads((prev) =>
          prev.map((u) =>
            u.key === item.key ? { ...u, status: "ok", url } : u
          )
        );
        appended = [...appended, url];
        commit(appended);
      } catch (err) {
        setUploads((prev) =>
          prev.map((u) =>
            u.key === item.key
              ? {
                  ...u,
                  status: "error",
                  error: err instanceof Error ? err.message : "Error al subir",
                }
              : u
          )
        );
      }
    }
  }

  return (
    <div className="space-y-3">
      <div>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif"
          multiple
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            e.target.value = "";
            void handleFiles(files);
          }}
          className={fileInputCls}
        />
        <p className="mt-1 text-[12px] text-[#999]">
          Las imágenes aparecen aquí al instante mientras se suben a Storage.
          PNG, JPG o WEBP (máx. 15 MB c/u).
        </p>
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          {items.map((src, i) => (
            <div
              key={`${i}-${src}`}
              className="flex items-center gap-3 rounded border border-[#eee] bg-[#fafafa] p-2"
            >
              <img
                src={src}
                alt=""
                className="h-14 w-14 flex-shrink-0 border border-[#ddd] bg-white object-cover"
              />
              <span
                className={`min-w-0 flex-1 truncate text-[12px] ${i === 0 ? "font-bold text-brand" : "text-[#555]"}`}
                title={src}
              >
                {src}
              </span>
              <span className="w-16 flex-shrink-0 text-center text-[10px] font-bold uppercase text-[#999]">
                {i === 0 ? "Portada" : `#${i + 1}`}
              </span>
              <div className="flex flex-shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  className={arrowBtnCls}
                  title="Subir"
                >
                  &uarr;
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                  className={arrowBtnCls}
                  title="Bajar"
                >
                  &darr;
                </button>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  className={dangerBtnCls}
                  title="Quitar"
                >
                  &#10005;
                </button>
              </div>
            </div>
          ))}
          <p className="text-[12px] text-[#999]">
            La primera imagen (Portada) es la que se muestra en las tarjetas de
            productos y destacados.
          </p>
        </div>
      )}

      {uploads.length > 0 && (
        <div className="space-y-2">
          {uploads.map((u) => (
            <div
              key={u.key}
              className="flex items-center gap-3 rounded border border-[#eee] bg-[#fafafa] p-2"
            >
              <img
                src={u.preview}
                alt=""
                className="h-14 w-14 flex-shrink-0 border border-[#ddd] bg-white object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] text-[#555]" title={u.file.name}>
                  {u.file.name}
                </p>
                {u.status === "uploading" && (
                  <p className="text-[12px] text-[#888]">Subiendo…</p>
                )}
                {u.status === "ok" && (
                  <p className="text-[12px] font-semibold text-green-700">
                    &#10003; Subido correctamente
                  </p>
                )}
                {u.status === "error" && (
                  <p className="text-[12px] font-semibold text-red-600">
                    &#10005; Error: {u.error}
                  </p>
                )}
              </div>
              <span className="w-20 flex-shrink-0 text-center text-[10px] font-bold uppercase text-[#999]">
                {u.status === "uploading"
                  ? "Subiendo"
                  : u.status === "ok"
                    ? "Ok"
                    : "Falló"}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <input
          className={inputCls}
          value={manual}
          onChange={(e) => setManual(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addManual();
            }
          }}
          placeholder="O pega aquí una URL o ruta y presiona Agregar…"
        />
        <button type="button" onClick={addManual} className={`${darkBtnCls} px-4`}>
          Agregar
        </button>
      </div>
    </div>
  );
}