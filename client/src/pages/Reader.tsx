/* E.C.A. design reminder: the reader chrome disappears so the comic remains the protagonist. Page mode is the desktop default; cascade is the mobile default. */

import { ChevronLeft, ChevronRight, Expand, Grid2X2, Minus, PanelTop, Plus, Settings2, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useRoute } from "wouter";
import { assets, readProgressKey, volume } from "@/lib/eca-data";

type ReaderMode = "page" | "cascade";

export default function Reader() {
  const [, params] = useRoute("/volumenes/:slug/:chapter");
  const chapter = volume.chapter;
  const [mode, setMode] = useState<ReaderMode>(() => typeof window !== "undefined" && window.innerWidth < 768 ? "cascade" : "page");
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [audioOn, setAudioOn] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const total = chapter.pages.length;
  const current = chapter.pages[page];
  const progressPercent = ((page + 1) / total) * 100;
  const isValid = params?.slug === volume.slug && params?.chapter === chapter.slug;

  const resetChromeTimer = () => {
    setControlsVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => { if (!settingsOpen) setControlsVisible(false); }, 3000);
  };

  useEffect(() => {
    const raw = window.localStorage.getItem(readProgressKey);
    if (raw) { try { const saved = JSON.parse(raw); if (saved.chapter === chapter.slug && Number.isFinite(saved.page)) setPage(Math.min(saved.page, total - 1)); } catch { /* ignore malformed local progress */ } }
    resetChromeTimer();
    return () => window.clearTimeout(hideTimer.current);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(readProgressKey, JSON.stringify({ volume: volume.slug, chapter: chapter.slug, page, total }));
  }, [page, total]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") { event.preventDefault(); setPage((p) => Math.min(total - 1, p + 1)); resetChromeTimer(); }
      if (event.key === "ArrowLeft") { event.preventDefault(); setPage((p) => Math.max(0, p - 1)); resetChromeTimer(); }
      if (event.key === "Escape") { setSettingsOpen(false); setControlsVisible(true); }
      if (event.key === "+" || event.key === "=") setZoom((z) => Math.min(200, z + 10));
      if (event.key === "-") setZoom((z) => Math.max(70, z - 10));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const zoomStyle = useMemo(() => ({ width: `${zoom}%`, maxWidth: zoom > 100 ? "none" : undefined }), [zoom]);
  const changePage = (next: number) => { setPage(Math.max(0, Math.min(total - 1, next))); resetChromeTimer(); };

  if (!isValid) return <div className="reader-shell flex min-h-screen items-center justify-center p-8"><div><p className="font-mono text-xs uppercase tracking-[.15em] text-[#ff9eb6]">Archivo no encontrado</p><Link href="/" className="mt-5 inline-block border-2 border-[#fffaf3] px-4 py-3 font-mono text-xs uppercase">Volver al archivo</Link></div></div>;

  return <div className="reader-shell min-h-screen" onMouseMove={resetChromeTimer} onClick={(event) => { if (event.target === event.currentTarget) setControlsVisible((v) => !v); }}>
    <div className={`fixed inset-x-0 top-0 z-20 border-b border-[#fffaf3]/15 bg-[#171118]/92 px-4 py-3 backdrop-blur-md transition-transform duration-300 ${controlsVisible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4"><div className="flex items-center gap-4"><Link href="/volumenes/vol-01" className="reader-control" aria-label="Salir del lector"><X size={18} /></Link><div><p className="font-mono text-[9px] uppercase tracking-[.18em] text-[#ff9eb6]">Vol. {volume.number} / Cap. {chapter.number}</p><p className="font-display text-2xl leading-none text-[#fffaf3]">{chapter.title}</p></div></div><div className="hidden items-center gap-2 md:flex"><button className="reader-control" aria-label="Página anterior" onClick={() => changePage(page - 1)}><ChevronLeft size={18} /></button><div className="w-36"><div className="flex justify-between font-mono text-[9px] uppercase tracking-[.12em] text-[#d9c8ce]"><span>Página {String(page + 1).padStart(2, "0")}</span><span>{total}</span></div><div className="mt-2 h-1 bg-[#fffaf3]/15"><div className="h-full bg-[#ff9eb6] transition-all duration-200" style={{ width: `${progressPercent}%` }} /></div></div><button className="reader-control" aria-label="Página siguiente" onClick={() => changePage(page + 1)}><ChevronRight size={18} /></button></div><div className="flex items-center gap-2"><button className="reader-control" aria-label="Reducir zoom" onClick={() => setZoom((z) => Math.max(70, z - 10))}><Minus size={17} /></button><span className="hidden min-w-12 text-center font-mono text-[10px] text-[#d9c8ce] sm:inline">{zoom}%</span><button className="reader-control" aria-label="Aumentar zoom" onClick={() => setZoom((z) => Math.min(200, z + 10))}><Plus size={17} /></button><button className="reader-control" aria-label="Abrir configuración" onClick={() => setSettingsOpen((v) => !v)}><Settings2 size={17} /></button></div></div>
    </div>

    <main className={`relative flex min-h-screen flex-col items-center px-0 pb-24 pt-24 ${mode === "cascade" ? "reader-cascade" : "justify-center"}`}>
      {mode === "page" ? <div className="flex w-full flex-1 items-center justify-center overflow-auto px-3"><div className="comic-frame" style={zoom > 100 ? { width: `${zoom}%`, maxWidth: "none" } : undefined}><img src={current.src} alt={current.alt} className="reader-page" style={zoomStyle} /></div></div> : <div className="w-full max-w-[1180px] px-3">{chapter.pages.map((item, index) => <figure key={item.id} className="relative"><img src={item.src} alt={item.alt} loading={index > 0 ? "lazy" : "eager"} /><figcaption className="mx-auto mb-8 flex max-w-[1120px] justify-between font-mono text-[9px] uppercase tracking-[.15em] text-[#d9c8ce]"><span>Página {item.id}</span><span>{index === page ? "Leyendo ahora" : "Archivo"}</span></figcaption></figure>)}</div>}
      {mode === "page" && <div className="mt-4 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[.15em] text-[#d9c8ce]"><span>Página {String(page + 1).padStart(2, "0")}</span><span className="h-px w-12 bg-[#fffaf3]/25" /><span>{chapter.title}</span></div>}
    </main>

    <div className={`fixed inset-x-0 bottom-0 z-20 border-t border-[#fffaf3]/15 bg-[#171118]/94 px-4 py-3 backdrop-blur-md transition-transform duration-300 ${controlsVisible ? "translate-y-0" : "translate-y-full"}`}><div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3"><div className="flex items-center gap-2"><button className="reader-control md:hidden" aria-label="Página anterior" onClick={() => changePage(page - 1)}><ChevronLeft size={18} /></button><button className="reader-control md:hidden" aria-label="Página siguiente" onClick={() => changePage(page + 1)}><ChevronRight size={18} /></button><button className={`reader-control ${audioOn ? "bg-[#ff9eb6] text-[#1c1118]" : ""}`} aria-label={audioOn ? "Silenciar" : "Activar sonido"} onClick={() => setAudioOn((v) => !v)}>{audioOn ? <Volume2 size={17} /> : <VolumeX size={17} />}</button><span className="hidden font-mono text-[9px] uppercase tracking-[.12em] text-[#d9c8ce] sm:inline">{audioOn ? "Sonido activo" : "Silencio"}</span></div><div className="flex items-center gap-2"><button className={`reader-control ${mode === "page" ? "bg-[#fffaf3] text-[#1c1118]" : ""}`} aria-label="Modo página" onClick={() => setMode("page")}><PanelTop size={17} /></button><button className={`reader-control ${mode === "cascade" ? "bg-[#fffaf3] text-[#1c1118]" : ""}`} aria-label="Modo cascada" onClick={() => setMode("cascade")}><Grid2X2 size={17} /></button><button className="reader-control" aria-label="Pantalla completa" onClick={() => document.documentElement.requestFullscreen?.()}><Expand size={17} /></button></div><div className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-[#d9c8ce] sm:flex"><span>← → navegar</span><span className="h-3 w-px bg-[#fffaf3]/25" /><span>+ / − zoom</span></div></div></div>
    {settingsOpen && <div className="fixed bottom-20 right-4 z-30 w-64 border border-[#fffaf3]/30 bg-[#241b22] p-5 text-[#fffaf3] shadow-[5px_5px_0_#ff9eb6]"><div className="flex items-center justify-between"><p className="font-mono text-[10px] uppercase tracking-[.15em] text-[#ffb4c7]">Configuración</p><button className="text-[#d9c8ce]" aria-label="Cerrar configuración" onClick={() => setSettingsOpen(false)}><X size={15} /></button></div><p className="mt-5 text-sm leading-relaxed text-[#d9c8ce]">Los controles se ocultan después de unos segundos para dejar respirar la página.</p><button className="mt-5 w-full border border-[#fffaf3]/30 px-3 py-3 text-left font-mono text-[10px] uppercase tracking-[.11em] text-[#fffaf3]" onClick={() => { setMode(window.innerWidth < 768 ? "cascade" : "page"); setZoom(100); setSettingsOpen(false); }}>Restaurar vista recomendada</button></div>}
    <img src={assets.burst} alt="" aria-hidden="true" className="pointer-events-none fixed left-4 top-24 hidden w-16 opacity-30 md:block" />
  </div>;
}
