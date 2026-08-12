export default function MissionVisionSection() {
  const cards = [
    {
      icon: "bullseye",
      label: "Misión",
      title: "¿Por qué existimos?",
      text: "Brindar soluciones profesionales en baterías automotrices mediante diagnóstico técnico, productos de calidad e instalación segura, ayudando a nuestros clientes a tomar la mejor decisión para su vehículo.",
      pills: null,
    },
    {
      icon: "eye",
      label: "Visión",
      title: "¿Hacia dónde vamos?",
      text: "Ser una empresa referente en el Perú en diagnóstico, venta e instalación de baterías automotrices, reconocida por su innovación, confianza, servicio técnico y atención especializada.",
      pills: null,
    },
    {
      icon: "heart",
      label: "Valores",
      title: "¿Cómo trabajamos?",
      text: "Nuestros valores guían cada interacción con el cliente y cada decisión que tomamos como equipo.",
      pills: ["Honestidad", "Puntualidad", "Confianza", "Compromiso"],
    },
  ];

  return (
    <section className="bg-[rgba(30,30,30,1)] px-5 py-[80px] text-white">
      <div className="mb-[50px] text-center">
        <span className="mb-[10px] block text-[14px] font-extrabold uppercase text-brand">
          Nos define
        </span>
        <h2
          className="m-0 text-[36px] font-extrabold italic uppercase max-md:text-[28px]"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 800,
            fontStyle: "italic",
          }}
        >
          Misión, Visión y Valores
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-[30px] md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="border border-white bg-[#252525] p-[30px] transition-colors duration-300 hover:border-brand"
          >
            <div className="-skew-x-[20deg] mb-[20px] flex h-[40px] w-[50px] items-center justify-center bg-brand">
              <svg
                className="skew-x-[20deg] h-5 w-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {card.icon === "bullseye" && <circle cx="12" cy="12" r="10" />}
                {card.icon === "bullseye" && <circle cx="12" cy="12" r="6" />}
                {card.icon === "bullseye" && <circle cx="12" cy="12" r="2" />}
                {card.icon === "eye" && (
                  <>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                )}
                {card.icon === "heart" && (
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                )}
              </svg>
            </div>

            <span
              className="mb-[10px] block text-[15px] font-bold italic uppercase leading-[100%] text-brand"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              {card.label}
            </span>
            <div className="mb-5 font-kanit text-[25px] font-medium">
              {card.title}
            </div>
            <p className="font-kanit text-[15px] font-normal leading-[1.6] text-[#CDCDCD]">
              {card.text}
            </p>

            {card.pills && (
              <div className="mt-5 grid grid-cols-2 gap-[8px]">
                {card.pills.map((pill) => (
                  <div
                    key={pill}
                    className="rounded-[5px] border border-[#CDCDCD] px-[12px] py-[4px] text-center font-kanit text-[12px] font-normal text-[#CDCDCD]"
                    style={{ backgroundColor: "rgba(205,205,205,0.15)" }}
                  >
                    {pill}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
