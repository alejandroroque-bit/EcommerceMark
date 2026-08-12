export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {[
          {
            icon: "location-dot",
            title: "Dirección",
            main: (
              <>
                Av. Angélica Gamarra 487
                <br />
                Los Olivos, Lima
              </>
            ),
            sub: "Fácil acceso en avenidas principales",
          },
          {
            icon: "phone",
            title: "Teléfono / WhatsApp",
            main: <a href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen." target="_blank" rel="noopener noreferrer" className="no-underline text-inherit hover:text-brand">+51 998 176 750</a>,
            sub: "Atención inmediata por WhatsApp",
          },
          {
            icon: "envelope",
            title: "Correo electrónico",
            main: "dpm3battery@gmail.com",
            sub: "Respondemos en menos de 24h",
          },
          {
            icon: "file-lines",
            title: "Datos de la empresa",
            main: "DPM3 Battery Shop",
            sub: "RUC: 10756105863 ",
            subExtra: "/ Boletas y facturas",
          },
        ].map((item) => (
          <div
            key={item.icon}
            className="rounded-[6px] border border-[#e0e0e0] bg-white p-[30px]"
          >
            <div className="-skew-x-[20deg] mb-5 flex h-[40px] w-[50px] items-center justify-center bg-brand">
              <svg
                className="skew-x-[20deg] h-4 w-4 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {item.icon === "location-dot" && (
                  <>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </>
                )}
                {item.icon === "phone" && (
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                )}
                {item.icon === "envelope" && (
                  <>
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </>
                )}
                {item.icon === "file-lines" && (
                  <>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </>
                )}
              </svg>
            </div>
            <div className="mb-[5px] font-kanit text-[15px] font-bold text-[#4B4F54]">{item.title}</div>
            <div className="mb-[5px] font-kanit text-[20px] font-medium text-[#333]">
              {item.main}
            </div>
            <div className="font-kanit text-[15px] font-normal text-[#666]">
              {item.sub}
              {item.subExtra && (
                <span className="text-[12px] text-[#8A8F96]">
                  {item.subExtra}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[6px] border border-[#e0e0e0] bg-white p-[30px]">
        <div className="-skew-x-[20deg] mb-5 flex h-[40px] w-[50px] items-center justify-center bg-brand">
          <svg
            className="skew-x-[20deg] h-4 w-4 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
        <div className="mb-5 font-kanit text-[15px] font-bold text-[#FF6720]">Horario de atención</div>

        {[
          { day: "Lunes a Sábado", time: "8:00 AM - 7:00 PM" },
          { day: "Domingo", time: "8:00 AM - 1:00 PM" },
        ].map((s) => (
          <div
            key={s.day}
            className="flex items-center border-b border-[#f0f0f0] py-[15px] last:border-none"
          >
            <div className="w-[160px] font-kanit text-[15px] font-medium text-[#4B4F54]">
              {s.day}
            </div>
            <div className="w-[200px] font-kanit text-[20px] font-medium text-[#1E1E1E]">
              {s.time}
            </div>
            <span className="rounded-[4px] border border-[#28a745] px-3 py-1 text-[12px] font-bold text-[#28a745]">
              Abierto
            </span>
          </div>
        ))}

        <div className="font-kanit mt-5 text-[12px] font-normal text-[#4B4F54]">
          Servicio a domicilio disponible dentro del horario de atención en
          Lima Metropolitana
        </div>
      </div>
    </div>
  );
}
