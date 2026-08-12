import WhatsAppContactForm from "@/components/WhatsAppContactForm";

export default function HomeContact() {
  return (
    <>
      <section className="bg-white px-5 py-[40px]">
        <div className="mx-auto flex max-w-[1100px] flex-col rounded-[5px] border border-[#ddd] md:flex-row">
          <div className="relative flex flex-1 items-start gap-[15px] p-[30px]">
            <img src="/iconoherramienta.png" alt="icono" className="h-[50px] w-[50px] shrink-0" />
            <div>
              <h3 className="font-kanit m-0 mb-[5px] text-[15px] font-medium text-[#333]">Diagnóstico Profesional</h3>
              <p className="font-kanit m-0 text-[15px] leading-[1.4] text-[#666]">Evaluamos el estado de tu batería y sistema eléctrico antes de dar una solución.</p>
            </div>
            <div className="absolute right-0 top-[30px] bottom-[30px] hidden w-px bg-[#ddd] md:block" />
            <div className="absolute bottom-0 left-[30px] right-[30px] h-px bg-[#ddd] md:hidden" />
          </div>

          <div className="relative flex flex-1 items-start gap-[15px] p-[30px]">
            <img src="/iconoherramienta.png" alt="icono" className="h-[50px] w-[50px] shrink-0" />
            <div>
              <h3 className="font-kanit m-0 mb-[5px] text-[15px] font-medium text-[#333]">Múltiples formas de pago</h3>
              <div className="mt-[10px] flex gap-[10px]">
                <img src="/visa.png" alt="VISA" className="h-[22px] w-[35px] rounded-[2px] border border-[#ccc] object-contain" />
                <img src="/mastercard.png" alt="MC" className="h-[22px] w-[35px] rounded-[2px] border border-[#ccc] object-contain" />
                <img src="/amex.png" alt="AMEX" className="h-[22px] w-[35px] rounded-[2px] border border-[#ccc] object-contain" />
                <img src="/din.png" alt="DIN" className="h-[22px] w-[35px] rounded-[2px] border border-[#ccc] object-contain" />
              </div>
            </div>
            <div className="absolute right-0 top-[30px] bottom-[30px] hidden w-px bg-[#ddd] md:block" />
            <div className="absolute bottom-0 left-[30px] right-[30px] h-px bg-[#ddd] md:hidden" />
          </div>

          <div className="relative flex flex-1 items-start gap-[15px] p-[30px]">
            <img src="/iconoherramienta.png" alt="icono" className="h-[50px] w-[50px] shrink-0" />
            <div>
              <h3 className="font-kanit m-0 mb-[5px] text-[15px] font-medium text-[#333]">Servicio de Delivery</h3>
              <p className="font-kanit m-0 text-[15px] leading-[1.4] text-[#666]">Envíos seguros en todo Lima Metropolitana. Y cumpliendo los protocolos de seguridad.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-[60px]" style={{ backgroundColor: "#F2F2F2" }}>
        <div className="mx-auto grid max-w-[1100px] items-start gap-[60px] md:grid-cols-2">
        <div>
          <p
            className="mb-[10px] text-[18px] font-bold italic uppercase leading-none text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            CONTÁCTANOS
          </p>
          <h2
            className="mb-5 text-[35px] font-bold italic uppercase leading-none text-[#1A1A1A]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            ESTAMOS PARA AYUDARTE
          </h2>
          <p className="leading-[1.6] text-[#555]">
            Cuéntanos qué necesitas y te asesoramos sin compromiso.
          </p>
        </div>

        <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-10">
          <WhatsAppContactForm
            buttonClassName="-skew-x-[15deg] mt-5 mx-auto block w-fit cursor-pointer border-none bg-brand px-8 py-[12px] uppercase text-white"
            buttonLabelStyle={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: 15,
            }}
          />
        </div>
      </div>
      </section>
    </>
  );
}
