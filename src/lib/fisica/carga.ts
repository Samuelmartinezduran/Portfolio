// Decide si se carga la física y cuándo. Es lo único que entra con la página; el resto se pide aparte.
// Lo usa la portada; el import() de abajo sale en su propio archivo.

import type { Fisica } from "./fisica";

const quietud = matchMedia("(prefers-reduced-motion: reduce)");
let puesta: Fisica | null = null;
let pedida = false;

async function cargar() {
  if (quietud.matches || pedida) return;
  pedida = true;
  if (document.readyState !== "complete") await new Promise((r) => addEventListener("load", r, { once: true }));
  await document.fonts.ready;
  // Primero caen las letras del nombre; después, lo demás.
  const letras = [...document.querySelectorAll(".caida")].flatMap((l) => l.getAnimations());
  await Promise.allSettled(letras.map((a) => a.finished));
  // En un rato libre: ni la lectura ni el primer toque esperan a un adorno.
  await new Promise<void>((r) => ("requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 2000 }) : r()));
  if (quietud.matches) {
    pedida = false;
    return;
  }
  const { iniciar } = await import("./fisica");
  puesta = iniciar();
}

quietud.addEventListener("change", () => {
  if (quietud.matches) {
    puesta?.quitar();
    puesta = null;
    pedida = false;
  } else {
    void cargar();
  }
});

void cargar();
