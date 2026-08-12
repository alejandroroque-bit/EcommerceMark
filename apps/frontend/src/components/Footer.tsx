import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1A1A1A] font-kanit text-white">
      <div className="h-[4px] w-full bg-brand" />

      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-10 px-5 py-[50px]">
        <div className="max-w-[350px]">
          <div className="mb-5 flex items-center gap-3">
            <Image
              src="/logofooter.png"
              alt="3R Core"
              width={235}
              height={47}
              style={{ height: "47px", width: "auto" }}
            />
            <div className="w-[1px] h-[36px] bg-[#CDCDCD]" />
            <div className="flex flex-col leading-none">
              <span className="font-kanit text-[15px] font-normal text-[#CDCDCD] mb-[6px]">Battery</span>
              <span className="font-kanit text-[15px] font-normal text-[#CDCDCD]">Shop</span>
            </div>
          </div>
           <p className="mb-16 text-[14px] leading-[1.6] text-[#A0A0A0]">
            Especialistas en diagnóstico, venta e instalación de baterías
            automotrices en Lima. Tu batería correcta, instalada
            profesionalmente.
          </p>
          <div className="flex justify-center gap-[15px]">
            <a href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen." target="_blank" rel="noopener noreferrer" className="no-underline text-[#4A4F54] transition-colors hover:text-[#FF6720]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/dpm3battery?igsh=dzBhNnF5aDcxNDhq&utm_source=qr" target="_blank" rel="noopener noreferrer" className="no-underline text-[#4A4F54] transition-colors hover:text-[#FF6720]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2m-.2 2C5.6 4 4 5.6 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8c2 0 3.6-1.6 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 01-1.25 1.25A1.25 1.25 0 0114.75 5.5a1.25 1.25 0 012.5 0zM12 7a5 5 0 110 10 5 5 0 010-10m0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>
            <a href="https://www.facebook.com/share/1HTKNqQ2Fn/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="no-underline text-[#4A4F54] transition-colors hover:text-[#FF6720]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="https://www.tiktok.com/@dpm3battery?_r=1&_t=ZS-97UC2WBVZDT" target="_blank" rel="noopener noreferrer" className="no-underline text-[#4A4F54] transition-colors hover:text-[#FF6720]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
            <a href="https://youtube.com/@dpm3battery?si=FeZR1M3kD8aY0ngM" target="_blank" rel="noopener noreferrer" className="no-underline text-[#4A4F54] transition-colors hover:text-[#FF6720]">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-[40px]">
          <div className="nav-group">
            <div className="mb-5">
              <h4
                className="text-[16px] uppercase leading-none text-brand"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                Productos
              </h4>
              <div className="mt-[5px] h-[2px] bg-brand" style={{ width: 180 }} />
            </div>
            <ul className="list-none">
              {[
                "DPM3 • Línea SMF",
                "DPM3 • Línea EFB",
                "GLOBAL • Línea SMF",
                "GLOBAL • Línea EFB",
                "GLOBAL • Línea AGM",
                "Ver todos los productos",
              ].map((item) => (
                <li key={item} className="mb-[10px]">
                  <a
                    href="#"
                    className="no-underline transition-colors text-[#4A4F54] hover:text-[#FF6720]"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: 15,
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav-group">
            <div className="mb-5">
              <h4
                className="text-[16px] uppercase leading-none text-brand"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                Servicios
              </h4>
              <div className="mt-[5px] h-[2px] bg-brand" style={{ width: 180 }} />
            </div>
            <ul className="list-none">
              {[
                "Diagnóstico",
                "Instalación",
                "Revisión eléctrica",
                "Mantenimiento",
                "Flotas corporativas",
                "Ver todos los servicios",
              ].map((item) => (
                <li key={item} className="mb-[10px]">
                  <a
                    href="#"
                    className="no-underline transition-colors text-[#4A4F54] hover:text-[#FF6720]"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: 15,
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="nav-group">
            <div className="mb-5">
              <h4
                className="text-[16px] uppercase leading-none text-brand"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                Empresa
              </h4>
              <div className="mt-[5px] h-[2px] bg-brand" style={{ width: 180 }} />
            </div>
            <ul className="list-none">
              {[
                { label: "Nosotros", href: "/nosotros" },
                { label: "Tecnología", href: "/tecnologia" },
                { label: "Blog", href: "/blog" },
                { label: "Contacto", href: "/contacto" },
              ].map((item) => (
                <li key={item.label} className="mb-[10px]">
                  <Link
                    href={item.href}
                    className="no-underline transition-colors text-[#4A4F54] hover:text-[#FF6720]"
                    style={{
                      fontFamily: "Kanit, sans-serif",
                      fontWeight: 400,
                      fontStyle: "normal",
                      fontSize: 15,
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between border-t border-[#333] px-5 py-5 text-[12px]" style={{ color: "#4A4F54" }}>
        <div style={{ color: "#4A4F54" }}>
          © 2025{" "}
          <span
            style={{
              fontFamily: "Kanit, sans-serif",
              fontWeight: 700,
              fontStyle: "normal",
              fontSize: 15,
              lineHeight: "100%",
              color: "#FF6720",
            }}
          >
            DPM3 Battery Shop
          </span>{" "}
          · Diseño por{" "}
          <span
            style={{
              fontFamily: "Kanit, sans-serif",
              fontWeight: 700,
              fontStyle: "normal",
              fontSize: 15,
              lineHeight: "100%",
              color: "#FF6720",
            }}
          >
            3R Core
          </span>{" "}
          · Agencia de Marketing
        </div>
        <div className="flex gap-5">
          {["POLÍTICAS DE PRIVACIDAD", "TÉRMINOS Y CONDICIONES", "PRIVACIDAD"].map((label) => (
            <a
              key={label}
              href="#"
              className="no-underline"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 400,
                fontStyle: "normal",
                fontSize: 13,
                color: "#4A4F54",
                lineHeight: 1.2,
                textDecoration: "underline",
                textDecorationColor: "#4A4F54",
                textUnderlineOffset: 2,
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
