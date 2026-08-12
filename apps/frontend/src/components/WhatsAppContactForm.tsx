"use client";

import { useState, type CSSProperties, type FormEvent } from "react";

const WHATSAPP_NUMBER = "51998176750";

const defaultInputClass =
  "w-full rounded-[4px] border border-[#ccc] px-3 py-3 text-[#333] placeholder:text-[#999] box-border";
const defaultLabelClass =
  "mb-2 block text-[15px] font-semibold italic uppercase text-[#333]";
const defaultLabelStyle: CSSProperties = {
  fontFamily: "Purista, sans-serif",
  fontWeight: 600,
  fontStyle: "italic",
  lineHeight: "100%",
};
const defaultButtonClass =
  "-skew-x-[15deg] mt-5 mx-auto block w-fit cursor-pointer border-none bg-brand px-8 py-[12px] uppercase text-white";

interface WhatsAppContactFormProps {
  inputClassName?: string;
  labelClassName?: string;
  labelStyle?: CSSProperties;
  buttonClassName?: string;
  buttonLabelStyle?: CSSProperties;
  buttonSpanClassName?: string;
  submitLabel?: string;
  showWhatsAppNote?: boolean;
}

export default function WhatsAppContactForm({
  inputClassName = defaultInputClass,
  labelClassName = defaultLabelClass,
  labelStyle = defaultLabelStyle,
  buttonClassName = defaultButtonClass,
  buttonLabelStyle,
  buttonSpanClassName = "inline-block skew-x-[15deg]",
  submitLabel = "ENVIAR MENSAJE",
  showWhatsAppNote = true,
}: WhatsAppContactFormProps) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      "Hola DPM3 BATTERY SHOP, una cordial bienvenida. Soy el/la cliente",
      "",
      `*Nombre:* ${nombre}`,
    ];
    if (telefono) lines.push(`*Teléfono:* ${telefono}`);
    if (correo) lines.push(`*Correo:* ${correo}`);
    lines.push("");
    lines.push(mensaje || "Quiero información sobre sus productos.");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-5">
        <label className={labelClassName} style={labelStyle}>
          Nombre
        </label>
        <input
          type="text"
          placeholder="Tu nombre"
          className={inputClassName}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
      </div>

      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className={labelClassName} style={labelStyle}>
            Teléfono
          </label>
          <input
            type="tel"
            placeholder="999 999 999"
            className={inputClassName}
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            required
          />
        </div>
        <div>
          <label className={labelClassName} style={labelStyle}>
            Correo
          </label>
          <input
            type="email"
            placeholder="correo@ejemplo.com"
            className={inputClassName}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-5">
        <label className={labelClassName} style={labelStyle}>
          Mensaje
        </label>
        <textarea
          rows={4}
          placeholder="¿En qué podemos ayudarte?"
          className={inputClassName}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className={buttonClassName}
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: 15,
          ...buttonLabelStyle,
        }}
      >
        <span className={buttonSpanClassName}>{submitLabel}</span>
      </button>

      {showWhatsAppNote && (
        <p className="mt-[15px] text-center text-[14px] text-[#333]">
          O escríbenos directamente{" "}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen.`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold no-underline"
            style={{ color: "#2AA81A" }}
          >
            por WhatsApp
          </a>
        </p>
      )}
    </form>
  );
}