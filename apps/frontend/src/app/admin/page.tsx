"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import type { FormState, Row } from "./types";
import { emptyForm, rowToForm, formToPayload, folderOf } from "./form";
import AdminLogin from "./AdminLogin";
import ProductTable from "./ProductTable";
import ProductForm from "./ProductForm";

export default function AdminPage() {
  const [phase, setPhase] = useState<"loading" | "login" | "panel">("loading");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [products, setProducts] = useState<Row[]>([]);
  const [form, setForm] = useState<FormState | null>(null);
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadMsg, setUploadMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/api/admin/me");
        if (r.ok) {
          setPhase("panel");
          void refresh();
        } else {
          setPhase("login");
        }
      } catch {
        setPhase("login");
      }
    })();
  }, []);

  async function refresh() {
    try {
      const r = await fetch("/api/admin/products");
      if (r.ok) {
        const j = await r.json();
        setProducts(j.data ?? []);
      }
    } catch {
      /* sin cambios */
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const r = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loginUser, password: loginPass }),
    });
    if (r.ok) {
      setPhase("panel");
      void refresh();
    } else {
      const j = await r.json().catch(() => ({}));
      setError(j.error ?? "Credenciales inválidas");
    }
  }

  function handleLogout() {
    void (async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      setPhase("login");
      setLoginPass("");
      setProducts([]);
      setForm(null);
      setNotice("");
      setUploadMsg("");
    })();
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setError("");
    const isEdit = form.id != null;
    const r = await fetch(
      isEdit ? `/api/admin/products/${form.id}` : "/api/admin/products",
      {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formToPayload(form)),
      }
    );
    if (r.ok) {
      setUploadMsg("");
      setForm(null);
      void refresh();
      void Swal.fire({
        icon: "success",
        title: isEdit ? "Producto actualizado" : "Producto creado",
        text: `${form.sku} se guardó correctamente.`,
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } else {
      const j = await r.json().catch(() => ({}));
      const msg = j.error ?? "No se pudo guardar el producto";
      setError(msg);
      void Swal.fire({
        icon: "error",
        title: "No se pudo guardar",
        text: msg,
        confirmButtonColor: "#FF6720",
      });
    }
  }

  async function handleDelete(p: Row) {
    setError("");
    const res = await Swal.fire({
      title: "¿Eliminar producto?",
      text: `"${p.sku}" — esta acción no se puede deshacer.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#777",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });
    if (!res.isConfirmed) return;
    const r = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    if (r.ok) {
      void refresh();
      void Swal.fire({
        icon: "success",
        title: "Producto eliminado",
        text: `${p.sku} fue eliminado correctamente.`,
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    } else {
      const j = await r.json().catch(() => ({}));
      const msg = j.error ?? "No se pudo eliminar";
      setError(msg);
      void Swal.fire({
        icon: "error",
        title: "No se pudo eliminar",
        text: msg,
        confirmButtonColor: "#FF6720",
      });
    }
  }

  async function uploadFile(file: File, folder: string): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error ?? "No se pudo subir el archivo");
    return j.url as string;
  }

  async function handleSingleUpload(
    kind: "specs_image" | "pdf_url",
    list: File[]
  ) {
    if (list.length === 0 || !form) return;
    const file = list[0];
    setUploading(file.name);
    try {
      const folder =
        kind === "pdf_url"
          ? folderOf(form).replace(/^PRODUCTOS/, "PDF")
          : folderOf(form);
      const url = await uploadFile(file, folder);
      if (kind === "specs_image") {
        setForm({ ...form, specs_image: url });
      } else {
        setForm({ ...form, pdf_url: url });
      }
      setUploadMsg(`Subido: ${file.name}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir");
    }
    setUploading(null);
  }

  const patchForm = (patch: Partial<FormState>) =>
    setForm((prev) => (prev ? { ...prev, ...patch } : prev));

  if (phase === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[16px] text-[#888]">Cargando...</p>
      </div>
    );
  }

  if (phase === "login") {
    return (
      <AdminLogin
        user={loginUser}
        pass={loginPass}
        error={error}
        onUserChange={setLoginUser}
        onPassChange={setLoginPass}
        onSubmit={handleLogin}
      />
    );
  }

  const openNew = () => {
    setError("");
    setNotice("");
    setUploadMsg("");
    setForm(emptyForm());
  };

  const openEdit = (p: Row) => {
    setError("");
    setNotice("");
    setUploadMsg("");
    setForm(rowToForm(p));
  };

  return (
    <div className="bg-[#f4f4f4] px-5 py-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1
            className="m-0 text-[26px] uppercase text-brand"
            style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
          >
            Panel de administración
          </h1>
          <button
            onClick={handleLogout}
            className="cursor-pointer rounded border border-[#ccc] bg-white px-4 py-2 text-[14px] text-[#555] hover:bg-[#eee]"
          >
            Cerrar sesión
          </button>
        </div>

        {notice && (
          <p className="mb-4 rounded border border-green-200 bg-green-50 px-4 py-2 text-[14px] text-green-700">
            {notice}
          </p>
        )}
        {error && (
          <p className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-2 text-[14px] text-red-700">
            {error}
          </p>
        )}

        {form ? (
          <ProductForm
            key={form.id ?? "new"}
            form={form}
            uploading={uploading}
            uploadMsg={uploadMsg}
            onChange={patchForm}
            onCancel={() => setForm(null)}
            onSubmit={handleSave}
            onUploadSingle={(kind, files) => void handleSingleUpload(kind, files)}
          />
        ) : (
          <ProductTable
            products={products}
            onNew={openNew}
            onEdit={openEdit}
            onDelete={(p) => void handleDelete(p)}
          />
        )}
      </div>
    </div>
  );
}