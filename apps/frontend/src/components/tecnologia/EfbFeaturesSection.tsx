const features = [
  {
    title: "Doble capacidad de ciclado",
    desc: "Soporta el doble de ciclos carga/descarga que una SMF convencional, ideal para sistemas Start-Stop que apagan y arrancan el motor constantemente.",
  },
  {
    title: "Ideal para GLP y GNV",
    desc: "Los vehículos a gas exigen más a la batería por el sistema de encendido dual. La EFB gestiona este esfuerzo adicional sin degradarse prematuramente.",
  },
  {
    title: "Alta recuperación de carga",
    desc: "Se recarga más rápido que una SMF, recuperando energía eficientemente durante la conducción para mantener el sistema siempre operativo.",
  },
  {
    title: "Placa carbonada",
    desc: "Las placas con recubrimiento de carbono reducen la sulfatación y mejoran la conductividad, extendiendo significativamente la vida útil.",
  },
  {
    title: "Gestión de energía mejorada",
    desc: "Compatible con sistemas de recuperación de energía en frenado (BMS), maximizando la eficiencia del vehículo moderno.",
  },
  {
    title: "Mayor vida útil en ciudad",
    desc: "El tráfico de Lima con sus constantes detenciones y arranques no representa un problema para la EFB, diseñada exactamente para ese entorno.",
  },
];

export default function EfbFeaturesSection() {
  return (
    <section style={{ backgroundColor: "#4B4F54" }} className="px-5 py-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 max-md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="flex flex-col bg-white p-[30px]"
            style={{ border: `1px solid #D6A896` }}
          >
            <h3
              className="m-0 mb-[15px] text-[20px] font-bold leading-[100%] text-black"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 700,
                fontStyle: "normal",
              }}
            >
              {f.title}
            </h3>
            <hr className="mb-5 border-t border-[#eee]" />
            <p className="m-0 text-[15px] leading-[1.6] text-black">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
