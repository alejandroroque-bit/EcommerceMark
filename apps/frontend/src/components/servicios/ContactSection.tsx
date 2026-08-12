import WhatsAppContactForm from "@/components/WhatsAppContactForm";

export default function ContactSection() {
  return (
    <section className="px-5 py-[60px]" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="mx-auto grid max-w-[1100px] items-start gap-[60px] md:grid-cols-2">
        <div>
          <p
            className="mb-[25px] text-[18px] font-bold italic uppercase leading-none text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
            }}
          >
            SOLICITA UN SERVICIO O CONVENIO EMPRESARIAL
          </p>
          <h2
            className="mb-5 text-[35px] font-bold italic uppercase leading-none text-[#1A1A1A]"
            style={{
              fontFamily: "Purista, sans-serif",
            }}
          >
            ¿LISTO PARA AGENDAR TU SERVICIO?
          </h2>
          <p className="font-kanit text-[15px] font-normal leading-[1.6] text-[#555]">
            Escríbenos ahora y te atendemos lo antes posible. Sin filas, sin
            esperas, sin complicaciones.
          </p>
        </div>

        <div className="rounded-[8px] border border-[#e0e0e0] bg-white p-10">
          <WhatsAppContactForm
            buttonClassName="-skew-x-[15deg] mt-5 block w-full cursor-pointer border-none bg-brand px-10 py-[15px] font-extrabold uppercase text-white"
          />
        </div>
      </div>
    </section>
  );
}
