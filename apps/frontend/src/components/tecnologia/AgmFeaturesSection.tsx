const features = [
  {
    title: "Electrolito absorbido en fibra",
    desc: "El ácido está absorbido en mantas de fibra de vidrio, eliminando el riesgo de derrames y permitiendo instalación en cualquier posición.",
  },
  {
    title: "Máxima corriente de arranque",
    desc: "Entrega la mayor corriente de arranque en frío (CCA) del mercado, garantizando encendido inmediato incluso en condiciones extremas.",
  },
  {
    title: "Ciclos profundos superiores",
    desc: "Soporta más de 3 veces los ciclos de una SMF, siendo la única opción válida para sistemas de recuperación de energía en frenado.",
  },
  {
    title: "Vehículos de alta gama",
    desc: "BMW, Mercedes-Benz, Audi y marcas premium vienen de fábrica con AGM. Reemplazarla con SMF o EFB puede dañar el sistema eléctrico.",
  },
  {
    title: "Baja resistencia interna",
    desc: "Responde instantáneamente a demandas de alta corriente, ideal para vehículos con muchos accesorios eléctricos activos simultáneamente.",
  },
  {
    title: "Rango de temperatura amplio",
    desc: "Opera eficientemente desde -30°C hasta +65°C, con comportamiento estable en todas las condiciones climáticas.",
  },
];

export default function AgmFeaturesSection() {
  return (
    <section style={{ backgroundColor: "#FF6720" }} className="px-5 py-10">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 max-md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="flex flex-col border border-brand bg-white p-[30px]"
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
            <hr className="mb-5 border-none border-t border-[#eee]" />
            <p className="m-0 text-[15px] leading-[1.6] text-[#555]">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
