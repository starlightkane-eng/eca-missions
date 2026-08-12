/* E.C.A. design reminder: content data mirrors the editorial hierarchy Volumen → Capítulo → Página. Keep artwork primary and metadata compact. */

export const assets = {
  hero: "/manus-storage/eca-hero-collage_e3585dea.png",
  paper: "/manus-storage/eca-paper-texture_b6c450e9.png",
  burst: "/manus-storage/eca-signal-burst_04d27d2d.png",
  emblem: "/manus-storage/eca-emblem_8024590b.png",
};

export const pages = [
  { id: "001", src: "/manus-storage/1_aaee3794.webp", alt: "Página 1: María White atraviesa un pasillo mientras las emociones de los demás la desbordan.", width: 1448, height: 2048 },
  { id: "002", src: "/manus-storage/2_38a7b691.webp", alt: "Página 2: una explosión emocional altera la ciudad y el entorno de María.", width: 1448, height: 2048 },
  { id: "003", src: "/manus-storage/3_3dc13547.webp", alt: "Página 3: María escucha música con audífonos y busca alejarse del ruido emocional.", width: 1448, height: 2048 },
  { id: "004", src: "/manus-storage/4_f09832b6.webp", alt: "Página 4: María corre con su skateboard mientras una presencia aparece detrás de ella.", width: 1448, height: 2048 },
];

export const characters = [
  { name: "María White", role: "Sensibilidad emocional", image: "/manus-storage/MariaCover_5627532d.webp", accent: "#ff9eb6", note: "La que siente demasiado." },
  { name: "Millie", role: "Señal / movimiento", image: "/manus-storage/MillieCover2_4ecf2780.webp", accent: "#f6b16b", note: "Siempre llega antes." },
  { name: "Marin", role: "Observación", image: "/manus-storage/MarinCover2_151dca0f.webp", accent: "#61d8e8", note: "Hay algo detrás del ruido." },
  { name: "Liam", role: "Resistencia", image: "/manus-storage/LiamCover2_6c009a86.webp", accent: "#74e7d6", note: "No se queda quieto." },
  { name: "Vanessa", role: "Estrategia", image: "/manus-storage/VanessaCover2_1535a69d.webp", accent: "#9a98ff", note: "El plan siempre existe." },
  { name: "Hunter", role: "Instinto", image: "/manus-storage/Huntercover2_7684bf3d.webp", accent: "#ffbe50", note: "Sigue la pista." },
];

export const volume = {
  id: "vol-01",
  slug: "vol-01",
  number: "01",
  title: "Conceptual Lost",
  eyebrow: "Volumen I / Archivo de origen",
  accent: "#ff9eb6",
  cover: "/manus-storage/COVER_951a1407.webp",
  description: "María White nació con la capacidad de sentir las emociones de los demás. En el primer expediente de E.C.A., una misión empieza cuando el ruido de toda una ciudad se vuelve imposible de ignorar.",
  chapter: {
    slug: "cap-01",
    number: "01",
    title: "Una explosión emocional",
    description: "El primer día del resto de la misión.",
    cover: "/manus-storage/2_38a7b691.webp",
    pages,
  },
};

export const readProgressKey = "eca-reading-progress";

export function getSavedProgress() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(readProgressKey);
    return raw ? JSON.parse(raw) as { page: number; total: number; chapter: string } : null;
  } catch {
    return null;
  }
}
