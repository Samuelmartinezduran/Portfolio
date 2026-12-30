// Pruebas en un navegador real. En la portada, el comportamiento: sin cookies ni nada de Google, paleta de comandos,
// atajos, vídeo, charla, contador y anillos; en las páginas de proyecto, fases y barras. Después, todas las páginas (portada, proyectos, privacidad, 404):
// metadatos, datos estructurados, enlaces internos, móvil, movimiento reducido, teclado y que las cifras digan lo
// mismo en el contador, llms.txt y el JSON-LD. Uso: `npm run prueba:navegador`.
//
// 1. Compila una copia en dist-prueba/ como si fuera producción en Vercel.
// 2. La sirve en un puerto local con un servidor estático mínimo.
// 3. La recorre con puppeteer-core y el navegador del sistema (Edge en Windows, Chrome en macOS y Linux;
//    otro con la variable NAVEGADOR=/ruta/al/ejecutable).
// 4. Borra dist-prueba/ al terminar.
import { spawnSync } from "node:child_process";
import { createReadStream, existsSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import puppeteer from "puppeteer-core";

const SALIDA = "dist-prueba";

// Orden fija, sin datos de fuera: se puede pasar como una sola cadena al shell.
const compilacion = spawnSync(`npx astro build --outDir ${SALIDA}`, {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, VERCEL_ENV: "production" },
});
if (compilacion.status !== 0) process.exit(compilacion.status ?? 1);

const tipos = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};
// Lo que contestaría api/sonando.js en Vercel si sonara algo (la función se prueba aparte, en el apartado 18).
const SONANDO_PRUEBA = {
  estado: "sonando",
  titulo: "Canción de prueba",
  artista: "Grupo de prueba",
  url: "https://open.spotify.com/track/prueba",
};
// Lo que contesta ahora el /api/sonando simulado: la prueba «en directo» (apartado 18) lo cambia con la página abierta
// para simular que se salta una canción o se pausa.
let respuestaSonando = SONANDO_PRUEBA;
let peticionesSonando = 0;
const CAMBIADA = { estado: "sonando", titulo: "Otra canción", artista: "Otro grupo", url: "https://open.spotify.com/track/otra" };

const servidor = createServer((peticion, respuesta) => {
  const ruta = normalize(decodeURIComponent(new URL(peticion.url ?? "/", "http://x").pathname));
  if (ruta.replace(/\\/g, "/") === "/api/sonando") {
    respuesta.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    peticionesSonando++;
    respuesta.end(JSON.stringify(respuestaSonando));
    return;
  }
  let archivo = join(SALIDA, ruta);
  if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = join(archivo, "index.html");
  if (!archivo.startsWith(SALIDA) || !existsSync(archivo)) {
    // Como Vercel: la 404 de Astro con su código.
    respuesta.writeHead(404, { "Content-Type": tipos[".html"] });
    createReadStream(join(SALIDA, "404.html")).pipe(respuesta);
    return;
  }
  const tipo = tipos[extname(archivo)] ?? "application/octet-stream";
  const tamano = statSync(archivo).size;
  // Peticiones parciales (Range), como Vercel: sin ellas el navegador no puede saltar dentro del vídeo.
  const rango = /^bytes=(\d*)-(\d*)$/.exec(peticion.headers.range ?? "");
  if (rango) {
    const inicio = rango[1] ? Number(rango[1]) : tamano - Number(rango[2]);
    const fin = rango[1] && rango[2] ? Math.min(Number(rango[2]), tamano - 1) : tamano - 1;
    respuesta.writeHead(206, {
      "Content-Type": tipo,
      "Content-Range": `bytes ${inicio}-${fin}/${tamano}`,
      "Content-Length": fin - inicio + 1,
      "Accept-Ranges": "bytes",
    });
    createReadStream(archivo, { start: inicio, end: fin }).pipe(respuesta);
    return;
  }
  respuesta.writeHead(200, { "Content-Type": tipo, "Content-Length": tamano, "Accept-Ranges": "bytes" });
  createReadStream(archivo).pipe(respuesta);
});
await new Promise((resolver) => servidor.listen(0, "127.0.0.1", resolver));
const URL_BASE = `http://127.0.0.1:${servidor.address().port}/`;

const rutasNavegador = {
  win32: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  linux: "/usr/bin/google-chrome",
};
const resultados = [];
const comprobar = (nombre, ok, detalle = "") => resultados.push({ nombre, ok: Boolean(ok), detalle });

const navegador = await puppeteer.launch({
  executablePath: process.env.NAVEGADOR ?? rutasNavegador[process.platform],
  headless: true,
  args: ["--autoplay-policy=no-user-gesture-required"],
});
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 1440, height: 900 });

const errores = [];
pagina.on("pageerror", (e) => errores.push(String(e)));
const fallidas = [];
pagina.on("response", (r) => {
  if (r.status() >= 400) fallidas.push(`${r.status()} ${r.url()}`);
});
pagina.on("console", (m) => {
  // Los 404 de recursos se miran aparte con su URL (ver «fallidas»).
  if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) errores.push(m.text());
});
const peticionesGoogle = [];
pagina.on("request", (r) => {
  if (/googletagmanager\.com|google-analytics\.com|doubleclick\.net/.test(r.url())) peticionesGoogle.push(r.url());
});

// 1. Sin GA4 (ver el ADR «Sin GA4: solo Vercel Web Analytics»): ni aviso de cookies, ni peticiones a Google, ni
// cookies en el navegador. La última comprobación, la de las cookies, va al final, después de recorrerlo todo.
await pagina.goto(URL_BASE, { waitUntil: "networkidle0" });
comprobar("sin aviso de cookies", (await pagina.$("[data-consentimiento]")) === null);
comprobar("no se carga nada de Google", peticionesGoogle.length === 0, peticionesGoogle.join(", "));

// El rótulo se lee desde el inicio de la cuenta.
const rotuloInicial = await pagina.$eval("#contador-t", (e) =>
  e.textContent.trim() === "Comprobado" && getComputedStyle(e).opacity === "1");
await pagina.$eval("[data-contador]", (e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
const cuentaTerminada = await pagina.waitForFunction(() => {
  return document.querySelector(".contador__vivo").textContent === document.querySelector(".contador__fantasma").textContent;
}, { timeout: 5000 }).then(() => true, () => false);
comprobar("«Comprobado» aparece desde el inicio y la cuenta llega al total", rotuloInicial && cuentaTerminada);
await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));

// 5. Paleta: Ctrl+K abre, filtra, aria-activedescendant sigue la selección, Escape cierra.
await pagina.keyboard.down("Control");
await pagina.keyboard.press("k");
await pagina.keyboard.up("Control");
comprobar("Ctrl+K abre la paleta", await pagina.$eval("[data-paleta]", (d) => d.open));
await pagina.keyboard.type("linked");
const visiblesPaleta = await pagina.$$eval("[data-accion]", (os) => os.filter((o) => !o.hidden).map((o) => o.textContent.trim()));
comprobar("la paleta filtra al escribir", visiblesPaleta.length === 1 && visiblesPaleta[0].startsWith("Abrir LinkedIn"), visiblesPaleta.join(" | "));
const activo = await pagina.$eval("[data-buscar]", (i) => i.getAttribute("aria-activedescendant"));
const idElegido = await pagina.$$eval("[data-accion]", (os) => os.find((o) => o.getAttribute("aria-selected") === "true")?.id);
comprobar("aria-activedescendant apunta a la opción elegida", activo && activo === idElegido, `${activo} / ${idElegido}`);
await pagina.keyboard.press("Escape");
comprobar("Escape cierra la paleta", !(await pagina.$eval("[data-paleta]", (d) => d.open)));

// 6. Atajos: «2» lleva a experiencia; desactivados, no hacen nada.
await pagina.evaluate(() => window.scrollTo(0, 0));
await pagina.keyboard.press("2");
await new Promise((r) => setTimeout(r, 1200));
const yExperiencia = await pagina.$eval("#experiencia", (s) => Math.round(s.getBoundingClientRect().top));
comprobar("el atajo 2 lleva a experiencia", Math.abs(yExperiencia) < 120, `top=${yExperiencia}`);
const focoExperiencia = await pagina.evaluate(() => document.activeElement?.id);
comprobar("el atajo también mueve el foco a experiencia", focoExperiencia === "experiencia", focoExperiencia ?? "ninguno");
await pagina.keyboard.down("Control");
await pagina.keyboard.press("k");
await pagina.keyboard.up("Control");
await pagina.keyboard.type("desactivar atajos");
await pagina.keyboard.press("Enter");
// Se espera a que acabe el desplazamiento suave del «2» (1,2 s largos) y se sube al instante: si no, su último
// fotograma caía después del salto y parecía que «3» había movido la página.
await pagina.evaluate(async () => {
  for (let antes = -1, quietos = 0; quietos < 10; antes = window.scrollY) {
    await new Promise((r) => requestAnimationFrame(r));
    quietos = window.scrollY === antes ? quietos + 1 : 0;
  }
});
await pagina.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await pagina.keyboard.press("3");
await new Promise((r) => setTimeout(r, 800));
const yTrasDesactivar = await pagina.evaluate(() => Math.round(window.scrollY));
comprobar("con los atajos desactivados, «3» no mueve la página", yTrasDesactivar === 0, `scrollY=${yTrasDesactivar}`);
comprobar(
  "la preferencia de atajos se guarda",
  (await pagina.evaluate(() => localStorage.getItem("atajos"))) === "no",
);

// 7. Vídeo de la pieza: arranca al verse y el botón lo pausa.
await pagina.$eval("[data-pieza-video] video", (v) => v.scrollIntoView({ block: "center" }));
await new Promise((r) => setTimeout(r, 2500));
const enMarcha = await pagina.$eval("[data-pieza-video] video", (v) => !v.paused);
comprobar("el vídeo se reproduce al verse", enMarcha);
await pagina.click("[data-video-boton]");
await new Promise((r) => setTimeout(r, 300));
const tras = await pagina.$eval("[data-pieza-video] video", (v) => v.paused);
const textoBoton = await pagina.$eval("[data-video-boton]", (b) => b.textContent.trim());
comprobar("el botón pausa el vídeo", tras && textoBoton.includes("reproducir"), textoBoton);
const tramos = await pagina.$$eval(".metraje span", (es) => es.map((e) => Number(e.style.getPropertyValue("--avance"))));
comprobar("la barra sigue el primer capítulo del vídeo", tramos.length > 1 && tramos[0] > 0 && tramos[1] === 0, JSON.stringify(tramos));

// 7b. Charla del asistente: al verla, todas sus líneas acaban a la vista.
await pagina.$eval("[data-charla]", (c) => c.scrollIntoView({ block: "center" }));
await pagina
  .waitForFunction(() => [...document.querySelectorAll("[data-charla] li")].every((l) => l.classList.contains("vista")), { timeout: 15000 })
  .catch(() => {});
const charlaFin = await pagina.$$eval("[data-charla] li", (ls) => ls.length > 0 && ls.every((l) => l.classList.contains("vista")));
comprobar("la charla del asistente sale entera al verla", charlaFin);

await pagina.focus("[data-video-boton]");
await pagina.keyboard.press("Tab");
await new Promise((r) => setTimeout(r, 400));
const trazo = await pagina.$eval("#deep-prep .enlace-flecha", (a) => {
  const estilo = getComputedStyle(a, "::before");
  return a.matches(":focus-visible") && estilo.content !== "none" && new DOMMatrix(estilo.transform).a === 1;
});
comprobar("el enlace del proyecto muestra el trazo al recibir el foco de teclado", trazo);
const recibo = await pagina.$eval("[data-charla] .recibo", (e) => e.textContent);
comprobar("la llamada termina en el recibo de la demo", /demo.*21:00.*Ana.*4 personas/s.test(recibo), recibo);

// 7c. Páginas de proyecto: las fases del vídeo de Deep Prep y las barras de agenteval.
const detalle = await navegador.newPage();
// Las páginas de proyecto también cuentan: un bloqueo de la CSP sale como error en la consola.
detalle.on("console", (m) => {
  if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) errores.push(m.text());
});
await detalle.setViewport({ width: 1440, height: 900 });
await detalle.goto(`${URL_BASE}proyectos/deep-prep/`, { waitUntil: "networkidle0" });
await detalle.$$eval("[data-capitulos] button", (bs) => bs.find((b) => b.textContent.trim() === "progreso").click());
await new Promise((r) => setTimeout(r, 600));
const fase = await detalle.$eval("[data-video] video", (v) => {
  v.pause();
  const actual = document.querySelector("[data-capitulos] [aria-current='step']");
  const boton = [...document.querySelectorAll("[data-capitulos] button")].find((x) => x.textContent.trim() === "progreso");
  return { t: v.currentTime, actual: actual?.textContent.trim(), desde: Number(boton.dataset.desde), hasta: Number(boton.dataset.hasta) };
});
comprobar(
  "pulsar una fase salta a su segundo",
  fase.t >= fase.desde && fase.t < fase.hasta,
  `t=${fase.t} (fase de ${fase.desde} a ${fase.hasta})`,
);
comprobar("la fase pulsada queda marcada", fase.actual === "progreso", fase.actual ?? "ninguna");
// El tráiler va sin pista de audio: la licencia de su canción no permite alojarla aquí. Y como enseña arte de Riot, la
// página lleva su aviso y la portada, el corto.
const sinAudio = await detalle.$eval("[data-video] video", async (v) => {
  v.muted = false;
  v.currentTime = 1;
  await v.play();
  await new Promise((r) => setTimeout(r, 800));
  v.pause();
  return { bytes: v.webkitAudioDecodedByteCount, video: v.webkitDecodedFrameCount };
});
comprobar("el tráiler de Deep Prep no lleva sonido", sinAudio.bytes === 0 && sinAudio.video > 0, JSON.stringify(sinAudio));
const avisoRiot = await detalle.$eval("#pruebalo .aviso", (a) => a.innerText);
const avisoPortada = await pagina.$eval("#deep-prep .pieza__aviso", (a) => a.textContent);
comprobar(
  "el aviso de Riot Games está en la página de Deep Prep y en su pieza",
  avisoRiot.includes("isn't endorsed by Riot Games") && avisoRiot.includes("Legal Jibber Jabber") && avisoPortada.includes("Riot Games"),
  avisoPortada,
);
await detalle.goto(`${URL_BASE}proyectos/agenteval/`, { waitUntil: "networkidle0" });
await detalle.$eval("[data-evaluacion]", (c) => c.scrollIntoView({ block: "center" }));
await new Promise((r) => setTimeout(r, 1500));
const anchos = await detalle.$$eval("[data-evaluacion] .barras__pista i", (is) =>
  is.map((i) => Math.round((i.getBoundingClientRect().width / i.parentElement.getBoundingClientRect().width) * 100)),
);
comprobar("las barras de agenteval se llenan con su nota", anchos.join(",") === "100,67,100", anchos.join(","));
// Cryptonite: las filas del informe salen una a una al verlo y la que falla va marcada.
await detalle.goto(`${URL_BASE}proyectos/cryptonite/`, { waitUntil: "networkidle0" });
await detalle.$eval("[data-informe]", (c) => c.scrollIntoView({ block: "center" }));
await detalle
  .waitForFunction(() => [...document.querySelectorAll("[data-informe] .informe__fila, [data-informe] .informe__hallazgo")].every((f) => f.classList.contains("vista")), { timeout: 10000 })
  .catch(() => {});
await new Promise((r) => setTimeout(r, 800));
const informe = await detalle.evaluate(() => ({
  filas: document.querySelectorAll("[data-informe] .informe__fila").length,
  vistas: [...document.querySelectorAll("[data-informe] .informe__fila, [data-informe] .informe__hallazgo")].every((f) => f.classList.contains("vista")),
  fallan: [...document.querySelectorAll("[data-informe] .informe__fila--falla .informe__estado")].map((e) => e.textContent.trim()),
  captura: document.querySelector("[data-informe] .informe__captura img")?.naturalWidth > 0,
}));
comprobar(
  "el informe de Cryptonite sale entero al verlo, con su fila que falla marcada y la captura del agente",
  informe.filas === 6 && informe.vistas && informe.fallan.join() === "4/5 · FAIL" && informe.captura,
  JSON.stringify(informe),
);
// Su tráiler lleva sonido: ni arranca solo ni se descarga hasta que alguien le da, y entonces se reproduce.
const trailer = await detalle.$eval("[data-trailer] video", (v) => ({ parado: v.paused, sinBajar: v.preload === "none" && v.readyState === 0, mandos: v.controls }));
const trailerSuena = await detalle.$eval("[data-trailer] video", async (v) => {
  v.muted = true;
  await v.play().catch(() => {});
  await new Promise((r) => setTimeout(r, 1000));
  return v.currentTime > 0 && v.videoWidth === 1280;
});
comprobar(
  "el tráiler de Cryptonite espera a que le den y se reproduce",
  trailer.parado && trailer.sinBajar && trailer.mandos && trailerSuena,
  JSON.stringify({ ...trailer, trailerSuena }),
);
await detalle.close();

// 8. Portada: el nombre completo como h1, Anton cargada, el kanji y los anillos como adorno, y el contador igual
// a la suma de su desglose.
const portada = await pagina.evaluate(async () => {
  await document.fonts.ready;
  const h1 = document.querySelector("h1");
  const numero = (t) => Number(t.replace(/\D/g, ""));
  const desglose = [...document.querySelectorAll(".contador__desglose dd")].map((d) => numero(d.textContent));
  return {
    h1: h1?.textContent.replace(/\s+/g, " ").trim(),
    anton: document.fonts.check('1em "Anton"'),
    kanji: document.querySelector(".portada__kanji")?.getAttribute("aria-hidden") === "true",
    anillos: [...document.querySelectorAll(".pieza")].filter((p) => p.querySelector(".anillo[aria-hidden='true']")).length,
    total: Number(document.querySelector(".contador__numero").dataset.contador),
    lector: numero(document.querySelector(".contador__numero .solo-lector").textContent),
    suma: desglose.reduce((a, b) => a + b, 0),
  };
});
comprobar(
  "la portada lleva el nombre como h1, Anton, el kanji y los anillos de adorno y el contador cuadra",
  portada.h1 === "Samuel Martínez Durán" && portada.anton && portada.kanji && portada.anillos === 3 &&
    portada.total === portada.suma && portada.lector === portada.total && portada.total > 0,
  JSON.stringify(portada),
);

// 8a. En el ordenador, cada pieza lleva sus tres cifras a un lado del anillo y su texto al otro, sin montarse.
const lados = await pagina.$$eval(".pieza", (ps) =>
  ps.map((p) => {
    const caja = (s) => p.querySelector(s).getBoundingClientRect();
    const [cifras, anillo, pie] = [caja(".pieza__cifras"), caja(".pieza__escenario"), caja(".pieza__pie")];
    const [izq, der] = cifras.left < anillo.left ? [cifras, pie] : [pie, cifras];
    return p.querySelectorAll(".pieza__cifras dd").length === 3 && izq.right <= anillo.left && der.left >= anillo.right;
  }),
);
comprobar("las piezas llevan sus cifras a un lado del anillo y el texto al otro", lados.length === 3 && lados.every(Boolean), lados.join());

// 8b. Otros proyectos: la lista compacta, sin desbordar.
const otros = await pagina.evaluate(() => ({
  filas: [...document.querySelectorAll(".otros li")].map((li) => li.id),
  paginas: [...document.querySelectorAll(".otros a[href^='/proyectos/']")].map((a) => a.getAttribute("href")),
  desborda: document.documentElement.scrollWidth > document.documentElement.clientWidth,
}));
comprobar(
  "«Otros proyectos» lista agenteval y Latrisco, con el enlace a su página, Duelos, Boba Bounce, Desk y Lowmark",
  otros.filas.join(",") === "agenteval,latrisco,duelos,boba-bounce,desk,lowmark" && otros.paginas.join(",") === "/proyectos/agenteval/,/proyectos/latrisco/" && !otros.desborda,
  JSON.stringify(otros),
);
const marcas = await pagina.evaluate(() => ({
  conMarca: [...document.querySelectorAll(".otros li")].every((fila) => fila.querySelector('.otros__marca svg[aria-hidden="true"] path')),
  privado: !document.querySelector("#desk a"),
}));
comprobar("cada proyecto tiene una ilustración y Desk sigue sin enlace privado", marcas.conMarca && marcas.privado, JSON.stringify(marcas));

// 9. Páginas de proyecto: la portada las enlaza, cargan con su h1, su canónica y sus migas, y el enlace al
// siguiente proyecto funciona.
const enlacesProyecto = await pagina.$$eval(".pieza__enlaces a[href^='/proyectos/']", (as) => as.map((a) => a.getAttribute("href")));
comprobar(
  "las piezas de la portada son Deep Prep, Cryptonite y el asistente, y enlazan sus páginas",
  enlacesProyecto.join(",") === "/proyectos/deep-prep/,/proyectos/cryptonite/,/proyectos/asistente-reservas/",
  enlacesProyecto.join(","),
);
for (const [id, nombre] of [
  ["deep-prep", "Deep Prep"],
  ["cryptonite", "Cryptonite"],
  ["asistente-reservas", "Asistente telefónico de reservas"],
  ["agenteval", "agenteval"],
  ["latrisco", "Latrisco"],
]) {
  await pagina.goto(`${URL_BASE}proyectos/${id}/`, { waitUntil: "networkidle0" });
  const datos = await pagina.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent.trim(),
    canonica: document.querySelector("link[rel=canonical]")?.href,
    migas: [...document.querySelectorAll("script[type='application/ld+json']")].some((s) => s.textContent.includes("BreadcrumbList")),
    secciones: document.querySelectorAll(".seccion").length,
  }));
  comprobar(
    `la página de ${nombre} carga con su h1, canónica y migas`,
    datos.h1 === nombre && datos.canonica?.endsWith(`/proyectos/${id}/`) && datos.migas && datos.secciones === 7,
    JSON.stringify(datos),
  );
}
await pagina.goto(`${URL_BASE}proyectos/deep-prep/`, { waitUntil: "networkidle0" });
await Promise.all([pagina.waitForNavigation({ waitUntil: "networkidle0" }), pagina.click(".siguiente__proyecto")]);
comprobar("«siguiente proyecto» lleva de Deep Prep a Cryptonite", pagina.url().endsWith("/proyectos/cryptonite/"), pagina.url());
await Promise.all([pagina.waitForNavigation({ waitUntil: "networkidle0" }), pagina.click(".siguiente__proyecto")]);
comprobar("de Cryptonite al asistente", pagina.url().endsWith("/proyectos/asistente-reservas/"), pagina.url());
await Promise.all([pagina.waitForNavigation({ waitUntil: "networkidle0" }), pagina.click(".siguiente__proyecto")]);
comprobar("y del asistente a agenteval", pagina.url().endsWith("/proyectos/agenteval/"), pagina.url());
await Promise.all([pagina.waitForNavigation({ waitUntil: "networkidle0" }), pagina.click(".siguiente__proyecto")]);
comprobar("y de agenteval a Latrisco", pagina.url().endsWith("/proyectos/latrisco/"), pagina.url());
// Cryptonite: privado como el asistente, y la palabra «Pokémon» solo en el texto, nunca en el título, el h1 ni las
// etiquetas para redes.
await pagina.goto(`${URL_BASE}proyectos/cryptonite/`, { waitUntil: "networkidle0" });
const cryptonitePagina = await pagina.evaluate(() => ({
  about: [...document.querySelectorAll("script[type='application/ld+json']")].some((s) => s.textContent.includes('"about"')),
  verifica: document.querySelector("#pruebalo-t")?.textContent.trim(),
  titulos: [document.title, document.querySelector("h1")?.textContent, document.querySelector("meta[property='og:title']")?.content ?? ""].join(" | "),
  enlacesFuera: [...document.querySelectorAll(".enlaces a")].map((a) => a.href).join(" "),
}));
comprobar(
  "la página de Cryptonite: sin repositorio, «Cómo se verifica», sin más enlace fuera que la wiki y sin «Pokémon» en los títulos",
  !cryptonitePagina.about && cryptonitePagina.verifica === "Cómo se verifica" && cryptonitePagina.enlacesFuera === "https://cryptonite.samuelmartinez.dev/" && !/pok[eé]mon/i.test(cryptonitePagina.titulos),
  JSON.stringify(cryptonitePagina),
);
// El asistente no tiene repositorio público: su página no apunta a un nodo de código que no existe y enseña
// «Cómo se verifica» en vez de «Pruébalo».
await pagina.goto(`${URL_BASE}proyectos/asistente-reservas/`, { waitUntil: "networkidle0" });
const asistentePagina = await pagina.evaluate(() => ({
  about: [...document.querySelectorAll("script[type='application/ld+json']")].some((s) => s.textContent.includes('"about"')),
  verifica: document.querySelector("#pruebalo-t")?.textContent.trim(),
  herramientas: document.querySelectorAll(".tabla__codigo").length,
  captura: (() => { const i = document.querySelector(".captura img"); return Boolean(i && i.getAttribute("src").includes("asistente-agenda")); })(),
}));
comprobar(
  "la página del asistente: sin repositorio en los datos, «Cómo se verifica», sus herramientas y la agenda real",
  !asistentePagina.about && asistentePagina.verifica === "Cómo se verifica" && asistentePagina.herramientas === 8 && asistentePagina.captura,
  JSON.stringify(asistentePagina),
);
const sitemap = await (await fetch(`${URL_BASE}sitemap.xml`)).text();
comprobar(
  "el sitemap incluye las páginas de proyecto",
  sitemap.includes("/proyectos/deep-prep/") && sitemap.includes("/proyectos/cryptonite/") && sitemap.includes("/proyectos/asistente-reservas/") && sitemap.includes("/proyectos/agenteval/") && sitemap.includes("/proyectos/latrisco/"),
);

// 10. Todas las páginas, una a una: código HTTP, idioma, un solo h1, título y descripción, canónica o noindex,
// JSON-LD que se puede leer, «Saltar al contenido» con destino, enlaces internos con destino y nada que desborde
// a 390 px de ancho.
const paginas = [
  { ruta: "", estado: 200, indexable: true, h1: "Samuel Martínez Durán" },
  { ruta: "proyectos/deep-prep/", estado: 200, indexable: true, h1: "Deep Prep" },
  { ruta: "proyectos/cryptonite/", estado: 200, indexable: true, h1: "Cryptonite" },
  { ruta: "proyectos/asistente-reservas/", estado: 200, indexable: true, h1: "Asistente telefónico de reservas" },
  { ruta: "proyectos/agenteval/", estado: 200, indexable: true, h1: "agenteval" },
  { ruta: "proyectos/latrisco/", estado: 200, indexable: true, h1: "Latrisco" },
  { ruta: "privacidad/", estado: 200, indexable: false, h1: "Privacidad y cookies" },
  { ruta: "esta-ruta-no-existe/", estado: 404, indexable: false, h1: "Aquí no hay nada." },
];
const enlacesInternos = new Set();
for (const { ruta, estado, indexable, h1 } of paginas) {
  for (const ancho of [1440, 390]) {
    await pagina.setViewport({ width: ancho, height: 900 });
    const respuesta = await pagina.goto(`${URL_BASE}${ruta}`, { waitUntil: "networkidle0" });
    const d = await pagina.evaluate(() => {
      const meta = (n) => document.querySelector(`meta[name='${n}']`)?.content ?? "";
      const jsonld = [...document.querySelectorAll("script[type='application/ld+json']")].map((s) => {
        try {
          return JSON.parse(s.textContent)["@graph"]?.map((n) => n["@type"]) ?? ["sin @graph"];
        } catch {
          return ["JSON roto"];
        }
      });
      return {
        lang: document.documentElement.lang,
        h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.replace(/\s+/g, " ").trim()),
        titulo: document.title,
        descripcion: meta("description"),
        robots: meta("robots"),
        canonica: document.querySelector("link[rel=canonical]")?.href ?? "",
        ogImagen: document.querySelector("meta[property='og:image']")?.content ?? "",
        jsonld: jsonld.flat(),
        saltar: !!document.querySelector(".saltar-contenido") && !!document.getElementById("contenido"),
        anclas: [...document.querySelectorAll("a[href^='#']")]
          .map((a) => a.getAttribute("href"))
          .filter((h) => h.length > 1 && !document.getElementById(h.slice(1))),
        internos: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")),
        desborda: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    const nombre = `/${ruta}${ancho === 390 ? " (390 px)" : ""}`;
    if (ancho === 390) {
      comprobar(`${nombre}: nada desborda en el móvil`, d.desborda <= 0, `sobran ${d.desborda} px`);
      continue;
    }
    comprobar(`${nombre}: responde ${estado}`, respuesta.status() === estado, String(respuesta.status()));
    comprobar(
      `${nombre}: español, un h1 («${h1}»), título y descripción`,
      // Título de hasta 65 caracteres; descripción de 50 a 165 en las indexables (las otras no salen en buscadores).
      d.lang === "es" && d.h1.length === 1 && d.h1[0] === h1 && d.titulo.length > 10 && d.titulo.length <= 65 &&
        d.descripcion.length > 0 && (!indexable || (d.descripcion.length >= 50 && d.descripcion.length <= 165)),
      JSON.stringify({ lang: d.lang, h1: d.h1, titulo: d.titulo.length, descripcion: d.descripcion.length }),
    );
    comprobar(
      indexable ? `${nombre}: canónica propia y JSON-LD con Person` : `${nombre}: noindex, sin canónica ni JSON-LD`,
      indexable
        ? d.canonica === `https://samuelmartinez.dev/${ruta}` && d.jsonld.includes("Person") && !d.jsonld.includes("JSON roto")
        : d.robots === "noindex" && !d.canonica && d.jsonld.length === 0,
      JSON.stringify({ canonica: d.canonica, robots: d.robots, jsonld: d.jsonld }),
    );
    comprobar(
      `${nombre}: «Saltar al contenido», anclas con destino e imagen para redes`,
      d.saltar && d.anclas.length === 0 && d.ogImagen === "https://samuelmartinez.dev/og.png",
      JSON.stringify({ saltar: d.saltar, anclasRotas: d.anclas }),
    );
    d.internos.forEach((h) => enlacesInternos.add(h.split("#")[0]));
  }
}
await pagina.setViewport({ width: 1440, height: 900 });

// 11. Cada enlace interno de todas las páginas, y cada URL del sitemap, existe; el sitemap coincide con las
// canónicas y robots.txt lo anuncia.
const rotos = [];
for (const h of enlacesInternos) {
  const r = await fetch(new URL(h, URL_BASE));
  if (!r.ok) rotos.push(`${r.status} ${h}`);
}
comprobar(`los ${enlacesInternos.size} enlaces internos responden 200`, rotos.length === 0, rotos.join(" | "));
const urlsSitemap = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
comprobar(
  "el sitemap lista justo las páginas indexables",
  urlsSitemap.join(",") === paginas.filter((p) => p.indexable).map((p) => `https://samuelmartinez.dev/${p.ruta}`).join(","),
  urlsSitemap.join(","),
);
const robots = await (await fetch(`${URL_BASE}robots.txt`)).text();
comprobar("robots.txt deja pasar a todos y anuncia el sitemap", /User-agent: \*\s+Allow: \//.test(robots) && robots.includes("Sitemap: https://samuelmartinez.dev/sitemap.xml"));

// 12. La 404 enseña la ruta que se pidió y lleva a la portada.
await pagina.goto(`${URL_BASE}una/ruta/inventada`, { waitUntil: "networkidle0" });
const ruta404 = await pagina.$$eval("[data-ruta]", (es) => es.map((e) => e.textContent));
comprobar("la 404 enseña la ruta pedida", ruta404.length === 2 && ruta404.every((r) => r === "/una/ruta/inventada"), ruta404.join(","));

// 13. Privacidad: no habla de Google Analytics ni tiene botón de cookies, y «Volver a la portada» lleva a la portada.
await pagina.goto(`${URL_BASE}privacidad/`, { waitUntil: "networkidle0" });
const privacidad = await pagina.evaluate(() => ({
  ga: document.body.textContent.includes("Google Analytics"),
  boton: Boolean(document.querySelector("[data-cookies]")),
  volver: document.querySelector(".volver")?.getAttribute("href"),
}));
comprobar(
  "privacidad: sin Google Analytics ni botón de cookies, y «Volver a la portada» lleva a la portada",
  !privacidad.ga && !privacidad.boton && privacidad.volver === "/",
  JSON.stringify(privacidad),
);

// 14. Teclado: el primer Tab enseña «Saltar al contenido», y al pulsarlo el foco pasa al contenido.
await pagina.goto(URL_BASE, { waitUntil: "networkidle0" });
await pagina.keyboard.press("Tab");
const saltarVisible = await pagina.evaluate(() => {
  const a = document.activeElement;
  return a?.classList.contains("saltar-contenido") && a.getBoundingClientRect().top >= 0;
});
await pagina.keyboard.press("Enter");
const trasSaltar = await pagina.evaluate(() => location.hash);
comprobar("el primer Tab enseña «Saltar al contenido» y lleva a #contenido", saltarVisible && trasSaltar === "#contenido", `${saltarVisible} ${trasSaltar}`);

// 15. Las cifras dicen lo mismo en todas partes: el contador de la portada, llms.txt y la página de Deep Prep.
const cifras = await pagina.evaluate(() => ({
  desglose: [...document.querySelectorAll(".contador__desglose div")].map((d) => [d.querySelector("dt").textContent, d.querySelector("dd").textContent]),
}));
const llms = await (await fetch(`${URL_BASE}llms.txt`)).text();
const n = cifras.desglose.find(([nombre]) => nombre === "Deep Prep")?.[1];
const paginaDeepPrep = await (await fetch(`${URL_BASE}proyectos/deep-prep/`)).text();
comprobar(
  "las pruebas de Deep Prep coinciden en el contador, llms.txt y su página",
  n && llms.includes(`pruebas: ${n}`) && llms.includes(`${n} pruebas automatizadas`) && paginaDeepPrep.includes(`${n} pruebas`),
  JSON.stringify({ n, desglose: cifras.desglose }),
);

// 16. Con movimiento reducido: la charla sale entera de golpe, el vídeo no arranca solo y las barras ya están llenas.
const quieta = await navegador.newPage();
await quieta.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await quieta.setViewport({ width: 1440, height: 900 });
await quieta.goto(URL_BASE, { waitUntil: "networkidle0" });
await quieta.$eval("[data-pieza-video] video", (v) => v.scrollIntoView({ block: "center" }));
await new Promise((r) => setTimeout(r, 1500));
const cajaQuieta = await (await quieta.$("#deep-prep .pieza__escenario")).boundingBox();
await quieta.mouse.move(cajaQuieta.x + cajaQuieta.width * 0.8, cajaQuieta.y + cajaQuieta.height * 0.25, { steps: 4 });
await new Promise((r) => setTimeout(r, 800));
const reducido = await quieta.evaluate(() => ({
  charla: !document.querySelector("[data-charla]").classList.contains("charla--animando"),
  video: document.querySelector("[data-pieza-video] video").paused,
  // Sin zoom ni inclinación al pasar el ratón.
  plano: getComputedStyle(document.querySelector("#deep-prep .pieza__plano")).transform,
}));
for (const width of [320, 360, 390, 820]) {
  await quieta.setViewport({ width, height: 844 });
  const movil = await quieta.evaluate(() => {
    const caja = (s) => document.querySelector(s).getBoundingClientRect();
    const nombre = caja(".caidas");
    const sello = caja(".portada__kanji");
    const comprobado = caja("#contador-t");
    const datos = [...document.querySelectorAll(".pieza")].every((p) => {
      const dato = p.querySelector(".pieza__dato");
      const r = dato.getBoundingClientRect();
      return r.width > 0 && r.left >= 0 && r.right <= innerWidth &&
        dato.querySelector("strong").textContent === p.querySelector(".pieza__cifras dd").textContent;
    });
    return {
      datos,
      rotulo: comprobado.height > 0 && comprobado.bottom <= caja(".contador__numero").top &&
        comprobado.left >= 0 && comprobado.right <= innerWidth &&
        getComputedStyle(document.querySelector("#contador-t")).opacity === "1",
      composicion: Math.abs(nombre.width - caja(".portada__texto").width) < 1 &&
        (innerWidth <= 672 ? sello.top > nombre.bottom : sello.left >= nombre.right && sello.top < nombre.bottom),
      comandos: Math.abs(caja(".barra__marca").top - caja(".comandos").top) < 5,
      salto: caja(".portada__salto").width > 0 && document.querySelector(".portada__salto").hash === "#proyectos",
    };
  });
  comprobar(`portada a ${width} px con acceso directo, comandos en la primera fila y cifras fijas`, movil.datos && movil.comandos && movil.salto, JSON.stringify(movil));
  comprobar(`el nombre llena su columna y el sello queda ${width <= 672 ? "debajo" : "al lado"} a ${width} px`, movil.composicion, JSON.stringify(movil));
  comprobar(`a ${width} px y con movimiento reducido «Comprobado» se lee encima del total`, movil.rotulo, JSON.stringify(movil));
  const cierre = await quieta.evaluate(() => {
    const dentro = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.left >= 0 && r.right <= document.documentElement.clientWidth;
    };
    const elementos = [...document.querySelectorAll(".otros__marca svg, .contacto__grande, .contacto__lista a")];
    const cv = document.createRange();
    cv.selectNodeContents(document.querySelector('.contacto__lista a[href$=".pdf"]'));
    return {
      visibles: elementos.every(dentro),
      fechas: [...document.querySelectorAll(".trayectoria__fecha")].every((el) => dentro(el) && el.scrollWidth <= el.clientWidth),
      cv: cv.getClientRects().length === 1,
    };
  });
  comprobar(`a ${width} px se leen las fechas y caben las ilustraciones y el contacto`, cierre.visibles && cierre.fechas && cierre.cv, JSON.stringify(cierre));
}
await quieta.setViewport({ width: 1440, height: 900 });
await quieta.goto(`${URL_BASE}proyectos/agenteval/`, { waitUntil: "networkidle0" });
reducido.barras = await quieta.$$eval("[data-evaluacion] .barras__pista i", (is) => is.every((i) => i.getBoundingClientRect().width > 0));
comprobar(
  "con movimiento reducido la charla sale entera, el vídeo no arranca, las barras ya están llenas y nada se inclina",
  reducido.charla && reducido.video && reducido.barras && reducido.plano === "none",
  JSON.stringify(reducido),
);
await quieta.close();

// 17. Tráfico interno: «?yo» marca el navegador y se quita de la URL, y Vercel no envía nada. «?yo=no» quita la
// marca. En un contexto aparte, para no tocar el almacenamiento del resto.
const contextoInterno = await navegador.createBrowserContext();
const interna = await contextoInterno.newPage();
interna.on("pageerror", (e) => errores.push(String(e)));
await interna.goto(`${URL_BASE}?yo#contacto`, { waitUntil: "networkidle0" });
const marcado = await interna.evaluate(() => ({
  url: location.search + location.hash,
  marca: localStorage.getItem("trafico-interno"),
  vercel: typeof window.webAnalyticsBeforeSend === "function" ? window.webAnalyticsBeforeSend({ type: "pageview" }) : "sin función",
}));
comprobar(
  "«?yo» marca el navegador, sale de la URL y Vercel descarta el envío",
  marcado.url === "#contacto" && marcado.marca === "1" && marcado.vercel === null,
  JSON.stringify(marcado),
);
await interna.goto(`${URL_BASE}?yo=no`, { waitUntil: "networkidle0" });
const desmarcado = await interna.evaluate(() => ({
  url: location.search,
  marca: localStorage.getItem("trafico-interno"),
  vercel: typeof window.webAnalyticsBeforeSend,
}));
comprobar(
  "«?yo=no» quita la marca: Vercel vuelve a contar",
  desmarcado.url === "" && desmarcado.marca === null && desmarcado.vercel === "undefined",
  JSON.stringify(desmarcado),
);
await contextoInterno.close();

// 18. «Suena ahora»: al acercarse, la tarjeta pide lo que suena y enseña título, artista y enlace a Spotify.
await pagina.goto(URL_BASE, { waitUntil: "networkidle0" });
await pagina.$eval("[data-sonando]", (e) => e.scrollIntoView({ block: "center" }));
await pagina
  .waitForFunction(() => document.querySelector("[data-sonando-titulo]")?.textContent === "Canción de prueba", { timeout: 5000 })
  .catch(() => {});
const tarjeta = await pagina.$eval("[data-sonando]", (e) => ({
  titulo: e.querySelector("[data-sonando-titulo]").textContent,
  enlace: e.querySelector("[data-sonando-titulo]").getAttribute("href"),
  artista: e.querySelector("[data-sonando-texto]").textContent.trim(),
  etiqueta: e.querySelector("[data-sonando-etiqueta]").textContent,
  sonando: e.classList.contains("fuera__vivo--sonando"),
  completo: e.querySelector("[data-sonando-titulo]").title,
  escuchar: !e.querySelector("[data-sonando-escuchar]").hidden && e.querySelector("[data-sonando-escuchar]").getAttribute("href"),
  // Pautas de Spotify: su logo completo junto a sus datos, como mínimo 70 px de ancho.
  logo: (() => {
    const l = e.querySelector(".fuera__logo");
    return l && l.alt === "Spotify" && l.complete && l.naturalWidth > 0 && l.getBoundingClientRect().width >= 70;
  })(),
}));
comprobar(
  "«Suena ahora» enseña lo que suena, con el título entero al pasar el ratón, «Escuchar en Spotify» y su logo",
  tarjeta.titulo === SONANDO_PRUEBA.titulo &&
    tarjeta.enlace === SONANDO_PRUEBA.url &&
    tarjeta.artista === SONANDO_PRUEBA.artista &&
    tarjeta.etiqueta === "Suena ahora en mi Spotify" &&
    tarjeta.sonando &&
    tarjeta.completo === `${SONANDO_PRUEBA.titulo} · ${SONANDO_PRUEBA.artista}` &&
    tarjeta.escuchar === SONANDO_PRUEBA.url &&
    tarjeta.logo,
  JSON.stringify(tarjeta),
);
// En directo: se salta la canción (sin que acabe la que sonaba) y luego se pausa, con la página abierta; la tarjeta
// lo enseña sola, sin recargar, en unos 3 s (aquí no hay CDN, así que pregunta cada 3,3 s).
peticionesSonando = 0;
await pagina.goto(`${URL_BASE}?directo=1`, { waitUntil: "networkidle0" });
await pagina.$eval("[data-sonando]", (e) => e.scrollIntoView({ block: "center" }));
await pagina
  .waitForFunction(() => document.querySelector("[data-sonando-titulo]")?.textContent === "Canción de prueba", { timeout: 5000 })
  .catch(() => {});
const antes = await pagina.$eval("[data-sonando-titulo]", (e) => e.textContent);
respuestaSonando = CAMBIADA;
let desde = Date.now();
await pagina
  .waitForFunction(() => document.querySelector("[data-sonando-titulo]")?.textContent === "Otra canción", { timeout: 8000 })
  .catch(() => {});
const tardaSalto = Date.now() - desde;
const despues = await pagina.$eval("[data-sonando]", (e) => ({
  titulo: e.querySelector("[data-sonando-titulo]").textContent,
  artista: e.querySelector("[data-sonando-texto]").textContent.trim(),
  enlace: e.querySelector("[data-sonando-escuchar]").getAttribute("href"),
  animada: e.classList.contains("fuera__vivo--cambia"),
}));
comprobar(
  "«Suena ahora» cambia sola de canción en unos 3 s al saltarla, sin recargar",
  antes === "Canción de prueba" &&
    despues.titulo === "Otra canción" &&
    despues.artista === "Otro grupo" &&
    despues.enlace === CAMBIADA.url &&
    despues.animada &&
    tardaSalto < 4500,
  JSON.stringify({ antes, despues, tardaSalto, peticionesSonando }),
);
respuestaSonando = { ...CAMBIADA, estado: "ultima" };
desde = Date.now();
await pagina
  .waitForFunction(() => document.querySelector("[data-sonando-etiqueta]")?.textContent === "Lo último que sonó en mi Spotify", { timeout: 8000 })
  .catch(() => {});
const tardaPausa = Date.now() - desde;
const pausada = await pagina.$eval("[data-sonando]", (e) => ({
  titulo: e.querySelector("[data-sonando-titulo]").textContent,
  etiqueta: e.querySelector("[data-sonando-etiqueta]").textContent,
  ecualizador: e.classList.contains("fuera__vivo--sonando"),
}));
respuestaSonando = SONANDO_PRUEBA;
comprobar(
  "«Suena ahora» pasa a «Lo último que sonó» en unos 3 s al pausar, con la misma canción y el ecualizador quieto",
  pausada.titulo === "Otra canción" && pausada.etiqueta === "Lo último que sonó en mi Spotify" && !pausada.ecualizador && tardaPausa < 4500,
  JSON.stringify({ pausada, tardaPausa }),
);

// 19. Anclas: las secciones de abajo no se dibujan hasta acercarse (content-visibility) y su altura es una
// estimación; aun así, llegar con #ancla desde otra página o pulsar un enlace a una sección cae en su sitio.
const arribaDe = (id) => pagina.$eval(id, (e) => Math.round(e.getBoundingClientRect().top));
await pagina.goto(`${URL_BASE}?ancla=1#fuera`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
const llegadaFuera = await arribaDe("#fuera");
await pagina.goto(`${URL_BASE}?ancla=2#sobre-mi`, { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
const llegadaSobre = await arribaDe("#sobre-mi");
comprobar("llegar con #ancla cae en la sección", Math.abs(llegadaFuera) <= 2 && Math.abs(llegadaSobre) <= 2, `fuera=${llegadaFuera} sobre-mi=${llegadaSobre}`);
await pagina.goto(`${URL_BASE}?ancla=3`, { waitUntil: "networkidle0" });
await pagina.$eval("a[href='#sobre-mi']", (a) => a.click());
await new Promise((r) => setTimeout(r, 2000));
const pulsadoSobre = await arribaDe("#sobre-mi");
comprobar("pulsar un enlace a una sección cae en ella", Math.abs(pulsadoSobre) <= 2, `sobre-mi=${pulsadoSobre}`);

// 20. Al pasar el ratón por una pieza, la pieza central se acerca y se inclina hacia el cursor; al salir, vuelve.
await pagina.goto(`${URL_BASE}?raton=1#deep-prep`, { waitUntil: "networkidle0" });
const escenarioDeep = await pagina.$("#deep-prep .pieza__escenario");
const cajaDeep = await escenarioDeep.boundingBox();
await pagina.mouse.move(cajaDeep.x + cajaDeep.width * 0.8, cajaDeep.y + cajaDeep.height * 0.25, { steps: 6 });
await new Promise((r) => setTimeout(r, 1200));
const encima = await pagina.$eval("#deep-prep .pieza__plano", (e) => ({
  transform: getComputedStyle(e).transform,
  y: parseFloat(e.style.getPropertyValue("--inclina-y")),
}));
await pagina.mouse.move(2, 2);
await new Promise((r) => setTimeout(r, 1000));
const fuera = await pagina.$eval("#deep-prep .pieza__plano", (e) => getComputedStyle(e).transform);
comprobar(
  "al pasar el ratón, la pieza se acerca y se inclina hacia el cursor; al salir, vuelve",
  encima.transform.startsWith("matrix3d") && encima.y > 0 && fuera === "none",
  JSON.stringify({ encima, fuera }),
);

// 21. El asistente enseña la agenda real de su panel detrás de la llamada.
await pagina.$eval("#asistente-reservas .pieza__escenario", (e) => e.scrollIntoView({ block: "center" }));
await pagina
  .waitForFunction(() => { const i = document.querySelector("#asistente-reservas .pieza__pantalla img"); return i?.complete && i.naturalWidth > 0; }, { timeout: 5000 })
  .catch(() => {});
const agenda = await pagina.$eval("#asistente-reservas .pieza__pantalla img", (i) => ({
  cargada: i.complete && i.naturalWidth > 0,
  alt: i.alt,
  ancho: Math.round(i.getBoundingClientRect().width),
}));
comprobar("el asistente enseña la agenda real de su panel, con su texto alternativo", agenda.cargada && agenda.alt.includes("agenda") && agenda.ancho > 200, JSON.stringify(agenda));

// 22. Física de la portada, con la CSP de verdad: caen tres piezas, se lanzan, agrietan y sueltan letras, «recomponer»
// lo deja como estaba, no tapan nada al bajar, vuelven a caer en el contacto y el bucle se para cuando todo está quieto.
{
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));
  const abrir = async (vista, media = []) => {
    const p = await navegador.newPage();
    p.on("pageerror", (e) => errores.push(`física: ${e}`));
    p.on("console", (m) => {
      if (m.type() === "error" && !m.text().startsWith("Failed to load resource")) errores.push(`física: ${m.text()}`);
    });
    // Cuenta los fotogramas pedidos, para saber si el bucle sigue en marcha.
    await p.evaluateOnNewDocument(() => {
      const pedir = window.requestAnimationFrame.bind(window);
      window.cuadros = 0;
      window.requestAnimationFrame = (f) => (window.cuadros++, pedir(f));
    });
    await p.setViewport(vista);
    await p.emulateMediaFeatures(media);
    await p.goto(`${URL_BASE}?fisica=1`, { waitUntil: "load" });
    await p.bringToFront();
    return p;
  };
  const piezas = (p) =>
    p.$$eval(".fisica__pieza", (es) =>
      es.map((e, i) => {
        const r = (e.querySelector(".fisica__asa") ?? e).getBoundingClientRect();
        return { i, letra: e.classList.contains("fisica__letra"), visible: getComputedStyle(e).visibility === "visible", x: r.x + r.width / 2, y: r.y + r.height / 2, lado: r.width };
      }),
    );
  const parada = async (p, tope = 25000) => {
    for (const fin = Date.now() + tope; Date.now() < fin; ) {
      const antes = await p.evaluate(() => window.cuadros);
      await espera(700);
      if ((await p.evaluate(() => window.cuadros)) === antes) return true;
    }
    return false;
  };
  // Un punto de la pieza que de verdad recibe el ratón.
  const puntoDe = (p, i) =>
    p.evaluate((i) => {
      const pieza = document.querySelectorAll(".fisica__pieza")[i];
      const caja = (pieza.querySelector(".fisica__asa") ?? pieza).getBoundingClientRect();
      for (let r = 0; r < caja.width / 2; r += 4)
        for (let a = 0; a < 6.3; a += 0.5) {
          const x = caja.x + caja.width / 2 + Math.cos(a) * r;
          const y = caja.y + caja.height / 2 + Math.sin(a) * r;
          if (document.elementFromPoint(x, y)?.closest(".fisica__pieza") === pieza) return { x, y };
        }
      return null;
    }, i);
  const lanzar = async (p, i, por) => {
    const d = await puntoDe(p, i);
    if (!d) return false;
    await p.mouse.move(d.x, d.y);
    await p.mouse.down();
    for (const [x, y, pasos] of por) await p.mouse.move(x, y, { steps: pasos });
    await p.mouse.up();
    return true;
  };
  const bajarA = (p, y) => p.evaluate((y) => window.scrollTo({ top: y ?? document.documentElement.scrollHeight, behavior: "instant" }), y);

  const p = await abrir({ width: 1440, height: 900 });
  const puesta = await p.waitForSelector(".fisica__pieza", { timeout: 10000 }).then(() => true, () => false);
  comprobar("la física se carga en la portada", puesta);
  if (puesta) {
    await espera(1500);
    const quietas = await parada(p);
    const caidas = await piezas(p);
    comprobar(
      "caen tres piezas, se quedan a la vista y el bucle se para, sin agrietar nada",
      quietas && caidas.length === 3 && caidas.every((s) => s.visible && s.x > 0 && s.x < 1440 && s.y > 0 && s.y < 900) && !(await p.$("svg.grieta")),
      JSON.stringify({ quietas, caidas }),
    );
    if (process.env.CAPTURAS) await p.screenshot({ path: `${process.env.CAPTURAS}/portada.png` });

    let grieta = false;
    let suelta = false;
    let veces = 0;
    for (; veces < 45 && !suelta; veces++) {
      const y = 300 + (veces % 4) * 65;
      await lanzar(p, veces % 3, [[1000, y, 14], [1010, y, 3], [700, y + 5, 3], [420, y + 10, 2]]);
      await espera(700);
      grieta ||= Boolean(await p.$("svg.grieta"));
      suelta = Boolean(await p.$(".fisica__letra"));
    }
    comprobar("un lanzamiento agrieta y a la tercera grieta la letra se suelta", grieta && suelta, `${veces} lanzamientos`);
    comprobar("aparece «recomponer»", !(await p.$eval(".fisica__recomponer", (b) => b.hidden)));
    await parada(p);
    if (process.env.CAPTURAS) await p.screenshot({ path: `${process.env.CAPTURAS}/letra-suelta.png` });
    const letra = (await piezas(p)).find((s) => s.letra);
    if (letra) {
      await lanzar(p, letra.i, [[1000, 250, 12]]);
      await espera(100);
      const ahora = (await piezas(p))[letra.i];
      comprobar("la letra suelta también se lanza", Math.hypot(ahora.x - letra.x, ahora.y - letra.y) > 80);
      await parada(p);
    }
    await p.click(".fisica__recomponer");
    await espera(1200);
    const nombre = await p.evaluate(() => ({
      letras: [...document.querySelectorAll(".caida")].map((l) => l.textContent.trim()).join(""),
      visibles: [...document.querySelectorAll(".caida")].every((l) => getComputedStyle(l).visibility === "visible"),
      roto: Boolean(document.querySelector("svg.grieta, .fisica__letra")),
      boton: document.querySelector(".fisica__recomponer").hidden,
    }));
    const tilde = await p.$$(".caida.rojo .tilde");
    comprobar("«recomponer» deja el nombre y la tilde como estaban", nombre.letras === "MARTÍNEZSAMUEL" && nombre.visibles && !nombre.roto && nombre.boton && tilde.length === 1, JSON.stringify(nombre));

    await bajarA(p, 1500);
    await espera(2500);
    comprobar("al bajar no queda ninguna pieza encima del contenido y el bucle se para", (await piezas(p)).every((s) => !s.visible) && (await parada(p, 6000)));
    await p.$eval("#contacto", (c) => c.scrollIntoView({ behavior: "instant" }));
    await espera(400);
    await bajarA(p);
    await espera(1800);
    const enContacto = await parada(p);
    comprobar("en el contacto vuelven a caer las tres y se paran", enContacto && (await piezas(p)).filter((s) => s.visible).length === 3);
    if (process.env.CAPTURAS) await p.screenshot({ path: `${process.env.CAPTURAS}/contacto.png` });
    const tapados = await p.$$eval("#contacto li a, #contacto .pie a", (as) =>
      as
        .filter((a) => {
          const r = document.createRange();
          r.selectNodeContents(a);
          return [...r.getClientRects()].some((q) => [0.1, 0.5, 0.9].some((f) => !a.contains(document.elementFromPoint(q.x + q.width * f, q.y + q.height / 2))));
        })
        .map((a) => a.textContent.trim()),
    );
    await p.$eval(".contacto__grande", (a) => a.addEventListener("click", (e) => (e.preventDefault(), (window.pulsado = true))));
    await p.click(".contacto__grande");
    comprobar("las piezas no tapan los enlaces del contacto", tapados.length === 0 && (await p.evaluate(() => window.pulsado === true)), tapados.join(", "));
    await bajarA(p, 0);
    await espera(2500);
    await p.setViewport({ width: 1000, height: 760 });
    await espera(900);
    const reparada = await parada(p);
    comprobar(
      "al volver arriba y cambiar el tamaño, caen otra vez y nada desborda",
      reparada && (await piezas(p)).every((s) => s.visible && s.x > 0 && s.x < 1000) && (await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)),
      JSON.stringify(await piezas(p)),
    );
  }
  await p.close();

  // Estrechar la ventana nada más arrancar la física, antes de la primera medición diferida.
  const estrecha = await abrir({ width: 1280, height: 800 });
  await estrecha.waitForSelector(".fisica__recomponer", { timeout: 10000 });
  await estrecha.setViewport({ width: 320, height: 800 });
  await espera(450);
  const cabe = await estrecha.$eval(".fisica__recomponer", (boton) => {
    boton.hidden = false;
    const r = boton.getBoundingClientRect();
    return r.left >= 0 && r.right <= innerWidth &&
      r.top >= document.querySelector(".barra").getBoundingClientRect().bottom &&
      r.bottom <= document.querySelector(".portada .rotulo").getBoundingClientRect().top;
  });
  comprobar("«recomponer» cabe entre la barra y el rótulo tras estrechar la ventana al inicio", cabe);
  await estrecha.close();

  const m = await abrir({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await m.waitForSelector(".fisica__pieza", { timeout: 10000 }).catch(() => {});
  await espera(1500);
  const quietaMovil = await parada(m);
  if (process.env.CAPTURAS) await m.screenshot({ path: `${process.env.CAPTURAS}/movil.png` });
  const enMovil = (await piezas(m)).filter((s) => s.visible);
  let punto = null;
  for (const s of enMovil) if (!punto && s.y > 120 && s.y < 780) punto = await puntoDe(m, s.i);
  if (punto) {
    const cdp = await m.createCDPSession();
    await cdp.send("Input.synthesizeScrollGesture", { x: Math.round(punto.x), y: Math.round(punto.y), yDistance: -300, speed: 1200 });
  }
  const bajado = await m.evaluate(() => scrollY);
  comprobar(
    "en el móvil caen las tres, el dedo hacia arriba sobre una pieza sigue bajando la página y nada desborda",
    quietaMovil && enMovil.length === 3 && (!punto || bajado > 150) && (await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth)),
    JSON.stringify({ quietaMovil, piezas: enMovil.length, punto, bajado }),
  );
  await m.close();

  const r = await abrir({ width: 1440, height: 900 }, [{ name: "prefers-reduced-motion", value: "reduce" }]);
  await espera(4000);
  const pedida = await r.evaluate(() => performance.getEntriesByType("resource").some((e) => /fisica/.test(e.name)));
  comprobar("con movimiento reducido la física ni se descarga", !pedida && !(await r.$(".fisica")));
  await r.close();
  await pagina.bringToFront();
}

comprobar("sin errores en la consola", errores.length === 0, errores.join(" | "));
const cookiesFinal = await navegador.cookies();
comprobar(
  "tras recorrer la web no queda ninguna cookie ni se ha pedido nada a Google",
  cookiesFinal.length === 0 && peticionesGoogle.length === 0,
  [...cookiesFinal.map((c) => c.name), ...peticionesGoogle].join(", "),
);
// Fuera quedan el script de Vercel (solo existe en Vercel) y la 404, que se pide a propósito.
const ajenas = fallidas.filter((f) => !f.includes("/_vercel/insights/") && !/no-existe|inventada/.test(f));
comprobar("sin recursos rotos (salvo el script de Vercel, que solo existe en Vercel)", ajenas.length === 0, ajenas.join(" | "));
console.log("404 de Vercel Analytics (esperados fuera de Vercel):", fallidas.filter((f) => f.includes("/_vercel/insights/")).length);

await navegador.close();
servidor.close();
rmSync(SALIDA, { recursive: true, force: true });

// 18 (b). La función api/sonando.js con Spotify simulado. Nunca devuelve otra cosa que lo que se enseña; ante un
// error (401, 403, 429) deja de llamar a Spotify y la tarjeta dice que no está disponible; con 429 guarda la
// respuesta lo que pida Retry-After (sin reintentar antes), como piden las pautas de Spotify para apps Personal.
{
  // Cada caso carga la función de cero (el token guardado de uno no vale para el siguiente).
  let carga = 0;
  const cargar = async () => (await import(`../api/sonando.js?caso=${++carga}`)).GET;
  const fetchReal = globalThis.fetch;
  const entorno = { ...process.env };
  const pista = (n) => ({ name: `Canción ${n}`, artists: [{ name: "Grupo" }], external_urls: { spotify: `https://open.spotify.com/track/${n}` } });
  const error = (estado, extra = {}, cabeceras = {}) => [estado, { error: { status: estado, message: "x", ...extra } }, cabeceras];
  // [nombre, respuestas simuladas, estado esperado, título, caché esperada, llamadas a la API web]
  const casos = [
    ["sonando", { ahora: [200, { is_playing: true, currently_playing_type: "track", progress_ms: 60_000, item: { ...pista("a"), duration_ms: 180_000 } }] }, "sonando", "Canción a", "s-maxage=3", 1],
    // En pausa, la canción pausada (no la de recently-played) y sin preguntar nada más a Spotify.
    ["en pausa", { ahora: [200, { is_playing: false, currently_playing_type: "track", item: pista("a") }], ultima: [200, { items: [{ track: pista("b") }] }] }, "ultima", "Canción a", "s-maxage=3", 1],
    ["pódcast", { ahora: [200, { is_playing: true, currently_playing_type: "episode", item: null }], ultima: [200, { items: [] }] }, "silencio", undefined, "s-maxage=3", 2],
    ["nada en ningún dispositivo", { ahora: [204, null], ultima: [200, { items: [{ track: pista("b") }] }] }, "ultima", "Canción b", "s-maxage=3", 2],
    ["nada", { ahora: [204, null], ultima: [200, { items: [] }] }, "silencio", undefined, "s-maxage=3", 2],
    ["token de refresco revocado", { token: [400, { error: "invalid_grant" }] }, "no-disponible", undefined, "s-maxage=300", 0],
    ["401", { ahora: error(401) }, "no-disponible", undefined, "s-maxage=300", 1],
    ["403 (sin Premium o fuera de la lista)", { ahora: error(403) }, "no-disponible", undefined, "s-maxage=300", 1],
    ["403 en recently-played", { ahora: [204, null], ultima: error(403) }, "no-disponible", undefined, "s-maxage=300", 2],
    ["429 por ritmo", { ahora: error(429, {}, { "Retry-After": "5" }) }, "no-disponible", undefined, "s-maxage=60", 1],
    ["429 por cuota (QUOTA_EXCEEDED)", { ahora: error(429, { reason: "QUOTA_EXCEEDED" }, { "Retry-After": "7200" }) }, "no-disponible", undefined, "s-maxage=7200", 1],
    ["Spotify caído", { caido: true }, "no-disponible", undefined, "s-maxage=120", 0],
  ];
  Object.assign(process.env, { SPOTIFY_CLIENT_ID: "id", SPOTIFY_CLIENT_SECRET: "secreto", SPOTIFY_REFRESH_TOKEN: "refresco" });
  const errorReal = console.error;
  for (const [nombre, c, estado, titulo, cache, llamadasEsperadas] of casos) {
    let llamadas = 0;
    globalThis.fetch = async (url) => {
      if (c.caido) throw new Error("sin red");
      const u = String(url);
      if (u.includes("/api/token")) {
        const [st, cuerpo] = c.token ?? [200, { access_token: "t" }];
        return new Response(JSON.stringify(cuerpo), { status: st });
      }
      llamadas++;
      const [st, cuerpo, cabeceras = {}] = u.includes("currently-playing") ? c.ahora : c.ultima;
      return new Response(cuerpo === null ? null : JSON.stringify(cuerpo), { status: st, headers: cabeceras });
    };
    console.error = () => {}; // Los avisos para los registros de Vercel no ensucian la salida de las pruebas.
    const r = await (await cargar())();
    console.error = errorReal;
    const d = await r.json();
    const control = r.headers.get("cache-control");
    const claves = Object.keys(d).every((k) => ["estado", "titulo", "artista", "url", "cambia"].includes(k));
    // Si suena, dice cuándo acaba la canción: ahora más lo que le queda (en el caso «sonando», 120 s).
    if (nombre === "sonando" && !(Math.abs(d.cambia - (Date.now() + 120_000)) < 2_000)) d.estado = `cambia mal: ${d.cambia}`;
    comprobar(
      `api/sonando: ${nombre}`,
      d.estado === estado && d.titulo === titulo && claves && control.includes(cache) && !control.includes("stale") && llamadas === llamadasEsperadas,
      `${JSON.stringify(d)} · ${control} · ${llamadas} llamadas`,
    );
  }
  // El token de acceso se reutiliza entre peticiones; si Spotify lo anula antes de tiempo (401), se pide otro y se
  // repite una vez, sin que la tarjeta diga «No disponible».
  {
    const GET = await cargar();
    let tokens = 0;
    let anulado = false;
    globalThis.fetch = async (url, opciones) => {
      if (String(url).includes("/api/token")) return new Response(JSON.stringify({ access_token: `t${++tokens}`, expires_in: 3600 }));
      if (anulado && opciones.headers.Authorization === "Bearer t1") return new Response(JSON.stringify({ error: { status: 401 } }), { status: 401 });
      return new Response(JSON.stringify({ is_playing: true, currently_playing_type: "track", progress_ms: 0, item: { ...pista("a"), duration_ms: 1000 } }));
    };
    const estados = [(await (await GET()).json()).estado, (await (await GET()).json()).estado];
    const reutilizado = tokens === 1;
    anulado = true;
    estados.push((await (await GET()).json()).estado);
    comprobar(
      "api/sonando: reutiliza el token de acceso y pide otro si Spotify lo anula",
      estados.every((e) => e === "sonando") && reutilizado && tokens === 2,
      JSON.stringify({ estados, tokens }),
    );
  }
  delete process.env.SPOTIFY_REFRESH_TOKEN;
  const sinConfigurar = await (await (await cargar())()).json();
  comprobar("api/sonando: sin configurar", sinConfigurar.estado === "sin-configurar", JSON.stringify(sinConfigurar));
  globalThis.fetch = fetchReal;
  process.env = entorno;
}

let fallos = 0;
for (const r of resultados) {
  if (!r.ok) fallos++;
  console.log(`${r.ok ? "OK   " : "FALLO"} ${r.nombre}${r.detalle && !r.ok ? ` — ${r.detalle}` : ""}`);
}
console.log(`
${resultados.length - fallos}/${resultados.length} correctas`);
process.exit(fallos ? 1 : 0);
