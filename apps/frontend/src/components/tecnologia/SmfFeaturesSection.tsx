const features = [
  {
    title: "Sellada herméticamente",
    desc: "No requiere agregar agua ni electrolito. El diseño sellado previene derrames y evita el mantenimiento periódico.",
  },
  {
    title: "Alta resistencia a vibración",
    desc: "Construida para soportar las condiciones de las vías peruanas, con placas reforzadas que resisten el traqueteo constante.",
  },
  {
    title: "Arranque confiable",
    desc: "Entrega alta corriente de arranque (CCA) en frío o calor, garantizando el encendido inmediato del vehículo.",
  },
  {
    title: "Resistente al calor",
    desc: "Formulada para el clima cálido, con electrolito estabilizado que no se evapora rápidamente.",
  },
  {
    title: "Baja autodescarga",
    desc: "Mantiene la carga durante períodos de inactividad, ideal si el vehículo no se usa todos los días.",
  },
  {
    title: "Mejor relación precio/valor",
    desc: "La opción más accesible del catálogo, sin sacrificar confiabilidad para el uso urbano estándar.",
  },
];

export default function SmfFeaturesSection() {
  return (
    <section className="bg-white px-5 py-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 max-md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="flex flex-col border border-brand bg-white p-[30px]"
          >
            <h3
              className="m-0 mb-[15px] text-[22px] font-bold leading-[100%] text-brand"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 700,
                fontStyle: "normal",
              }}
            >
              {f.title}
            </h3>
            <hr className="mb-5 border-none border-t border-[#ddd]" />
            <p className="m-0 text-[15px] leading-[1.6] text-[#555]">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
