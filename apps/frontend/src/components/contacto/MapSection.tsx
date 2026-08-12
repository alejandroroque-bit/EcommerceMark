export default function MapSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1200px] px-5 pb-10">
        <div className="relative h-[400px] w-full overflow-hidden rounded-[6px] border border-[#ddd] bg-[#f0f0f0]">
          <iframe
            src="https://www.google.com/maps?q=Av.%20Ang%C3%A9lica%20Gamarra%20487%2C%20Los%20Olivos%2015302%2C%20Lima%2C%20Per%C3%BA&z=17&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.1)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="DPM3 Battery Shop - Ubicación"
          />

          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 max-md:flex-col max-md:items-stretch">
            <div className="rounded-[6px] bg-white px-6 py-5 shadow-lg">
              <h3
                className="m-0 text-[20px] text-[#222]"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 500 }}
              >
                DPM3 Battery Shop
              </h3>
              <p
                className="m-0 mt-[5px] text-[15px] text-[#666]"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
              >
                Av. Angélica Gamarra 487, Los Olivos, Lima
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/QRwMYfTdEYRj5kvF6"
              target="_blank"
              rel="noopener noreferrer"
              className="-skew-x-[20deg] inline-block bg-brand px-[25px] py-3 uppercase text-white no-underline transition-colors hover:bg-[#e55c1b] shrink-0"
            >
              <span
                className="inline-block skew-x-[20deg] whitespace-nowrap"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                  fontSize: 15,
                }}
              >
                Ver en Google Maps
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
