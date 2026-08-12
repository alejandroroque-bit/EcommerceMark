import Image from "next/image";

export default function TeamSection() {
const members = [
    {
      role: "Ingeniero Químico",
      name: "Marco Miranda",
      bio: "Especialista en procesos químicos de baterías, control de calidad e innovación de productos.",
      image: "/perfiles/Marco.webp",
    },
    {
      role: "Técnico en Baterías",
      name: "Mark Miranda",
      bio: "Experto en baterías automotrices, diagnóstico, instalación, mantenimiento y revisión del sistema eléctrico vehicular.",
      image: "/perfiles/Mark.webp",
    },
    {
      role: "Técnico en Baterías",
      name: "Benjamin Llancari",
      bio: "Experto en baterías automotrices, diagnóstico, instalación, mantenimiento y revisión del sistema eléctrico vehicular.",
      image: "/perfiles/Benjamín.webp",
    },
    {
      role: "Técnico en Baterías",
      name: "Elías Morante",
      bio: "Experto en baterías automotrices, diagnóstico, instalación, mantenimiento y revisión del sistema eléctrico vehicular.",
      image: "/perfiles/Elías.webp",
    },
    {
      role: "Asesora de Ventas",
      name: "Ana Lozano",
      bio: "Especializado en orientar al cliente hacia la batería correcta según su vehículo, uso y presupuesto.",
      image: "/perfiles/Ana.webp",
    },
    {
      role: "Community Manager",
      name: "Aleli Castillo",
      bio: "Responsable de los canales digitales — TikTok, YouTube, Instagram y Facebook — y del canal educativo de la marca.",
      image: "/perfiles/Alelí.webp",
    },
    {
      role: "Diseñador Gráfico",
      name: "Jared Arellano",
      bio: "Encargado del diseño gráfico digital, contenido visual para redes sociales y material promocional.",
      image: "/perfiles/Jared.webp",
    },
    {
      role: "Diseñador Publicitario",
      name: "Piero Miranda",
      bio: "Creativo visual encargado de la identidad de marca y piezas publicitarias de la empresa.",
      image: "/perfiles/Piero.webp",
    },
  ];

  return (
    <section className="bg-white px-5 py-[80px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-[50px]">
          <span
            className="mb-[10px] block text-[18px] font-bold italic uppercase leading-[100%] text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Las personas detrás de DPM3
          </span>
          <h2
            className="m-0 mb-2 text-[35px] font-bold italic uppercase leading-[100%] text-black"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Nuestro equipo
          </h2>
          <p className="font-kanit max-w-[600px] text-[15px] font-normal text-[#1E1E1E]">
            Técnicos especializados y apasionados por la automoción que
            garantizan que cada servicio sea preciso, honesto y profesional.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {members.map((m) => (
            <div
              key={m.name}
              className="flex flex-col overflow-hidden rounded-[6px] border border-[#CDCDCD] text-center transition-all duration-300 hover:border-2 hover:border-[#FF6720] hover:shadow-lg"
            >
              <div className="flex flex-col items-center bg-[#1E1E1E] p-[25px] pb-[15px]">
                <div className="mb-5 h-[120px] w-[120px] overflow-hidden rounded-full border-2 border-brand">
                  <Image
                    src={m.image}
                    alt={m.name}
                    width={120}
                    height={120}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="-skew-x-[15deg] bg-brand px-3 py-2 text-[12px] font-bold uppercase text-white">
                  <span
                    className="inline-block skew-x-[15deg] text-[15px] font-bold italic uppercase leading-[100%] whitespace-nowrap"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    {m.role}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center bg-white p-[25px] pt-[15px]">
                <div className="mb-[5px] font-kanit text-[15px] font-bold text-brand">
                  {m.name}
                </div>

                <p className="font-kanit text-[15px] font-normal leading-[1.5] text-[#1E1E1E]">
                  {m.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
