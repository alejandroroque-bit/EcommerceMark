import type { FormState } from "./types";
import { CATEGORIES } from "./types";
import { folderOf } from "./form";
import Field from "./Field";
import ImagesEditor from "./ImagesEditor";
import SpecsGroupsEditor from "./SpecsGroupsEditor";
import { labelCls, inputCls, fileInputCls } from "./styles";

export default function ProductForm({
  form,
  uploading,
  uploadMsg,
  onChange,
  onCancel,
  onSubmit,
  onUploadSingle,
}: {
  form: FormState;
  uploading: string | null;
  uploadMsg: string;
  onChange: (patch: Partial<FormState>) => void;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onUploadSingle: (kind: "specs_image" | "pdf_url", files: File[]) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="rounded-[10px] border border-[#ddd] bg-white p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2
          className="m-0 text-[20px] uppercase text-[#1e1e1e]"
          style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
        >
          {form.id != null ? `Editar: ${form.sku}` : "Nuevo producto"}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded border border-[#ccc] bg-white px-4 py-1.5 text-[14px] text-[#666]"
        >
          Cancelar
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-3">
          <Field label="SKU" value={form.sku} onChange={(v) => onChange({ sku: v })} placeholder="DPM3 SMF DL-40" />
        </div>
        <div className="md:col-span-3">
          <Field label="Título" value={form.title} onChange={(v) => onChange({ title: v })} placeholder="DPM3 SMF DL-40" />
        </div>

        <div>
          <label className={labelCls}>Marca (brand)</label>
          <input className={inputCls} value={form.brand} onChange={(e) => onChange({ brand: e.target.value })} placeholder="DPM3 SMF" />
        </div>
        <div>
          <label className={labelCls}>Modelo</label>
          <input className={inputCls} value={form.model} onChange={(e) => onChange({ model: e.target.value })} placeholder="DL-40" />
        </div>
        <div>
          <label className={labelCls}>Categoría</label>
          <select
            className={inputCls}
            value={form.category}
            onChange={(e) => onChange({ category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>Precio (S/.)</label>
          <input className={inputCls} value={form.price} onChange={(e) => onChange({ price: e.target.value })} placeholder="390" />
        </div>
        <div>
          <label className={labelCls}>Precio anterior</label>
          <input className={inputCls} value={form.old_price} onChange={(e) => onChange({ old_price: e.target.value })} placeholder="440" />
        </div>
        <div>
          <label className={labelCls}>Specs (resumen)</label>
          <input className={inputCls} value={form.specs} onChange={(e) => onChange({ specs: e.target.value })} placeholder="12V • 40Ah • 370A CCA" />
        </div>

        <div className="md:col-span-3">
          <Field label="Descripción" area value={form.description} onChange={(v) => onChange({ description: v })} />
        </div>

        <div className="md:col-span-3">
          <label className={labelCls}>Badges (separados por coma)</label>
          <input
            className={inputCls}
            value={form.badges}
            onChange={(e) => onChange({ badges: e.target.value })}
            placeholder="18 meses de garantía, OE Quality, Hecho en Corea"
          />
        </div>

        <div className="md:col-span-3">
          <Field label="Breadcrumbs" value={form.breadcrumbs} onChange={(v) => onChange({ breadcrumbs: v })} placeholder="DPM3 SMF • SMF • DPM3 SMF DL-40" />
        </div>

        <div className="md:col-span-3">
          <label className={labelCls}>Imágenes de galería</label>
          <ImagesEditor
            value={form.images}
            onChange={(v) => onChange({ images: v })}
            folder={folderOf(form)}
          />
        </div>

        <div className="md:col-span-3">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>Imagen de specs (webp)</label>
              <input
                className={inputCls}
                value={form.specs_image}
                onChange={(e) => onChange({ specs_image: e.target.value })}
                placeholder="/PRODUCTOS/DPM3/SMF/SMF DL-40/image.webp"
              />
              <input
                type="file"
                accept="image/webp,image/png,image/jpeg"
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  e.target.value = "";
                  onUploadSingle("specs_image", files);
                }}
                className={`${fileInputCls} mt-2`}
              />
              {form.specs_image && (
                <img
                  src={form.specs_image}
                  alt="specs"
                  className="mt-2 h-16 w-auto max-w-full border border-[#ddd] bg-white object-contain"
                />
              )}
            </div>
            <div>
              <label className={labelCls}>PDF ficha técnica</label>
              <input
                className={inputCls}
                value={form.pdf_url}
                onChange={(e) => onChange({ pdf_url: e.target.value })}
                placeholder="/PDF/DPM3/SMF/SMF DL-40.pdf"
              />
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? []);
                  e.target.value = "";
                  onUploadSingle("pdf_url", files);
                }}
                className={`${fileInputCls} mt-2`}
              />
              {form.pdf_url && (
                <a
                  href={form.pdf_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-[13px] font-semibold text-brand underline"
                >
                  Ver ficha actual
                </a>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {uploadMsg && <p className="text-[13px] text-green-700">{uploadMsg}</p>}
            {uploading && (
              <p className="text-[13px] text-[#888]">Subiendo {uploading}…</p>
            )}
          </div>
        </div>

        <div className="md:col-span-3">
          <label className={labelCls}>Specs: grupos técnicos</label>
          <SpecsGroupsEditor
            key={form.id ?? "new"}
            value={form.specs_groups}
            onChange={(v) => onChange({ specs_groups: v })}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="cursor-pointer rounded border border-[#ccc] bg-white px-6 py-2.5 text-[14px] text-[#666]"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="-skew-x-[12deg] cursor-pointer border-none bg-brand px-6 py-2.5 uppercase text-white"
        >
          <span className="inline-block skew-x-[12deg] font-bold italic text-[14px]">
            Guardar
          </span>
        </button>
      </div>
    </form>
  );
}