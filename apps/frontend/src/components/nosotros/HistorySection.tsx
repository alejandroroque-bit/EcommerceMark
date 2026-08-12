export default function HistorySection() {
  return (
    <div className="max-w-[800px] leading-[1.6] text-[#333]">
      <span
        className="mb-[10px] block text-[16px] font-extrabold uppercase text-brand"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 800,
          fontStyle: "italic",
        }}
      >
        NUESTRA HISTORIA
      </span>
      <h2
        className="mb-[30px] text-[40px] font-extrabold italic uppercase leading-[1.1] max-md:text-[28px]"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 800,
          fontStyle: "italic",
        }}
      >
        DE LA PASIÓN
        <br />
        A LA ESPECIALIZACIÓN
      </h2>

      <div className="space-y-5"
        style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontStyle: "normal", fontSize: 15 }}
      >
        <p>
          DPM3 Battery Shop nació de una necesidad concreta:{" "}
          <strong style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700 }}>ofrecer a los conductores de Lima una alternativa honesta y técnica</strong>{" "}
          frente a los vendedores de baterías que priorizan la venta por encima del diagnóstico correcto.
        </p>
        <p>
          Desde el inicio, construimos nuestra reputación sobre un principio simple:{" "}
          <strong style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700 }}>no recomendamos una batería que el cliente no necesita.</strong>{" "}
          Primero diagnosticamos, luego asesoramos, y solo entonces instalamos la solución correcta.
        </p>
        <p>
          Con el tiempo, ese compromiso se convirtió en confianza, y esa confianza en una comunidad fiel de
          clientes que hoy nos recomiendan y regresan cada vez que necesitan apoyo con su vehículo.
        </p>
        <p>
          Hoy contamos con un equipo técnico especializado, equipos de diagnóstico de última generación y
          dos marcas propias – <strong style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700 }}>DPM3 y GLOBAL</strong> – que cubren todas las necesidades del parque
          automotor peruano.
        </p>
      </div>

      <div className="mt-10 border-l-8 border-brand bg-[#1A1A1A] p-[30px]">
        <blockquote
          className="m-0 mb-[15px] leading-[1.4] text-[#CDCDCD]"
          style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
        >
          &ldquo;No solo vendemos baterías: brindamos asesoría e instalamos correctamente la batería ideal
          para que tu vehículo funcione con seguridad y confianza.&rdquo;
        </blockquote>
        <p
          className="m-0 text-brand"
          style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
        >
          • Promesa de marca DPM3 Battery Shop
        </p>
      </div>
    </div>
  );
}
