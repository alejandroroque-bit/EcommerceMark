export default function FacilitiesSection() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <div className="overflow-hidden md:col-span-2">
        <img src="/nosotrostienda/Imágenes Tienda 1.webp" alt="Foto fachada del local" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>
      <div className="overflow-hidden">
        <img src="/nosotrostienda/Imágenes Tienda 10.webp" alt="Stock de productos" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>
      <div className="overflow-hidden">
        <img src="/nosotrostienda/Imágenes Tienda 5.webp" alt="Equipos de diagnóstico" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>
      <div className="overflow-hidden">
        <img src="/nosotrostienda/Imágenes Tienda 13.webp" alt="Atención en taller" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>
      <div className="overflow-hidden">
        <img src="/nosotrostienda/Imágenes Tienda 4.webp" alt="Área de trabajo" className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105" />
      </div>
    </div>
  );
}