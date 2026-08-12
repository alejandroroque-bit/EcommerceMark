export default function LocationContact() {
  const capabilities = [
    "Cargador / Analizador",
    "Prueba de alternador",
    "Test de carga CCA",
    "Atención en sitio",
    "Servicio a domicilio",
    "Stock permanente",
  ];

  return (
    <div>
      <div className="mb-[30px] rounded-[4px] border border-[#ddd] p-[30px]">
        <h3
          className="mb-5 uppercase text-brand"
          style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontStyle: "normal", fontSize: 15 }}
        >
          Ubicación y datos
        </h3>
        {[
          { label: "Dirección:", value: "Av. Angélica Gamarra 487, Los Olivos, Lima" },
          { label: "Teléfono / WhatsApp:", value: "998 176 750" },
          { label: "RUC:", value: "10756105863" },
        ].map((item) => (
          <div
            key={item.label}
            className="border-b border-[#eee] py-[15px] text-[#333] last:border-none"
            style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
          >
            {item.label} <span style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700 }}>{item.value}</span>
          </div>
        ))}
      </div>

      <div className="mb-[30px] rounded-[4px] border border-[#ddd] p-[30px]">
        <h3
          className="mb-5 uppercase text-brand"
          style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontStyle: "normal", fontSize: 15 }}
        >
          Equipos y capacidades
        </h3>
        <div className="grid grid-cols-2 gap-[15px]">
          {capabilities.map((cap) => (
            <div
              key={cap}
              className="rounded-[10px] border px-[25px] py-[6px] text-left text-[#555]" style={{ borderColor: "#B0B0B0", backgroundColor: "#F0F0F0", fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 12 }}
            >
              {cap}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[30px] flex items-center justify-between gap-5 rounded-[4px] border border-[#d4edda] bg-[#eefaf0] p-[30px] max-md:flex-col max-md:text-center">
        <div>
          <div
            className="text-[#333]"
            style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontSize: 12 }}
          >
            ¿Quieres visitarnos o coordinar una cita?
          </div>
          <div
            className="text-[#333]"
            style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 12 }}
          >
            Escríbenos por WhatsApp y te orientamos al instante.
          </div>
        </div>
        <a
          href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
          target="_blank"
          rel="noopener noreferrer"
          className="-skew-x-[15deg] inline-block border-2 border-[#28A745] bg-[#28A745] px-[20px] py-2 font-extrabold uppercase text-white no-underline transition-colors hover:border-[#28A745] hover:bg-[#4CDB3A]"
        >
          <span
            className="inline-block skew-x-[15deg] whitespace-nowrap uppercase"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: 15,
            }}
          >
            Hablar con un experto
          </span>
        </a>
      </div>
    </div>
  );
}
