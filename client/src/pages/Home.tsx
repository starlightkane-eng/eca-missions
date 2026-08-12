/* E.C.A. design reminder: the home is an editorial cover, not a generic SaaS landing. Use asymmetry, ink frames, and large artwork. */

import { ArrowDown, ArrowRight, BookOpen, ChevronRight, LockKeyhole, Play, Radio, Sparkles } from "lucide-react";
import { Link } from "wouter";
import EcaShell from "@/components/EcaShell";
import { assets, characters, getSavedProgress, volume } from "@/lib/eca-data";
import { useEffect, useState } from "react";

export default function Home() {
  const [progress, setProgress] = useState<{ page: number; total: number; chapter: string } | null>(null);
  useEffect(() => setProgress(getSavedProgress()), []);
  const progressLabel = progress ? `Continuar misión — página ${String(progress.page + 1).padStart(2, "0")}` : "Empezar a leer";

  return <EcaShell>
    <main>
      <section className="relative isolate overflow-hidden border-b-2 border-[#1c1118] bg-[#24131d] text-[#fffaf3]">
        <img src={assets.hero} alt="Collage editorial de tinta, páginas y señales de E.C.A. Missions" className="art-drift absolute inset-0 h-full w-full object-cover opacity-65" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(25,14,21,.96)_0%,rgba(25,14,21,.84)_38%,rgba(25,14,21,.12)_80%,rgba(25,14,21,.42)_100%)]" />
        <div className="container relative flex min-h-[650px] items-end pb-16 pt-20 lg:min-h-[680px] lg:pb-24">
          <div className="max-w-2xl">
            <div className="reveal-up reveal-delay-1 mb-7 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[.2em] text-[#ffb4c7]"><span className="h-2 w-2 rounded-full bg-[#ff9eb6]" /> Archivo abierto / 001</div>
            <h1 className="reveal-up reveal-delay-2 font-display text-[clamp(5rem,15vw,11rem)] leading-[.78] tracking-[-.02em] text-[#fffaf3]">E.C.A.<br /><span className="text-[#ff9eb6]">MISSIONS</span></h1>
            <p className="reveal-up reveal-delay-3 mt-8 max-w-lg text-balance text-lg leading-relaxed text-[#f2dce2] md:text-xl">Escuadrón Clandestino Adolescente. Una historia sobre sentirlo todo cuando el mundo insiste en bajar el volumen.</p>
            <div className="reveal-up reveal-delay-3 mt-9 flex flex-wrap gap-3">
              <Link href="/volumenes/vol-01/cap-01" className="signal-button inline-flex min-h-12 items-center gap-3 border-2 border-[#ff9eb6] bg-[#ff9eb6] px-5 font-mono text-xs font-semibold uppercase tracking-[.12em] text-[#1c1118] shadow-[4px_4px_0_#fffaf3]"><Play size={15} fill="currentColor" /> {progressLabel}</Link>
              <a href="#expediente" className="signal-button inline-flex min-h-12 items-center gap-3 border border-[#fffaf3]/50 bg-[#1c1118]/20 px-5 font-mono text-xs font-semibold uppercase tracking-[.12em] text-[#fffaf3] hover:bg-[#fffaf3] hover:text-[#1c1118]">Explorar archivo <ArrowDown size={15} /></a>
            </div>
          </div>
          <div className="absolute bottom-8 right-8 hidden max-w-[215px] border border-[#fffaf3]/30 bg-[#1c1118]/55 p-4 backdrop-blur-sm lg:block">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[.15em] text-[#ffb4c7]"><span>Volumen 01</span><span>01—04</span></div>
            <div className="mt-4 h-1 bg-[#fffaf3]/20"><div className="h-full w-1/4 bg-[#ff9eb6]" /></div>
            <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[.08em] text-[#fffaf3]/80">Una explosión emocional está a punto de comenzar.</p>
          </div>
        </div>
      </section>

      <section id="expediente" className="relative container grid gap-12 py-24 lg:grid-cols-[.9fr_1.4fr] lg:gap-24">
        <img src={assets.emblem} alt="" aria-hidden="true" className="pointer-events-none absolute right-3 top-10 w-14 rotate-12 opacity-15 lg:right-10" /><div className="lg:pt-10"><div className="flex items-center gap-3"><p className="font-mono text-[10px] font-semibold uppercase tracking-[.2em] text-[#7c5267]">01 / El expediente</p><span className="archive-stamp">ECA-01</span></div><h2 className="ink-rule mt-4 font-display text-6xl leading-none tracking-tight md:text-8xl">No es<br /><span className="text-[#7c5267]">solo ruido.</span></h2><p className="mt-8 max-w-md text-base leading-relaxed text-[#5b4650]">María escucha lo que nadie más puede escuchar: el estado emocional de cada persona a su alrededor. Cuando el ruido se vuelve insoportable, aparece una misión.</p></div>
        <div className="relative grid items-center gap-8 sm:grid-cols-[1.1fr_.9fr]">
          <div className="comic-frame rotate-[-2deg] bg-[#ff9eb6] p-2 shadow-[8px_8px_0_#1c1118]"><img src={volume.cover} alt="Portada del Volumen I: Conceptual Lost" className="h-auto w-full" /></div>
          <div className="relative z-10 -ml-4 border-2 border-[#1c1118] bg-[#fffaf3] p-5 shadow-[5px_5px_0_#1c1118] sm:-ml-12"><div className="flex items-center justify-between border-b border-[#1c1118]/20 pb-3 font-mono text-[10px] uppercase tracking-[.15em]"><span>Vol. 01</span><span className="text-[#7c5267]">Clasificado</span></div><h3 className="mt-5 font-display text-5xl leading-[.86]">Conceptual<br />Lost</h3><p className="mt-4 text-sm leading-relaxed text-[#5b4650]">El primer expediente de E.C.A. abre con María, una ciudad demasiado ruidosa y cuatro páginas que cambian el tono.</p><Link href="/volumenes/vol-01" className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[.13em] text-[#7c5267] hover:text-[#1c1118]">Ver el volumen <ArrowRight size={14} /></Link></div>
          <img src={assets.burst} alt="" aria-hidden="true" className="absolute -bottom-12 -right-5 w-28 opacity-80 sm:-right-10" />
        </div>
      </section>

      <section className="relative border-y border-[#1c1118]/15 bg-[#eadce0]/55 py-20">
        <div className="container flex flex-col justify-between gap-10 md:flex-row md:items-end"><div><div className="flex items-center gap-3"><p className="font-mono text-[10px] font-semibold uppercase tracking-[.2em] text-[#7c5267]">02 / Selección de archivo</p><span className="archive-stamp">TABLA-06</span></div><h2 className="mt-3 font-display text-6xl leading-none md:text-8xl">Agentes<br /><span className="text-[#7c5267]">en órbita.</span></h2></div><p className="max-w-sm text-sm leading-relaxed text-[#5b4650]">Cada agente carga con una forma distinta de atravesar la ciudad. Conócelos antes de abrir el próximo capítulo.</p></div>
        <div id="personajes" className="container mt-12 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-12 md:items-start">{characters.map((character, index) => <article key={character.name} className={`paper-card group relative overflow-visible transition-all duration-300 md:col-span-2 ${index === 0 ? "md:translate-y-3 md:rotate-[-2deg]" : index === 1 ? "md:-translate-y-5 md:rotate-[1deg]" : index === 2 ? "md:translate-y-7 md:rotate-[-1deg]" : index === 3 ? "md:-translate-y-2 md:rotate-[2deg]" : index === 4 ? "md:translate-y-5 md:rotate-[-1deg]" : "md:-translate-y-6 md:rotate-[2deg]"}`}><div className="absolute -top-3 left-3 z-10 archive-tab">AGENTE / 0{index + 1}</div><div className="relative aspect-[.9] overflow-hidden bg-[#1c1118]"><img src={character.image} alt={`Portada de ${character.name}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-[#1c1118]" style={{ backgroundColor: character.accent }} /></div><div className="p-3"><h3 className="font-display text-2xl leading-none">{character.name}</h3><p className="mt-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#7c5267]">{character.role}</p><p className="mt-3 text-xs italic text-[#5b4650]">“{character.note}”</p></div></article>)}</div>
      </section>

      <section className="container grid gap-12 py-24 lg:grid-cols-[1.2fr_.8fr] lg:items-center"><div className="relative overflow-hidden border-2 border-[#1c1118] bg-[#1c1118] p-7 text-[#fffaf3] shadow-[7px_7px_0_#ff9eb6] md:p-12"><img src={assets.emblem} alt="" aria-hidden="true" className="absolute right-5 top-5 w-11 rotate-[18deg] opacity-50" /><span className="archive-stamp border-[#fffaf3]/40 text-[#fffaf3]">03 / Lectura</span><div className="absolute -right-10 -top-12 h-44 w-44 rounded-full border border-[#ff9eb6]/40" /><div className="absolute right-3 top-8 h-24 w-24 rounded-full border border-[#ff9eb6]/20" /><p className="mt-6 font-mono text-[10px] uppercase tracking-[.2em] text-[#ffb4c7]">Entrada de lectura</p><h2 className="mt-5 max-w-lg font-display text-6xl leading-[.86] md:text-8xl">El arte<br /><span className="text-[#ff9eb6]">manda.</span></h2><p className="mt-6 max-w-md text-sm leading-relaxed text-[#f2dce2]">Abre el capítulo en modo página para escritorio o en cascada para móvil. El archivo recuerda dónde te quedaste —sin cuentas, sin ruido extra.</p><Link href="/volumenes/vol-01/cap-01" className="signal-button mt-8 inline-flex items-center gap-3 border-2 border-[#fffaf3] bg-[#fffaf3] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[.12em] text-[#1c1118] shadow-[4px_4px_0_#ff9eb6]"><BookOpen size={15} /> Abrir capítulo 01</Link></div><div className="lg:pl-10"><div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.15em] text-[#7c5267]"><Radio size={15} /> Lectura sin interrupciones</div><h3 className="mt-5 font-display text-5xl leading-[.9]">Un archivo que<br />sigue respirando.</h3><p className="mt-5 text-sm leading-relaxed text-[#5b4650]">Las páginas fueron creadas para leerse a su propio ritmo. Usa el teclado, los controles o el gesto que te resulte natural.</p><div className="mt-8 grid gap-3 font-mono text-[10px] uppercase tracking-[.11em] text-[#5b4650]"><div className="flex items-center gap-3 border-t border-[#1c1118]/15 pt-3"><LockKeyhole size={14} /> Progreso local, sin login</div><div className="flex items-center gap-3 border-t border-[#1c1118]/15 pt-3"><Sparkles size={14} /> Transiciones suaves y silenciables</div></div></div></section>
    </main>
  </EcaShell>;
}
