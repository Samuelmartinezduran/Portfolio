// Dibujo y forma física de cada pieza. Todo sale de la misma geometría: lo que se ve es lo que choca.

/** Rectángulo de tinta, en em, medido desde el origen del carácter (x: borde izquierdo; y: línea base, hacia abajo). */
export interface Franja {
  x: number;
  y: number;
  w: number;
  h: number;
}

const NS = "http://www.w3.org/2000/svg";
const medidas = new Map<string, Franja[]>();

/**
 * Mide la tinta real de un carácter: lo pinta en un lienzo y lo corta en franjas horizontales, cada una del ancho
 * que ocupa ahí la letra. Una L da un palo y un pie; una A, una escalera. Las franjas iguales se juntan.
 */
export function franjasDe(caracter: string, fuente: string, cortes = 12): Franja[] {
  const clave = `${fuente}|${caracter}|${cortes}`;
  const guardada = medidas.get(clave);
  if (guardada) return guardada;

  const em = 120;
  const lado = em * 2;
  const x0 = em * 0.4;
  const y0 = em * 1.4;
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = lado;
  const c = lienzo.getContext("2d", { willReadFrequently: true })!;
  c.font = fuente.replace("%", `${em}px`);
  c.fillText(caracter, x0, y0);
  const pixeles = c.getImageData(0, 0, lado, lado).data;

  const filas: ([number, number] | null)[] = [];
  for (let y = 0; y < lado; y++) {
    let izq = -1;
    let der = -1;
    for (let x = 0; x < lado; x++) {
      if (pixeles[(y * lado + x) * 4 + 3]! > 110) {
        if (izq < 0) izq = x;
        der = x + 1;
      }
    }
    filas.push(izq < 0 ? null : [izq, der]);
  }
  const arriba = filas.findIndex(Boolean);
  const abajo = filas.length - [...filas].reverse().findIndex(Boolean);
  const franjas: Franja[] = [];
  const paso = (abajo - arriba) / cortes;
  for (let i = 0; i < cortes; i++) {
    const de = Math.round(arriba + i * paso);
    const a = Math.round(arriba + (i + 1) * paso);
    const con = filas.slice(de, a).filter((f): f is [number, number] => f !== null);
    if (con.length === 0) continue;
    // Ni el pico más suelto ni la media: con la media, los trazos finos de un kanji se clavaban en lo que pisan.
    const izq = con.map((f) => f[0]).sort((m, n) => m - n)[Math.floor(con.length * 0.12)]!;
    const der = con.map((f) => f[1]).sort((m, n) => n - m)[Math.floor(con.length * 0.12)]!;
    const nueva = { x: (izq - x0) / em, y: (de - y0) / em, w: (der - izq) / em, h: (a - de) / em };
    const previa = franjas.at(-1);
    if (previa && Math.abs(previa.x - nueva.x) < 0.02 && Math.abs(previa.w - nueva.w) < 0.03 && Math.abs(previa.y + previa.h - nueva.y) < 0.01) {
      previa.h += nueva.h;
    } else {
      franjas.push(nueva);
    }
  }
  medidas.set(clave, franjas);
  return franjas;
}

function nodo<K extends keyof SVGElementTagNameMap>(tipo: K, atributos: Record<string, string | number>): SVGElementTagNameMap[K] {
  const n = document.createElementNS(NS, tipo);
  for (const [k, v] of Object.entries(atributos)) n.setAttribute(k, String(v));
  return n;
}

export interface Trebol {
  hojas: 3 | 5;
  relleno: string;
  linea: string;
}

/** Centro y radio de cada lóbulo, para un trébol de radio 1: con eso se hace su cuerpo físico. */
export function lobulos(hojas: number): { x: number; y: number; r: number }[] {
  const ancho = hojas === 3 ? 0.5 : 0.38;
  return Array.from({ length: hojas }, (_, i) => {
    const a = (i / hojas) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.cos(a) * 0.56, y: Math.sin(a) * 0.56, r: ancho };
  });
}

/** Trébol dibujado con corazones alrededor del centro, su nervio y un tallo corto. */
export function dibujarTrebol({ hojas, relleno, linea }: Trebol, lado: number): SVGSVGElement {
  const svg = nodo("svg", { viewBox: "-1.1 -1.1 2.2 2.2", width: lado, height: lado, focusable: "false" });
  const ancho = hojas === 3 ? 1.18 : 0.82;
  // Zona para coger la pieza: entera, sin acertar entre hoja y hoja.
  svg.append(nodo("circle", { r: 0.98, class: "fisica__asa" }));
  for (let i = 0; i < hojas; i++) {
    const giro = (i / hojas) * 360;
    const g = nodo("g", { transform: `rotate(${giro}) scale(${ancho} 1)` });
    g.append(
      nodo("path", {
        d: "M0 -.04 C-.08 -.2 -.48 -.36 -.48 -.7 C-.48 -.98 -.13 -1.08 0 -.78 C.13 -1.08 .48 -.98 .48 -.7 C.48 -.36 .08 -.2 0 -.04Z",
        fill: relleno,
        stroke: linea,
        "stroke-width": hojas === 5 ? 0.045 : 0.035,
        "stroke-linejoin": "round",
      }),
      nodo("path", {
        d: "M0 -.12 L0 -.62 M0 -.36 L-.22 -.6 M0 -.36 L.22 -.6",
        fill: "none",
        stroke: linea,
        "stroke-width": 0.03,
        "stroke-linecap": "round",
      }),
    );
    svg.append(g);
  }
  // El tallo va encima, por el hueco de abajo: en el de cinco hojas no se vería por debajo.
  svg.append(
    nodo("path", {
      d: "M-.03 .04 C-.05 .42 -.02 .72 .1 1.08 L.21 1.04 C.09 .7 .06 .42 .04 .04Z",
      fill: relleno,
      stroke: linea,
      "stroke-width": 0.03,
      "stroke-linejoin": "round",
    }),
  );
  return svg;
}

/** Kanji suelto. La caja mide un em; la línea base queda a 0,88 em. */
export const BASE_KANJI = 0.88;
export function dibujarKanji(caracter: string, lado: number, familia: string, color: string): SVGSVGElement {
  const svg = nodo("svg", { viewBox: "0 0 1 1", width: lado, height: lado, focusable: "false" });
  // A 100 px y reducido: a 1 px, algunos navegadores aplican su tamaño mínimo de letra.
  const texto = nodo("text", { x: 0, y: BASE_KANJI * 100, "font-size": 100, transform: "scale(.01)", fill: color });
  texto.style.fontFamily = familia;
  texto.style.fontWeight = "700";
  texto.textContent = caracter;
  svg.append(nodo("rect", { x: 0.04, y: 0.04, width: 0.92, height: 0.92, class: "fisica__asa" }), texto);
  return svg;
}

const azar = (a: number, b: number) => a + Math.random() * (b - a);

/** Esquirla: una línea quebrada que nace ancha y acaba en punta. Devuelve el trazado y sus puntos. */
function esquirla(x: number, y: number, angulo: number, largo: number, grosor: number) {
  const pasos = Math.max(3, Math.round(largo / 0.11));
  const eje: [number, number][] = [[x, y]];
  let a = angulo;
  for (let i = 0; i < pasos; i++) {
    a = angulo + azar(-0.75, 0.75);
    const [px, py] = eje.at(-1)!;
    eje.push([px + (Math.cos(a) * largo) / pasos, py + (Math.sin(a) * largo) / pasos]);
  }
  const nx = -Math.sin(angulo);
  const ny = Math.cos(angulo);
  const lado = (s: number) =>
    eje.map(([px, py], i) => {
      const g = grosor * (1 - i / pasos) * azar(0.6, 1.2) * s;
      return `${(px + nx * g).toFixed(3)} ${(py + ny * g).toFixed(3)}`;
    });
  return { d: `M${lado(1).join("L")}L${lado(-1).reverse().join("L")}Z`, eje };
}

/**
 * Grieta que nace en el punto del golpe y se abre hacia donde iba. Se recorta con la propia letra (un <text> como
 * clipPath), así que nunca sale de ella. Las medidas van en em sobre la caja de la letra.
 */
export function agrietar(
  letra: HTMLElement,
  caja: { w: number; h: number; base: number },
  golpe: { x: number; y: number; angulo: number },
  color: string,
  fondo: string,
) {
  let svg = letra.querySelector<SVGSVGElement>("svg.grieta");
  if (!svg) {
    const id = `grieta-${Math.random().toString(36).slice(2, 8)}`;
    svg = nodo("svg", { class: "grieta", viewBox: `0 0 ${caja.w} ${caja.h}`, focusable: "false", "aria-hidden": "true" });
    svg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none";
    const recorte = nodo("clipPath", { id });
    const texto = nodo("text", { x: 0, y: caja.base * 100, "font-size": 100, transform: "scale(.01)" });
    texto.style.fontFamily = getComputedStyle(letra).fontFamily;
    texto.textContent = letra.textContent!.trim();
    recorte.append(texto);
    svg.append(recorte, nodo("g", { "clip-path": `url(#${id})` }));
    letra.append(svg);
  }
  const g = svg.querySelector("g")!;
  const trazos: string[] = [];
  const principal = esquirla(golpe.x, golpe.y, golpe.angulo, azar(0.6, 0.95), 0.021);
  trazos.push(principal.d);
  for (const [i, [px, py]] of principal.eje.entries()) {
    if (i === 0 || i > principal.eje.length - 2 || Math.random() < 0.45) continue;
    trazos.push(esquirla(px, py, golpe.angulo + (Math.random() < 0.5 ? 1 : -1) * azar(0.6, 1.3), azar(0.12, 0.34), 0.01).d);
  }
  // El arranque: dos esquirlas cortas a los lados del golpe.
  for (const s of [-1, 1]) trazos.push(esquirla(golpe.x, golpe.y, golpe.angulo + s * azar(0.9, 1.4), azar(0.1, 0.24), 0.015).d);
  const d = trazos.join("");
  g.append(
    nodo("path", { d, fill: fondo, stroke: fondo, "stroke-width": 0.012, "stroke-linejoin": "round" }),
    nodo("path", { d, fill: color }),
  );
}
