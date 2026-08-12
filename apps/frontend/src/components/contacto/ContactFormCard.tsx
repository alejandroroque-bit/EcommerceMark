"use client";

import { useState } from "react";
import BatterySearchForm from "../BatterySearchForm";
import WhatsAppContactForm from "@/components/WhatsAppContactForm";

const inputClass =
  "w-full rounded-[4px] border border-[#E0E0E0] px-3 py-3 text-[#333] placeholder:text-[#999] box-border";
const labelClass = "mb-2 block text-[15px] font-semibold italic uppercase text-[#333]";
const labelStyle = {
  fontFamily: "Purista, sans-serif",
  fontWeight: 600,
  fontStyle: "italic",
  lineHeight: "100%",
  letterSpacing: "0%",
} as const;

export default function ContactFormCard() {
  const [activeTab, setActiveTab] = useState<"Mensaje" | "Mi batería">(
    "Mensaje"
  );

  return (
    <div className="overflow-hidden rounded-[6px] border border-[#E0E0E0] bg-white">
      <div className="border-b-4 border-brand bg-[#1A1A1A] p-[30px] text-white">
        <h2
          className="m-0 mb-[10px] text-[25px] font-bold italic uppercase"
          style={{
            fontFamily: "Purista, sans-serif",
          }}
        >
          ¿EN QUÉ PODEMOS AYUDARTE?
        </h2>
        <p className="m-0 font-kanit text-[15px] font-normal text-[#888]">
          Elige la opción que necesitas y te respondemos al instante
        </p>
      </div>

      <div className="flex border-b border-[#E0E0E0]">
        {(["Mensaje", "Mi batería"] as const).map((tab, i) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 cursor-pointer bg-transparent px-5 py-5 text-center font-kanit text-[18px] font-medium ${
              i < 1 ? "border-r border-r-[#E0E0E0]" : ""
            } ${
              activeTab === tab
                ? "border-b-3 border-b-brand text-brand"
                : "border-b-3 border-b-transparent text-[#999]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-[30px]">
        {activeTab === "Mensaje" ? (
          <WhatsAppContactForm
            showWhatsAppNote={false}
            inputClassName={inputClass}
            labelClassName={labelClass}
            labelStyle={labelStyle}
            buttonClassName="-skew-x-[10deg] mt-[10px] mx-auto block w-fit cursor-pointer border-none bg-brand px-10 py-[10px] uppercase text-white"
            buttonSpanClassName="inline-block skew-x-[10deg]"
          />
        ) : (
          <div>
            <BatterySearchForm variant="light" />
            <p className="mt-5 text-center font-kanit text-[12px] font-medium text-[#4B4F54]">
              O escríbenos directamente{" "}
              <a
                href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
                target="_blank"
                rel="noopener noreferrer"
                className="font-kanit text-[12px] font-medium no-underline"
                style={{ color: "#25D366" }}
              >
                por WhatsApp
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
