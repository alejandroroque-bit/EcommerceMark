export default function DeliveryBanner() {
  return (
    <section
      className="relative z-10 -mt-[80px] md:-mt-[100px]"
      style={{
        background: "linear-gradient(to bottom, transparent 45%, white 45%)",
      }}
    >
      <div className="pb-8 pt-10 md:pb-10 md:pt-14">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="-skew-x-[20deg] bg-brand px-6 py-4 md:px-16 md:py-4">
            <p
              className="skew-x-[20deg] text-center text-white uppercase"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: "clamp(18px, 4vw, 25px)",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              Entrega a domicilio en todo Lima Metropolitana
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
