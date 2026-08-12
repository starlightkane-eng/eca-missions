/* E.C.A. design reminder: the shell is an editorial frame — asymmetrical, tactile, and quieter than the artwork it contains. */

import { Link } from "wouter";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { assets } from "@/lib/eca-data";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="E.C.A. Missions — inicio">
      <span className="flex h-10 w-10 items-center justify-center border-2 border-[#1c1118] bg-[#ff9eb6] p-1 shadow-[3px_3px_0_#1c1118] transition-transform duration-200 group-hover:-translate-y-0.5">
        <img src={assets.emblem} alt="" className="h-full w-full object-contain" />
      </span>
      {!compact && <span className="font-display skew-x-[-7deg] text-[1.6rem] leading-none tracking-[-.02em] text-[#1c1118]">E.C.A. <span className="text-[#7c5267]">MISSIONS</span></span>}
    </Link>
  );
}

export default function EcaShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#fbf3e9]/95 text-[#1c1118]">
      <header className="relative z-30 border-b border-[#1c1118]/15 bg-[#fbf3e9]/90 backdrop-blur-md">
        <div className="container flex min-h-[74px] items-center justify-between gap-6">
          <BrandMark />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
            <a href="/#expediente" className="font-mono text-[11px] font-semibold uppercase tracking-[.15em] text-[#5d4650] transition-colors hover:text-[#1c1118]">El expediente</a>
            <a href="/#personajes" className="font-mono text-[11px] font-semibold uppercase tracking-[.15em] text-[#5d4650] transition-colors hover:text-[#1c1118]">Agentes</a>
            <Link href="/volumenes/vol-01" className="signal-button inline-flex items-center gap-2 border-2 border-[#1c1118] bg-[#ff9eb6] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[.12em] text-[#1c1118] shadow-[3px_3px_0_#1c1118]">Abrir volumen <ArrowUpRight size={14} /></Link>
          </nav>
          <button type="button" className="flex h-11 w-11 items-center justify-center border border-[#1c1118]/20 md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && <nav className="container flex flex-col gap-1 border-t border-[#1c1118]/10 py-4 md:hidden" aria-label="Navegación móvil">
          <a onClick={() => setOpen(false)} href="/#expediente" className="px-2 py-3 font-mono text-xs uppercase tracking-[.15em]">El expediente</a>
          <a onClick={() => setOpen(false)} href="/#personajes" className="px-2 py-3 font-mono text-xs uppercase tracking-[.15em]">Agentes</a>
          <Link onClick={() => setOpen(false)} href="/volumenes/vol-01" className="mt-2 inline-flex w-fit items-center gap-2 border-2 border-[#1c1118] bg-[#ff9eb6] px-4 py-3 font-mono text-xs uppercase tracking-[.12em] shadow-[3px_3px_0_#1c1118]">Abrir volumen <ArrowUpRight size={14} /></Link>
        </nav>}
      </header>
      {children}
      <footer className="border-t-2 border-[#1c1118] bg-[#1c1118] text-[#fffaf3]">
        <div className="container flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-end">
          <div><BrandMark compact /><div className="mt-4 flex items-center gap-3"><span className="archive-stamp border-[#fffaf3]/40 text-[#fffaf3]">Sello / ECA-01</span><span className="h-px w-8 bg-[#ff9eb6]" /></div><p className="mt-4 max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-[.12em] text-[#d9c8ce]">Archivo público de E.C.A. — Escuadrón Clandestino Adolescente.</p></div>
          <p className="font-mono text-[10px] uppercase tracking-[.14em] text-[#d9c8ce]">El arte manda / Vol. 01</p>
        </div>
      </footer>
    </div>
  );
}
