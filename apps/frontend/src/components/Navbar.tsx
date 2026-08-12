"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useCatalog } from "@/lib/catalog";

const links = [
  { href: "/", label: "INICIO" },
  { href: "/nosotros", label: "NOSOTROS" },
  { href: "/productos", label: "PRODUCTOS" },
  { href: "/servicios", label: "SERVICIOS" },
  { href: "/tecnologia", label: "TECNOLOGÍA" },
  { href: "/blog", label: "BLOG" },
  { href: "/contacto", label: "CONTACTO" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { products } = useCatalog();

  const suggestions = searchQuery.trim()
    ? products
        .filter((p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
    setSelectedIndex(-1);
  }

  function goToProduct(id: number) {
    router.push(`/productos/${id}`);
    closeSearch();
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
      goToProduct(suggestions[selectedIndex].id);
    } else {
      const q = searchQuery.trim();
      if (q) router.push(`/productos?search=${encodeURIComponent(q)}`);
      closeSearch();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Escape") {
      closeSearch();
    }
  }

  const socialIcons = [
    {
      href: "https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen.",
      viewBox: "0 0 24 24",
      path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
    },
    {
      href: "https://www.instagram.com/dpm3battery?igsh=dzBhNnF5aDcxNDhq&utm_source=qr",
      viewBox: "0 0 24 24",
      path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
    },
    {
      href: "https://www.facebook.com/share/1HTKNqQ2Fn/?mibextid=wwXIfr",
      viewBox: "0 0 24 24",
      path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
    },
    {
      href: "https://www.tiktok.com/@dpm3battery?_r=1&_t=ZS-97UC2WBVZDT",
      viewBox: "0 0 24 24",
      path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.17a6.33 6.33 0 0 0 10.36-4.94V7.91a8.14 8.14 0 0 0 4.23 1.22V6.69z",
    },
    {
      href: "https://youtube.com/@dpm3battery?si=FeZR1M3kD8aY0ngM",
      viewBox: "0 0 24 24",
      path: "M23.498 6.186a3.016 3.016 0 0 0-2.125-2.139C19.501 3.5 12 3.5 12 3.5s-7.501 0-9.373.547a3.016 3.016 0 0 0-2.125 2.139C0 7.957 0 12 0 12s0 4.043.502 5.814a3.016 3.016 0 0 0 2.125 2.139c1.872.547 9.373.547 9.373.547s7.501 0 9.373-.547a3.016 3.016 0 0 0 2.125-2.139C24 16.043 24 12 24 12s0-4.043-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    },
  ];

  return (
    <div className="sticky top-0 z-50">
    <div className="bg-[#1A1A1A] px-5 py-2.5 flex flex-col items-center gap-2 md:flex-row md:justify-between">
      <span
        className="text-[14px] font-bold text-[#4A4F54]"
        style={{ fontFamily: "Purista, sans-serif" }}
      >
        Lun–Sáb: 8am–7pm • Dom: 8am–1pm | Av. Angélica Gamarra 487, Los Olivos, Lima
      </span>
      <div className="flex items-center gap-4">
        {socialIcons.map((icon, i) => (
          <a key={i} href={icon.href} target="_blank" rel="noopener noreferrer" className="text-[#4A4F54] transition-colors hover:text-white">
            <svg width="18" height="18" fill="currentColor" viewBox={icon.viewBox}>
              <path d={icon.path} />
            </svg>
          </a>
        ))}
      </div>
    </div>
    <nav className="relative h-[70px]" style={{ backgroundColor: "#FF6720" }}>
      <div className="flex h-full items-center justify-between px-6">
        <div className="flex flex-1 items-center gap-3">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="3R Core"
              width={147}
              height={30}
              style={{ height: "30px", width: "auto" }}
              priority
            />
          </Link>
          <button
            className="flex cursor-pointer flex-col gap-[5px] border-none bg-transparent p-0 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span className="block h-[2px] w-6 bg-white" />
            <span className="block h-[2px] w-6 bg-white" />
            <span className="block h-[2px] w-6 bg-white" />
          </button>
        </div>

        <div className="hidden h-full items-stretch gap-10 lg:flex">
          {links.map((link) => {
            if (link.label === "SERVICIOS") {
              return (
                <div key={link.href} className="group relative flex h-full items-center">
                  <Link
                    href={link.href}
                    className="relative flex h-full items-center text-white no-underline transition-all after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-white after:opacity-0 after:transition-opacity group-hover:after:opacity-100"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                      fontSize: 15,
                      lineHeight: "100%",
                      letterSpacing: 0,
                      verticalAlign: "middle",
                    }}
                  >
                    {link.label}
                  </Link>
                   <div className="invisible absolute left-0 top-full z-50 w-[280px] origin-top scale-y-95 rounded-[6px] border border-[#eee] bg-white px-5 py-4 opacity-0 shadow-sm transition-all group-hover:visible group-hover:scale-y-100 group-hover:opacity-100">
                    <Link href="/servicios" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">Particulares</Link>
                    <Link href="/servicios" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">Empresas (B2B)</Link>
                  </div>
                </div>
              );
            }
            if (link.label === "PRODUCTOS") {
              return (
                <div key={link.href} className="group relative flex h-full items-center">
                  <Link
                    href={link.href}
                    className="relative flex h-full items-center text-white no-underline transition-all after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-white after:opacity-0 after:transition-opacity group-hover:after:opacity-100"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                      fontSize: 15,
                      lineHeight: "100%",
                      letterSpacing: 0,
                      verticalAlign: "middle",
                    }}
                  >
                    {link.label}
                  </Link>
                  <div className="invisible absolute left-0 top-full z-50 w-[320px] origin-top scale-y-95 rounded-[6px] border border-[#eee] bg-white px-5 py-4 opacity-0 shadow-sm transition-all group-hover:visible group-hover:scale-y-100 group-hover:opacity-100">
                    <div className="border-b border-[#eee] pb-3 pt-3 first:pt-0 last:border-none last:pb-0">
                      <h4 className="m-0 mb-2.5 text-[15px] font-extrabold italic uppercase text-[#FF6720]">Marca DPM3</h4>
                      <ul className="m-0 list-none p-0">
                        <li className="mb-2 last:mb-0"><Link href="/productos?brand=DPM3&tech=SMF" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">DPM3 &bull; Línea SMF</Link></li>
                        <li className="mb-2 last:mb-0"><Link href="/productos?brand=DPM3&tech=EFB" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">DPM3 &bull; Línea EFB</Link></li>
                      </ul>
                    </div>
                    <div className="border-b border-[#eee] pb-3 pt-3 first:pt-0 last:border-none last:pb-0">
                      <h4 className="m-0 mb-2.5 text-[15px] font-extrabold italic uppercase text-[#FF6720]">Marca GLOBAL</h4>
                      <ul className="m-0 list-none p-0">
                        <li className="mb-2 last:mb-0"><Link href="/productos?brand=GLOBAL&tech=SMF" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">GLOBAL &bull; Línea SMF</Link></li>
                        <li className="mb-2 last:mb-0"><Link href="/productos?brand=GLOBAL&tech=EFB" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">GLOBAL &bull; Línea EFB</Link></li>
                        <li className="mb-2 last:mb-0"><Link href="/productos?brand=GLOBAL" className="-mx-5 block px-5 py-1.5 text-[15px] font-medium text-[#333] no-underline transition-colors hover:bg-[#CDCDCD] hover:text-[#FF6720]">GLOBAL &bull; Línea AGM</Link></li>
                      </ul>
                    </div>
                    <div className="pt-4">
                      <Link href="/productos" className="inline-flex items-center gap-1 text-[15px] font-extrabold italic uppercase text-[#FF6720] no-underline transition-opacity hover:opacity-80">VER CATÁLOGO COMPLETO &rarr;</Link>
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative flex h-full items-center text-white no-underline transition-all after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-white after:opacity-0 after:transition-opacity hover:after:opacity-100"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                  fontSize: 15,
                  lineHeight: "100%",
                  letterSpacing: 0,
                  verticalAlign: "middle",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <button
            onClick={() => setSearchOpen(true)}
            className="-skew-x-[20deg] flex cursor-pointer items-center justify-center border-2 border-white bg-transparent px-5 py-2 transition-opacity hover:opacity-80"
          >
            <svg
              className="skew-x-[20deg] h-4 w-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <a
            href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
            target="_blank"
            rel="noopener noreferrer"
            className="-skew-x-[20deg] flex cursor-pointer items-center justify-center bg-[#2AA81A] px-5 py-2 transition-opacity hover:opacity-80"
          >
            <svg
              className="skew-x-[20deg] h-4 w-4 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50" />
          <div
            className="absolute right-0 top-0 flex h-full w-[280px] flex-col gap-6 px-8 py-10 shadow-lg"
            style={{ backgroundColor: "#FF6720" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="mb-4 self-end cursor-pointer border-none bg-transparent text-white"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
            >
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            {links.map((link) => {
              if (link.label === "PRODUCTOS" || link.label === "SERVICIOS") {
                const isExpanded = expandedMenu === link.label;
                return (
                  <div key={link.href}>
                    <button
                      onClick={() => setExpandedMenu(isExpanded ? null : link.label)}
                      className="flex w-full items-center justify-between border-none bg-transparent p-0 text-left text-white no-underline transition-opacity hover:opacity-80"
                      style={{
                        fontFamily: "Purista, sans-serif",
                        fontWeight: 700,
                        fontStyle: "italic",
                        fontSize: 18,
                      }}
                    >
                      <span>{link.label}</span>
                      <svg className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>
                    {isExpanded && (
                      <div className="ml-4 mt-3 flex flex-col gap-3 border-l-2 border-white/30 pl-4">
                        {link.label === "PRODUCTOS" && (
                          <>
                            <span className="text-[13px] font-bold italic text-white/70" style={{ fontFamily: "Purista, sans-serif" }}>Marca DPM3</span>
                            <Link href="/productos?brand=DPM3&tech=SMF" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>DPM3 &bull; Línea SMF</Link>
                            <Link href="/productos?brand=DPM3&tech=EFB" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>DPM3 &bull; Línea EFB</Link>
                            <span className="mt-2 text-[13px] font-bold italic text-white/70" style={{ fontFamily: "Purista, sans-serif" }}>Marca GLOBAL</span>
                            <Link href="/productos?brand=GLOBAL&tech=SMF" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>GLOBAL &bull; Línea SMF</Link>
                            <Link href="/productos?brand=GLOBAL&tech=EFB" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>GLOBAL &bull; Línea EFB</Link>
                            <Link href="/productos?brand=GLOBAL" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>GLOBAL &bull; Línea AGM</Link>
                            <Link href="/productos" onClick={() => setOpen(false)} className="mt-2 text-[13px] font-bold italic text-white no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Purista, sans-serif" }}>VER CATÁLOGO COMPLETO &rarr;</Link>
                          </>
                        )}
                        {link.label === "SERVICIOS" && (
                          <>
                            <Link href="/servicios" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>Particulares</Link>
                            <Link href="/servicios" onClick={() => setOpen(false)} className="text-[15px] text-white/90 no-underline transition-opacity hover:opacity-80" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}>Empresas (B2B)</Link>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white no-underline transition-opacity hover:opacity-80"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                    fontSize: 18,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-5 pt-28"
          onClick={closeSearch}
        >
          <div
            className="relative w-full max-w-[600px]"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedIndex(-1);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Buscar producto..."
                className="h-[55px] flex-1 rounded-[5px] border-none bg-white px-5 text-[18px] text-black outline-none"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
              />
              <button
                type="submit"
                className="flex h-[55px] w-[55px] cursor-pointer items-center justify-center rounded-[5px] border-none bg-[#FF6720] text-white transition-opacity hover:opacity-80"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </form>

            {suggestions.length > 0 && (
              <ul className="absolute left-0 top-full z-[110] mt-1 w-full list-none overflow-hidden rounded-[5px] bg-white p-0 shadow-lg">
                {suggestions.map((p, i) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => goToProduct(p.id)}
                      className={`flex w-full cursor-pointer items-center gap-4 border-none px-5 py-3 text-left transition-colors ${
                        i === selectedIndex ? "bg-[#CDCDCD]" : "bg-white hover:bg-[#eee]"
                      }`}
                    >
                      <span
                        className="flex-1 text-[15px] text-[#1E1E1E]"
                        style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
                      >
                        {p.title}
                      </span>
                      <span
                        className="text-[14px] text-[#888]"
                        style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
                      >
                        {p.specs}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </nav>
    </div>
  );
}
