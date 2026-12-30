// Física de la portada: dos tréboles y un kanji que caen sobre las letras del nombre, se cogen, se lanzan y las agrietan.
//
// Las coordenadas son las de la página, en px. Las piezas viven en una capa por encima de todo que no recibe el
// ratón (solo lo reciben los dibujos). Hay dos escenas: la portada (el suelo es la cinta de papel) y el contacto
// (el suelo es el final de la página). Entre una y otra no hay nada en pantalla.
//
// Se llega aquí desde carga.ts, que decide si toca cargarlo y cuándo.

import Matter from "matter-js";
import { agrietar, BASE_KANJI, dibujarKanji, dibujarTrebol, franjasDe, lobulos, type Franja } from "./formas";

const { Bodies, Body, Composite, Constraint, Engine, Events, Query } = Matter;

const PASO = 1000 / 120;
const PIEZA = 0x0002;
const LETRA = 0x0004;
const TEXTO = 0x0008;
const SUELO = 0x0010;
const PARED = 0x0020;
const TODO = PIEZA | LETRA | TEXTO | SUELO | PARED;

/** Golpe, en px/s, a partir del cual una letra se agrieta. Una caída normal no llega: hay que lanzar. */
const GOLPE_GRIETA = 1650;
const GRIETAS_PARA_SOLTAR = 3;
/** Tope de velocidad: por encima, una pieza podría atravesar una letra sin tocarla. En px por 1/60 s, como todas las
 *  velocidades de matter, aunque el paso sea de 1/120. */
const TOPE = 52;

const COLOR = {
  blanco: "#eef0f3",
  plata: "#a9aeb6",
  lavado: "#2b2c30",
  negro: "#111112",
  rojo: "#ff4433",
};

type Escena = "portada" | "nada" | "contacto";

interface Punto {
  x: number;
  y: number;
}

/** Algo que se dibuja donde está su cuerpo. */
interface Dibujado {
  el: HTMLElement;
  cuerpo: Matter.Body;
  w: number;
  h: number;
  /** Del centro de masas al centro de la caja del dibujo, sin girar. */
  o: Punto;
}

interface Suelta extends Dibujado {
  tipo: "pieza" | "letra";
  /** Contra qué no choca de momento, hasta que deje de estar encima. */
  atraviesa: number;
  aparcada: boolean;
  toca: boolean;
  /** Pasos que lleva apartándose de un texto. */
  apartada: number;
  letra?: Letra;
}

interface Letra extends Dibujado {
  /** Centro de la caja de la letra en la página, donde la pone el CSS. */
  sitio: Punto;
  giro: number;
  /** Del centro de masas a la base, sin girar: el punto sobre el que se inclina. */
  pie: Punto;
  pivote: Punto;
  inclinada: number;
  velocidad: number;
  grietas: number;
  /** Cuándo se agrietó por última vez: cada lanzamiento cuenta una, aunque rebote. */
  ultima: number;
  roja: boolean;
  em: number;
  base: number;
  suelta: Suelta | null;
}

const girar = (p: Punto, a: number): Punto => ({
  x: p.x * Math.cos(a) - p.y * Math.sin(a),
  y: p.x * Math.sin(a) + p.y * Math.cos(a),
});
const limitar = (n: number, a: number, b: number) => Math.min(Math.max(n, a), b);
const azar = (a: number, b: number) => a + Math.random() * (b - a);
const estatico = (category: number): Matter.IChamferableBodyDefinition => ({
  isStatic: true,
  friction: 0.6,
  collisionFilter: { category, mask: PIEZA, group: 0 },
});

export interface Fisica {
  quitar(): void;
}

export function iniciar(): Fisica | null {
  const portada = document.querySelector<HTMLElement>(".portada");
  const caidas = document.querySelector<HTMLElement>(".caidas");
  const cinta = document.querySelector<HTMLElement>(".cinta--papel");
  const anillo = document.querySelector<HTMLElement>(".portada__kanji");
  const contacto = document.querySelector<HTMLElement>("#contacto");
  if (!portada || !caidas || !cinta || !contacto) return null;

  const corte = new AbortController();
  const { signal } = corte;
  const motor = Engine.create({ positionIterations: 8, velocityIterations: 6 });
  motor.gravity.scale = 0.0021;
  const mundo = motor.world;

  // ---------- Capa ----------
  const capa = document.createElement("div");
  capa.className = "fisica";
  capa.setAttribute("aria-hidden", "true");
  capa.style.cssText = "position:absolute;inset:0;overflow:clip;pointer-events:none;z-index:40";
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "mono fisica__recomponer";
  boton.textContent = "↺ recomponer";
  boton.hidden = true;
  document.body.append(capa, boton);
  if (getComputedStyle(document.body).position === "static") document.body.style.position = "relative";

  // ---------- Estado ----------
  let escena: Escena = "portada";
  let ancho = 0;
  let sueloPortada = 0;
  let contactoArriba = 0;
  let em = 0;
  let letras: Letra[] = [];
  const sueltas: Suelta[] = [];
  let textos: Matter.Body[] = [];
  let suelos: Matter.Body[] = [];
  let paredes: Matter.Body[] = [];
  let rueda: { cuerpo: Matter.Body; impulso: number; giros: Animation[]; vuelta: number } | null = null;
  let agarre: { union: Matter.Constraint; suelta: Suelta; cliente: Punto } | null = null;
  let cuadro = 0;
  let antes = 0;
  let resto = 0;
  let quietoDesde = 0;
  let solidoBoton: Matter.Body | null = null;
  let fotoDe = 0;
  let tocado = 0;
  /** Una grieta por golpe: sin esto, un solo lanzamiento rompía media palabra. */
  let ultimaGrieta = 0;
  const esperas = new Set<number>();
  const fotoFija = new Map<Suelta, { x: number; y: number; a: number }>();

  const pagina = (r: DOMRect) => ({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height });
  const estaticos = (c: number): Matter.Body[] =>
    c === LETRA ? letras.filter((l) => !l.suelta).map((l) => l.cuerpo).concat(rueda ? [rueda.cuerpo] : []) : c === TEXTO ? textos : suelos;

  function pintar({ el, cuerpo, w, h, o }: Dibujado) {
    const d = girar(o, cuerpo.angle);
    el.style.transform = `translate3d(${(cuerpo.position.x + d.x - w / 2).toFixed(2)}px, ${(cuerpo.position.y + d.y - h / 2).toFixed(2)}px, 0) rotate(${cuerpo.angle.toFixed(4)}rad)`;
  }

  function pintarLetra(l: Letra) {
    const d = girar(l.o, l.cuerpo.angle);
    l.el.style.transform = `translate(${(l.cuerpo.position.x + d.x - l.sitio.x).toFixed(2)}px, ${(l.cuerpo.position.y + d.y - l.sitio.y).toFixed(2)}px) rotate(${l.cuerpo.angle.toFixed(4)}rad)`;
  }

  /** Cuerpo compuesto con las franjas de tinta de un carácter; `caja` va de su esquina a su línea base. */
  function cuerpoDeTinta(franjas: Franja[], tamano: number, caja: { w: number; h: number; base: number }, opciones: Matter.IChamferableBodyDefinition) {
    const partes = franjas.map((f) => Bodies.rectangle((f.x + f.w / 2) * tamano, caja.base + (f.y + f.h / 2) * tamano, f.w * tamano, f.h * tamano));
    const cuerpo = partes.length === 1 ? Body.create({ ...opciones, position: partes[0]!.position, vertices: partes[0]!.vertices }) : Body.create({ ...opciones, parts: partes });
    const o = { x: caja.w / 2 - cuerpo.position.x, y: caja.h / 2 - cuerpo.position.y };
    const base = Math.max(...franjas.map((f) => f.y + f.h));
    const izq = Math.min(...franjas.map((f) => f.x));
    const der = Math.max(...franjas.map((f) => f.x + f.w));
    const pie = { x: ((izq + der) / 2) * tamano - cuerpo.position.x, y: caja.base + base * tamano - cuerpo.position.y };
    return { cuerpo, o, pie };
  }

  /** Dónde queda la línea base dentro de una caja de línea de alto `h`. */
  function lineaBase(fuente: string, tamano: number, h: number) {
    const c = document.createElement("canvas").getContext("2d")!;
    c.font = fuente.replace("%", "100px");
    const m = c.measureText("H");
    const a = (m.fontBoundingBoxAscent / 100) * tamano;
    const d = (m.fontBoundingBoxDescent / 100) * tamano;
    return (h - a - d) / 2 + a;
  }

  // ---------- Medir la página ----------
  function medirLetras() {
    const estilo = getComputedStyle(caidas!);
    const fuente = `400 % ${estilo.fontFamily}`;
    em = parseFloat(estilo.fontSize);
    const viejas = letras;
    letras = [...caidas!.querySelectorAll<HTMLElement>(".caida")].map((el, i) => {
      const vieja = viejas[i];
      el.style.animation = "none";
      el.style.transform = "";
      const giro = (parseFloat(el.style.getPropertyValue("--r")) * Math.PI) / 180;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const r = pagina(el.getBoundingClientRect());
      const sitio = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
      const base = lineaBase(fuente, em, h);
      const texto = vieja ? vieja.el.dataset.letra! : el.textContent!.trim();
      el.dataset.letra = texto;
      const { cuerpo, o, pie } = cuerpoDeTinta(franjasDe(texto, fuente), em, { w, h, base }, estatico(LETRA));
      const d = girar(o, giro);
      Body.setPosition(cuerpo, { x: sitio.x - d.x, y: sitio.y - d.y });
      Body.setAngle(cuerpo, giro);
      const p = girar(pie, giro);
      const l: Letra = {
        el, cuerpo, w, h, o, sitio, giro, pie, em, base,
        pivote: { x: cuerpo.position.x + p.x, y: cuerpo.position.y + p.y },
        inclinada: 0,
        velocidad: 0,
        grietas: vieja?.grietas ?? 0,
        ultima: 0,
        roja: el.classList.contains("rojo"),
        suelta: vieja?.suelta ?? null,
      };
      if (l.suelta) l.suelta.letra = l;
      pintarLetra(l);
      return l;
    });
  }

  /** Un rectángulo por línea de texto, para que ninguna pieza se quede encima de algo que se lee. */
  function lineasDe(...elementos: (Element | null)[]): Matter.Body[] {
    return elementos.flatMap((el) => {
      if (!el) return [];
      const rango = document.createRange();
      rango.selectNodeContents(el);
      return [...rango.getClientRects()]
        .filter((r) => r.width > 2 && r.height > 2)
        .map((r) => {
          const p = pagina(r);
          return Bodies.rectangle(p.x + p.w / 2, p.y + p.h / 2, p.w + 16, p.h + 12, estatico(TEXTO));
        });
    });
  }

  function medirPortada() {
    medirLetras();
    textos = lineasDe(...portada!.querySelectorAll(".rotulo, h1, .portada__intro, .portada__salto"));

    const r = pagina(cinta!.getBoundingClientRect());
    const giro = Math.asin(new DOMMatrix(getComputedStyle(cinta!).transform).b);
    const grueso = 400;
    // El borde de arriba de la cinta, con mucho fondo por debajo para que nada lo atraviese.
    const centro = { x: r.x + r.w / 2, y: r.y + r.h / 2 };
    const baja = girar({ x: 0, y: grueso / 2 - cinta!.offsetHeight / 2 }, giro);
    sueloPortada = centro.y;
    suelos = [Bodies.rectangle(centro.x + baja.x, centro.y + baja.y, cinta!.offsetWidth + 400, grueso, { ...estatico(SUELO), angle: giro, friction: 0.9 })];

    const impulso = rueda?.impulso ?? 0;
    rueda = null;
    if (anillo) {
      const a = pagina(anillo.getBoundingClientRect());
      const giros = [...anillo.querySelectorAll(".anillo")].flatMap((n) => n.getAnimations());
      rueda = {
        cuerpo: Bodies.circle(a.x + a.w / 2, a.y + a.h / 2, a.w * 0.49, { ...estatico(LETRA), friction: 0.2 }, 60),
        impulso,
        giros,
        vuelta: 1,
      };
    }
  }

  function medirContacto() {
    const titular = contacto!.querySelector<HTMLElement>(".contacto__grande")!;
    const r = pagina(contacto!.getBoundingClientRect());
    contactoArriba = r.y;
    const solidos: Matter.Body[] = [];
    const recorrer = document.createTreeWalker(titular, NodeFilter.SHOW_TEXT);
    for (let n = recorrer.nextNode(); n; n = recorrer.nextNode()) {
      const estilo = getComputedStyle(n.parentElement!);
      const fuente = `${estilo.fontWeight} % ${estilo.fontFamily}`;
      const tamano = parseFloat(estilo.fontSize);
      for (let i = 0; i < n.textContent!.length; i++) {
        const c = n.textContent![i]!;
        if (!c.trim()) continue;
        const rango = document.createRange();
        rango.setStart(n, i);
        rango.setEnd(n, i + 1);
        const p = pagina(rango.getBoundingClientRect());
        const base = p.y + lineaBase(fuente, tamano, p.h);
        if (c === "→") {
          // La flecha es fina y deja un hueco con la E: entera, para que no se le pose nada encima y se pueda pulsar.
          const f = franjasDe(c, fuente);
          const arriba = Math.min(...f.map((q) => q.y)) * tamano;
          const abajo = Math.max(...f.map((q) => q.y + q.h)) * tamano;
          const hueco = tamano * 0.4;
          solidos.push(Bodies.rectangle(p.x + (p.w - hueco) / 2, base + (arriba + abajo) / 2, p.w + hueco, abajo - arriba + 12, estatico(TEXTO)));
          continue;
        }
        const visible = estilo.textTransform === "uppercase" ? c.toUpperCase() : c;
        for (const f of franjasDe(visible, fuente)) {
          solidos.push(Bodies.rectangle(p.x + (f.x + f.w / 2) * tamano, base + (f.y + f.h / 2) * tamano, f.w * tamano, f.h * tamano, estatico(TEXTO)));
        }
      }
    }
    textos = solidos.concat(lineasDe(contacto!.querySelector(".rotulo"), ...contacto!.querySelectorAll("li a, li span, .pie")));
    suelos = [Bodies.rectangle(ancho / 2, r.y + r.h + 200, ancho + 800, 400, { ...estatico(SUELO), friction: 0.9 })];
    rueda = null;
  }

  /** Rehace todo lo quieto (letras, textos, suelo, paredes) con las medidas de ahora. No toca lo que se mueve. */
  function medir() {
    const alto = document.documentElement.scrollHeight;
    ancho = document.documentElement.clientWidth;
    Composite.remove(mundo, [...letras.map((l) => l.cuerpo), ...textos, ...suelos, ...paredes, ...(rueda ? [rueda.cuerpo] : [])]);

    const eraContacto = contactoArriba;
    solidoBoton = null;
    textos = [];
    suelos = [];
    if (escena === "contacto") {
      medirContacto();
      const salto = contactoArriba - eraContacto;
      if (eraContacto && salto) for (const s of sueltas) if (!s.aparcada) Body.translate(s.cuerpo, { x: 0, y: salto });
    } else if (escena === "portada") {
      medirPortada();
      // Si no cabe junto al rótulo, aprovechar el espacio libre sobre él.
      const rotulo = portada!.querySelector(".rotulo");
      if (rotulo) {
        const q = pagina(rotulo.getBoundingClientRect());
        const rango = document.createRange();
        rango.selectNodeContents(rotulo);
        const texto = pagina(rango.getBoundingClientRect());
        const derecha = texto.x + texto.w + 24;
        const cabe = derecha + 120 <= q.x + q.w;
        boton.style.left = `${cabe ? derecha : q.x}px`;
        boton.style.top = `${cabe ? q.y + q.h / 2 : q.y - 24}px`;
      }
    }
    paredes = [-194, ancho + 194].map((x) => Bodies.rectangle(x, alto / 2, 400, alto * 3, { ...estatico(PARED), friction: 0.05 }));
    if (escena === "portada") Composite.add(mundo, [...letras.filter((l) => !l.suelta).map((l) => l.cuerpo), ...(rueda ? [rueda.cuerpo] : [])]);
    Composite.add(mundo, [...textos, ...suelos, ...paredes]);
    for (const s of sueltas) {
      if (s.aparcada) continue;
      if (s.cuerpo.position.x < 0 || s.cuerpo.position.x > ancho) Body.setPosition(s.cuerpo, { x: limitar(s.cuerpo.position.x, s.w, ancho - s.w), y: s.cuerpo.position.y });
      s.atraviesa = LETRA | TEXTO;
    }
  }

  // ---------- Piezas ----------
  const fisicaPieza: Matter.IChamferableBodyDefinition = {
    restitution: 0.28,
    friction: 0.5,
    frictionStatic: 0.8,
    frictionAir: 0.006,
    density: 0.0016,
    collisionFilter: { category: PIEZA, mask: TODO, group: 0 },
  };

  function anadir(el: HTMLElement, cuerpo: Matter.Body, w: number, h: number, o: Punto, tipo: Suelta["tipo"]): Suelta {
    const s: Suelta = { el, cuerpo, w, h, o, tipo, atraviesa: 0, aparcada: true, toca: false, apartada: 0 };
    el.style.position = "absolute";
    el.style.left = el.style.top = "0";
    el.style.willChange = "transform";
    el.addEventListener("pointerdown", (e) => coger(e, s), { signal });
    sueltas.push(s);
    return s;
  }

  function envolver(svg: SVGSVGElement, clase: string, lado: number) {
    const el = document.createElement("div");
    el.className = `fisica__pieza ${clase}`;
    el.style.width = el.style.height = `${lado}px`;
    svg.style.display = "block";
    svg.style.overflow = "visible";
    el.append(svg);
    capa.append(el);
    return el;
  }

  function crearTrebol(hojas: 3 | 5, lado: number, relleno: string, linea: string) {
    const el = envolver(dibujarTrebol({ hojas, relleno, linea }, lado), "fisica__trebol", lado);
    const r = lado / 2.2;
    const partes = lobulos(hojas).map((l) => Bodies.circle(l.x * r, l.y * r, l.r * r, {}, 14));
    partes.push(Bodies.circle(0, 0, r * 0.3, {}, 8));
    const cuerpo = Body.create({ ...fisicaPieza, parts: partes });
    anadir(el, cuerpo, lado, lado, { x: -cuerpo.position.x, y: -cuerpo.position.y }, "pieza");
  }

  function crearKanji(caracter: string, lado: number, color: string) {
    const familia = getComputedStyle(document.documentElement).getPropertyValue("--mincho") || "serif";
    const el = envolver(dibujarKanji(caracter, lado, familia, color), "fisica__kanji", lado);
    const { cuerpo, o } = cuerpoDeTinta(franjasDe(caracter, `700 % ${familia}`, 7), lado, { w: lado, h: lado, base: BASE_KANJI * lado }, { ...fisicaPieza, density: 0.0022 });
    anadir(el, cuerpo, lado, lado, o, "pieza");
  }

  /** Pocas a propósito: con catorce, la portada quedaba recargada y competían con el anillo del kanji. */
  function crearPiezas() {
    const t = ancho < 640 ? 0.62 : limitar(ancho / 1440, 0.8, 1.15);
    crearTrebol(5, 96 * t, COLOR.rojo, COLOR.negro);
    crearTrebol(3, 88 * t, COLOR.lavado, COLOR.plata);
    crearKanji("反", 92 * t, COLOR.blanco);
  }

  function aparcar(s: Suelta) {
    if (agarre?.suelta === s) soltar();
    if (!s.aparcada) Composite.remove(mundo, s.cuerpo);
    s.aparcada = true;
    s.el.style.visibility = "hidden";
  }

  /** Deja caer una pieza desde justo encima de la pantalla. */
  function soltarDesdeArriba(s: Suelta, y: number) {
    const margen = Math.max(s.w, s.h) * 0.6;
    if (s.aparcada) Composite.add(mundo, s.cuerpo);
    s.aparcada = false;
    s.atraviesa = s.apartada = 0;
    Body.setPosition(s.cuerpo, { x: azar(margen, ancho - margen), y });
    Body.setAngle(s.cuerpo, azar(-0.8, 0.8));
    Body.setVelocity(s.cuerpo, { x: azar(-2.5, 2.5), y: 2 });
    Body.setAngularVelocity(s.cuerpo, azar(-0.06, 0.06));
    pintar(s);
    s.el.style.visibility = "visible";
  }

  function llover(cuales: Suelta[], y: () => number) {
    const orden = [...cuales].sort(() => Math.random() - 0.5);
    for (const [i, s] of orden.entries()) {
      const espera = window.setTimeout(() => {
        esperas.delete(espera);
        soltarDesdeArriba(s, y());
        andar();
      }, i * 110);
      esperas.add(espera);
    }
  }

  function cancelarLluvia() {
    for (const e of esperas) clearTimeout(e);
    esperas.clear();
  }

  // ---------- Coger y lanzar ----------
  function coger(e: PointerEvent, s: Suelta) {
    if (agarre || e.button !== 0 || s.aparcada) return;
    e.preventDefault();
    s.el.setPointerCapture(e.pointerId);
    s.el.classList.add("fisica__cogida");
    s.atraviesa |= TEXTO | SUELO;
    s.apartada = 0;
    const punto = { x: e.clientX + scrollX, y: e.clientY + scrollY };
    const union = Constraint.create({
      pointA: punto,
      bodyB: s.cuerpo,
      pointB: { x: punto.x - s.cuerpo.position.x, y: punto.y - s.cuerpo.position.y },
      length: 0,
      stiffness: 0.09,
      damping: 0.12,
    });
    Composite.add(mundo, union);
    agarre = { union, suelta: s, cliente: { x: e.clientX, y: e.clientY } };
    const fin = new AbortController();
    s.el.addEventListener(
      "pointermove",
      (m) => {
        if (agarre?.suelta === s) agarre.cliente = { x: m.clientX, y: m.clientY };
        andar();
      },
      { signal: fin.signal },
    );
    for (const tipo of ["lostpointercapture", "pointercancel", "pointerup"] as const) {
      s.el.addEventListener(
        tipo,
        () => {
          fin.abort();
          if (agarre?.suelta === s) soltar();
        },
        { signal: fin.signal },
      );
    }
    andar();
  }

  function soltar() {
    if (!agarre) return;
    Composite.remove(mundo, agarre.union);
    agarre.suelta.el.classList.remove("fisica__cogida");
    agarre = null;
    andar();
  }

  // ---------- Golpes ----------
  function golpear(l: Letra, s: Matter.Body, par: Matter.Pair) {
    const v = Body.getVelocity(s);
    const n = par.collision.normal;
    const fuerza = Math.abs(v.x * n.x + v.y * n.y) * 60;
    if (fuerza < 60) return;
    const apoyo = par.collision.supports.slice(0, (par.collision as unknown as { supportCount?: number }).supportCount ?? 2).filter(Boolean);
    const p = apoyo[0] ? { x: apoyo.reduce((a, q) => a + q.x, 0) / apoyo.length, y: apoyo.reduce((a, q) => a + q.y, 0) / apoyo.length } : s.position;
    // Empuje de lado o en una esquina: la letra se inclina hacia donde la empujan.
    const brazo = { x: p.x - l.pivote.x, y: p.y - l.pivote.y };
    const par2 = (brazo.x * v.y - brazo.y * v.x) / (l.em * l.em);
    l.velocidad += limitar(par2 * Math.sqrt(s.mass) * 2.6, -4.5, 4.5);

    const ahora = performance.now();
    if (fuerza < GOLPE_GRIETA || ahora - ultimaGrieta < 260 || ahora - l.ultima < 700 || escena !== "portada") return;
    ultimaGrieta = l.ultima = ahora;
    l.grietas++;
    const local = girar({ x: p.x - l.cuerpo.position.x, y: p.y - l.cuerpo.position.y }, -l.cuerpo.angle);
    const x = (local.x - l.o.x + l.w / 2) / l.em;
    const y = (local.y - l.o.y + l.h / 2) / l.em;
    // Hacia dentro de la letra, según venía el golpe.
    const rumbo = Math.atan2(v.y, v.x) - l.cuerpo.angle;
    const alCentro = Math.atan2(l.h / 2 / l.em - y, l.w / 2 / l.em - x);
    const angulo = Math.cos(rumbo - alCentro) > 0.2 ? rumbo : alCentro;
    agrietar(l.el, { w: l.w / l.em, h: l.h / l.em, base: l.base / l.em }, { x, y, angulo }, l.roja ? COLOR.negro : COLOR.rojo, l.roja ? COLOR.rojo : COLOR.negro);
    boton.hidden = false;
    // Fuera del propio choque: aquí no se puede cambiar el mundo.
    if (l.grietas >= GRIETAS_PARA_SOLTAR) porSoltar.push({ l, v });
  }
  const porSoltar: { l: Letra; v: Matter.Vector }[] = [];

  function soltarLetra(l: Letra, v: Matter.Vector) {
    if (l.suelta) return;
    const el = document.createElement("div");
    el.className = "fisica__pieza fisica__letra";
    const estilo = getComputedStyle(l.el);
    el.style.cssText = `width:${l.w}px;height:${l.h}px;font:${estilo.fontWeight} ${l.em}px/${l.h}px ${estilo.fontFamily};color:${estilo.color}`;
    // El dibujo pasa entero a la capa, con sus grietas (y el id del recorte se queda sin repetir).
    el.append(...l.el.childNodes);
    capa.append(el);
    l.el.style.visibility = "hidden";
    const fuente = `400 % ${estilo.fontFamily}`;
    const { cuerpo, o } = cuerpoDeTinta(franjasDe(l.el.dataset.letra!, fuente), l.em, { w: l.w, h: l.h, base: l.base }, { ...fisicaPieza, density: 0.0011, restitution: 0.15 });
    Body.setPosition(cuerpo, l.cuerpo.position);
    Body.setAngle(cuerpo, l.cuerpo.angle);
    Body.setVelocity(cuerpo, { x: limitar(v.x * 0.35, -9, 9), y: limitar(v.y * 0.2 - 4, -9, 6) });
    Body.setAngularVelocity(cuerpo, limitar(v.x * 0.004, -0.08, 0.08));
    Composite.remove(mundo, l.cuerpo);
    const s = anadir(el, cuerpo, l.w, l.h, o, "letra");
    s.letra = l;
    s.aparcada = false;
    // Nace pegada a sus vecinas: las atraviesa hasta separarse.
    s.atraviesa = LETRA;
    s.cuerpo.collisionFilter.mask = TODO & ~LETRA;
    l.suelta = s;
    // El hueco queda como estaba al principio, para cuando se recomponga.
    l.inclinada = l.velocidad = 0;
    enderezar(l);
    Composite.add(mundo, cuerpo);
    pintar(s);
  }

  function recomponer() {
    boton.hidden = true;
    for (const l of letras) {
      l.grietas = 0;
      const s = l.suelta;
      if (!s) {
        l.el.querySelector("svg.grieta")?.remove();
        continue;
      }
      const volando = !s.aparcada;
      if (agarre?.suelta === s) soltar();
      Composite.remove(mundo, s.cuerpo);
      sueltas.splice(sueltas.indexOf(s), 1);
      const volver = () => {
        s.el.querySelector("svg.grieta")?.remove();
        l.el.append(...s.el.childNodes);
        l.el.style.visibility = "";
        s.el.remove();
        l.suelta = null;
        if (escena === "portada") {
          Composite.add(mundo, l.cuerpo);
          // Lo que estuviera en su hueco se aparta sin salir disparado.
          for (const q of sueltas) if (!q.aparcada && Query.collides(q.cuerpo, [l.cuerpo]).length) q.atraviesa |= LETRA;
        }
        pintarLetra(l);
        andar();
      };
      if (volando && escena === "portada") {
        const destino = `translate3d(${l.sitio.x - l.w / 2}px, ${l.sitio.y - l.h / 2}px, 0) rotate(${l.giro}rad)`;
        s.el.animate([{ transform: s.el.style.transform }, { transform: destino }], { duration: 620, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }).finished.then(volver, volver);
      } else {
        volver();
      }
    }
    andar();
  }

  const deQuien = (b: Matter.Body) => letras.find((l) => l.cuerpo === b && !l.suelta);
  Events.on(motor, "collisionStart", ({ pairs }) => {
    for (const par of pairs) {
      const a = par.bodyA.parent;
      const b = par.bodyB.parent;
      const l = deQuien(a) ?? deQuien(b);
      if (l) golpear(l, l.cuerpo === a ? b : a, par);
      if (rueda && (a === rueda.cuerpo || b === rueda.cuerpo)) {
        const s = a === rueda.cuerpo ? b : a;
        const v = Body.getVelocity(s);
        const d = { x: s.position.x - rueda.cuerpo.position.x, y: s.position.y - rueda.cuerpo.position.y };
        const largo = Math.hypot(d.x, d.y) || 1;
        // Lo que lleva de lado al tocar el borde: eso es lo que hace girar la rueda.
        const deLado = (d.x * v.y - d.y * v.x) / largo;
        if (Math.abs(deLado) > 1.5) rueda.impulso = limitar(rueda.impulso + deLado * 0.9, -40, 40);
      }
    }
  });
  Events.on(motor, "collisionActive", ({ pairs }) => {
    for (const par of pairs) {
      const a = par.bodyA.parent;
      const b = par.bodyB.parent;
      for (const s of sueltas) if (s.cuerpo === a || s.cuerpo === b) s.toca = true;
      if (!rueda || (a !== rueda.cuerpo && b !== rueda.cuerpo)) continue;
      const s = a === rueda.cuerpo ? b : a;
      const d = { x: s.position.x - rueda.cuerpo.position.x, y: s.position.y - rueda.cuerpo.position.y };
      const largo = Math.hypot(d.x, d.y) || 1;
      // Encima de la rueda: la arrastra hacia donde gira (hacia la derecha si no la ha movido nadie).
      if (d.y > -largo * 0.75) continue;
      const empuje = (Math.sign(rueda.impulso) || 1) * (0.05 + Math.abs(rueda.impulso) * 0.006);
      Body.setVelocity(s, { x: Body.getVelocity(s).x + (-d.y / largo) * empuje, y: Body.getVelocity(s).y + (d.x / largo) * empuje });
    }
  });

  /** «recomponer» es sólido mientras se ve: nada se le posa encima, y lo que ya estuviera ahí cae. */
  function ponerBoton() {
    const toca = escena === "portada" && !boton.hidden;
    if (toca === (solidoBoton !== null)) return;
    if (solidoBoton) {
      Composite.remove(mundo, solidoBoton);
      textos = textos.filter((t) => t !== solidoBoton);
      solidoBoton = null;
      return;
    }
    const p = pagina(boton.getBoundingClientRect());
    solidoBoton = Bodies.rectangle(p.x + p.w / 2, p.y + p.h / 2, p.w + 12, p.h, estatico(TEXTO));
    textos.push(solidoBoton);
    Composite.add(mundo, solidoBoton);
    for (const s of sueltas) if (!s.aparcada && Query.collides(s.cuerpo, [solidoBoton]).length) s.atraviesa |= LETRA | TEXTO;
  }

  // ---------- Un paso ----------
  /** Pone la letra en su inclinación de ahora, apoyada siempre en el mismo punto de la base. */
  function enderezar(l: Letra) {
    const a = l.giro + l.inclinada;
    const p = girar(l.pie, a);
    Body.setAngle(l.cuerpo, a);
    Body.setPosition(l.cuerpo, { x: l.pivote.x - p.x, y: l.pivote.y - p.y });
  }

  function paso() {
    if (agarre) {
      const { union, suelta: s, cliente } = agarre;
      union.pointA = { x: cliente.x + scrollX, y: cliente.y + scrollY };
      // Si el ratón se ha ido lejos y hay una letra en medio, la pieza pasa: no se queda atascada.
      const punta = { x: s.cuerpo.position.x + union.pointB.x, y: s.cuerpo.position.y + union.pointB.y };
      if (Math.hypot(union.pointA.x - punta.x, union.pointA.y - punta.y) > 220 && s.toca && s.cuerpo.speed < 4) s.atraviesa |= LETRA;
      s.atraviesa |= TEXTO | SUELO;
    }
    for (const s of sueltas) {
      if (s.aparcada) continue;
      if (s.atraviesa) {
        const libre = (c: number) => Query.collides(s.cuerpo, estaticos(c)).length === 0;
        if (agarre?.suelta === s) {
          if (s.atraviesa & LETRA && libre(LETRA)) s.atraviesa &= ~LETRA;
        } else {
          // Letras y textos van juntos: entre unas y otros no cabe una pieza, y se quedaría encajada encima de uno.
          if (s.atraviesa & (LETRA | TEXTO)) {
            const sobreTexto = !libre(TEXTO);
            if (!sobreTexto && libre(LETRA)) {
              s.atraviesa &= ~(LETRA | TEXTO | PIEZA);
              s.apartada = 0;
            } else {
              s.atraviesa |= LETRA | TEXTO;
              // Una letra grande no cabe entre la intro y la cinta: si se queda tapando texto, resbala a la derecha.
              // Con un tope de tiempo, por si algo se lo impide: el bucle tiene que poder pararse.
              if (s.apartada > 90) s.atraviesa |= PIEZA; // el montón no la deja pasar
              if (sobreTexto && s.toca && s.cuerpo.speed < 6 && s.apartada++ < 480) Body.setVelocity(s.cuerpo, { x: 5, y: s.cuerpo.velocity.y });
            }
          }
          if (s.atraviesa & SUELO && libre(SUELO)) s.atraviesa &= ~SUELO;
        }
      }
      s.cuerpo.collisionFilter.mask = TODO & ~s.atraviesa;
      const rapidez = s.cuerpo.speed;
      if (rapidez > TOPE) {
        const k = TOPE / rapidez;
        Body.setVelocity(s.cuerpo, { x: s.cuerpo.velocity.x * k, y: s.cuerpo.velocity.y * k });
      } else if (s.toca && rapidez < (performance.now() - tocado > 6000 ? 1.6 : 0.6) && agarre?.suelta !== s) {
        // Casi quieta y apoyada: se frena del todo, para que el montón no tiemble.
        Body.setVelocity(s.cuerpo, { x: s.cuerpo.velocity.x * 0.8, y: s.cuerpo.velocity.y * 0.8 });
        Body.setAngularVelocity(s.cuerpo, s.cuerpo.angularVelocity * 0.8);
      }
      s.toca = false;
    }
    const dt = PASO / 1000;
    for (const l of letras) {
      if (l.suelta || (!l.inclinada && !l.velocidad)) continue;
      l.velocidad += (-l.inclinada * 170 - l.velocidad * 11) * dt;
      l.inclinada = limitar(l.inclinada + l.velocidad * dt, -0.2, 0.2);
      if (Math.abs(l.inclinada) < 0.0006 && Math.abs(l.velocidad) < 0.006) l.inclinada = l.velocidad = 0;
      enderezar(l);
    }
    Engine.update(motor, PASO);
    ponerBoton();
    for (const { l, v } of porSoltar.splice(0)) soltarLetra(l, v);
  }

  /** Lo que se cae por debajo de la pantalla: vuelve desde arriba en la portada y en el contacto; si no, se guarda. */
  function recoger() {
    for (const s of [...sueltas]) {
      if (s.aparcada || agarre?.suelta === s) continue;
      const { y } = s.cuerpo.position;
      const fondo = scrollY + innerHeight + s.h;
      if (escena === "nada") {
        if (y > fondo || y < scrollY - innerHeight) aparcar(s);
      } else if (escena === "portada" ? y > Math.max(fondo, sueloPortada + s.h * 2) : y > document.documentElement.scrollHeight + s.h * 2) {
        soltarDesdeArriba(s, scrollY - s.h);
      }
    }
  }

  function moverRueda(dt: number) {
    if (!rueda) return;
    rueda.impulso *= Math.exp(-dt / 900);
    if (Math.abs(rueda.impulso) < 0.05) rueda.impulso = 0;
    // El anillo de fuera gira a derechas y los otros al revés: el golpe los acelera o los frena a todos por igual.
    const ritmo = limitar(1 + rueda.impulso, -30, 30);
    if (Math.abs(ritmo - rueda.vuelta) < 0.02) return;
    rueda.vuelta = ritmo;
    for (const g of rueda.giros) {
      const t = Number(g.currentTime ?? 0);
      // Marcha atrás sin llegar al principio de la animación, donde se pararía.
      if (t < 3.75e6) g.currentTime = t + 7.5e6;
      g.playbackRate = ritmo;
    }
  }

  /**
   * ¿Se puede parar? Cada medio segundo compara con la foto anterior: lo que cuenta es lo que se ha movido en ese
   * rato, porque sobre la cinta, que está inclinada, todo resbala medio píxel por segundo sin que se note.
   */
  function quieto(ahora: number) {
    const ocupado = agarre !== null || esperas.size > 0 || (rueda?.impulso ?? 0) !== 0 || letras.some((l) => l.inclinada || l.velocidad);
    if (ocupado) quietoDesde = ahora;
    if (ahora - fotoDe < 500) return false;
    fotoDe = ahora;
    // Pasados unos segundos sin tocar nada, se perdona algo más: que un trébol dudando no tenga el bucle encendido.
    const sinTocar = ahora - tocado;
    const margen = sinTocar > 15000 ? 40 : sinTocar > 9000 ? 4 : 0.9;
    let movido = false;
    for (const s of sueltas) {
      if (s.aparcada) continue;
      const { x, y } = s.cuerpo.position;
      const a = s.cuerpo.angle;
      const f = fotoFija.get(s);
      if (!f || Math.hypot(f.x - x, f.y - y) > margen || Math.abs(f.a - a) > margen * 0.02) movido = true;
      fotoFija.set(s, { x, y, a });
    }
    if (movido) quietoDesde = ahora;
    return ahora - quietoDesde >= 500;
  }

  function fotograma(ahora: number) {
    const dt = Math.min(ahora - antes, 50);
    antes = ahora;
    resto += dt;
    while (resto >= PASO) {
      resto -= PASO;
      paso();
    }
    moverRueda(dt);
    recoger();
    for (const s of sueltas) if (!s.aparcada) pintar(s);
    if (escena === "portada") for (const l of letras) if (!l.suelta) pintarLetra(l);
    cuadro = quieto(ahora) ? 0 : requestAnimationFrame(fotograma);
  }

  function andar() {
    quietoDesde = tocado = performance.now();
    if (cuadro || document.hidden) return;
    antes = performance.now();
    resto = 0;
    cuadro = requestAnimationFrame(fotograma);
  }

  // ---------- Escenas ----------
  function cambiar(nueva: Escena) {
    if (nueva === escena) return;
    cancelarLluvia();
    const anterior = escena;
    escena = nueva;
    contactoArriba = 0;
    if (nueva === "nada") {
      // La cinta los suelta: se quita todo lo sólido y caen hasta salir de la pantalla.
      Composite.remove(mundo, [...letras.map((l) => l.cuerpo), ...textos, ...suelos, ...(rueda ? [rueda.cuerpo] : [])]);
      solidoBoton = null;
      textos = [];
      suelos = [];
      if (anterior === "contacto") for (const s of sueltas) aparcar(s);
    } else {
      for (const s of sueltas) aparcar(s);
      medir();
      llover(sueltas, () => (nueva === "contacto" ? Math.max(scrollY, contactoArriba - 200) : scrollY) - 80);
    }
    andar();
  }

  function mirar() {
    // Con el contacto bien a la vista, caen allí; con la cinta de papel ya por encima de media pantalla, se van.
    const c = contacto!.getBoundingClientRect();
    const t = cinta!.getBoundingClientRect();
    const alto = innerHeight;
    if (c.top < alto * 0.5 && t.bottom < 0) return cambiar("contacto");
    if (escena === "contacto" && c.top < alto * 0.8) return;
    if (t.top > alto * (escena === "portada" ? 0.32 : 0.55)) return cambiar("portada");
    if (escena === "portada" && t.top > alto * 0.32) return;
    cambiar("nada");
  }

  // ---------- En marcha ----------
  medir();
  crearPiezas();
  for (const s of sueltas) s.el.style.visibility = "hidden";
  llover(sueltas, () => scrollY - 80);
  mirar();

  addEventListener(
    "scroll",
    () => {
      mirar();
      if (agarre || sueltas.some((s) => !s.aparcada)) if (escena === "nada" || agarre) andar();
    },
    { passive: true, signal },
  );
  document.addEventListener("visibilitychange", () => (document.hidden ? (cancelAnimationFrame(cuadro), (cuadro = 0)) : andar()), { signal });
  boton.addEventListener("click", recomponer, { signal });

  let espera = 0;
  // Guardar las medidas iniciales antes de esperar al observador. Puede haber un
  // cambio de ancho real durante los primeros 150 ms.
  const tallaActual = () => [
    document.documentElement.clientWidth,
    Math.round(pagina(cinta.getBoundingClientRect()).y),
    escena === "contacto" ? Math.round(pagina(contacto.getBoundingClientRect()).y) : 0,
  ].join();
  let talla = tallaActual();
  const observador = new ResizeObserver(() => {
    clearTimeout(espera);
    espera = window.setTimeout(() => {
      // Al bajar, las secciones .lejos toman su alto real y la página cambia: solo importa si toca lo que usamos.
      const t = tallaActual();
      if (t === talla) return;
      talla = t;
      medir();
      if (escena !== "nada") {
        // Con todo cambiado de sitio, lo más limpio es que vuelvan a caer.
        cancelarLluvia();
        for (const s of sueltas) aparcar(s);
        llover(sueltas, () => (escena === "contacto" ? Math.max(scrollY, contactoArriba - 200) : scrollY) - 80);
      }
      andar();
    }, 150);
  });
  observador.observe(document.body);

  return {
    quitar() {
      corte.abort();
      observador.disconnect();
      cancelarLluvia();
      clearTimeout(espera);
      cancelAnimationFrame(cuadro);
      recomponer();
      for (const l of letras) {
        l.el.getAnimations().forEach((a) => a.cancel());
        l.el.style.visibility = "";
        l.el.style.transform = "";
      }
      Engine.clear(motor);
      capa.remove();
      boton.remove();
    },
  };
}
