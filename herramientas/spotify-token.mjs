// Saca el token de refresco de Spotify para la tarjeta «Suena ahora» (api/sonando.js). Se ejecuta una sola vez,
// en tu ordenador:
//
//   1. Copia .env.example como .env (está en .gitignore) y rellena SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET con
//      los de tu app del panel de desarrolladores de Spotify. Nunca en la consola: PowerShell guarda en su
//      historial todo lo que escribes.
//   2. npm run spotify:token
//
// Abre Spotify para que autorices la app (solo lectura de lo que suena y de lo último que sonó), guarda el token de
// refresco en .env sin enseñarlo en pantalla y comprueba que la API responde. Después se importa .env en Vercel.

import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { exec } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const ARCHIVO = new URL("../.env", import.meta.url);
const PUERTO = 8888;
const VUELTA = `http://127.0.0.1:${PUERTO}/callback`;
const PERMISOS = "user-read-currently-playing user-read-recently-played";

const parar = (texto) => {
  console.error(`\n${texto}\n`);
  process.exit(1);
};

if (!existsSync(ARCHIVO)) parar("No hay archivo .env: copia .env.example como .env y rellena el ID y el secreto de tu app.");
process.loadEnvFile(ARCHIVO);
const id = process.env.SPOTIFY_CLIENT_ID?.trim();
const secreto = process.env.SPOTIFY_CLIENT_SECRET?.trim();
if (!id || !secreto) parar("Rellena SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET en el archivo .env (están en tu app del panel de Spotify).");

const estado = randomBytes(16).toString("hex");
const autorizar =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({ client_id: id, response_type: "code", redirect_uri: VUELTA, scope: PERMISOS, state: estado });

// Explica un error de la API web de Spotify con su causa probable (ver las pautas de Spotify para agentes).
const explicar = async (respuesta) => {
  const cuerpo = await respuesta.json().catch(() => ({}));
  const motivo = cuerpo.error?.reason;
  switch (respuesta.status) {
    case 401:
      return "Spotify no acepta el token (401). Vuelve a ejecutar `npm run spotify:token`.";
    case 403:
      return (
        "Spotify deniega el acceso (403). Causas probables: la cuenta dueña de la app no tiene Premium, tu cuenta no " +
        "está en «User Management» de la app, o falta un permiso al autorizar."
      );
    case 429:
      return motivo === "QUOTA_EXCEEDED"
        ? `Se ha agotado la cuota de la cuenta de desarrollador (429, QUOTA_EXCEEDED). Espera ${respuesta.headers.get("retry-after") ?? "un rato"} s antes de probar de nuevo.`
        : `Demasiadas peticiones seguidas (429). Espera ${respuesta.headers.get("retry-after") ?? "unos"} s y vuelve a probar.`;
    default:
      return `Spotify responde ${respuesta.status}: ${cuerpo.error?.message ?? "sin detalle"}.`;
  }
};

// Guarda el token de refresco en .env, en su línea, sin tocar lo demás.
const guardarRefresco = (token) => {
  const texto = readFileSync(ARCHIVO, "utf8");
  const linea = `SPOTIFY_REFRESH_TOKEN=${token}`;
  writeFileSync(
    ARCHIVO,
    /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(texto)
      ? texto.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, linea)
      : `${texto.replace(/\s*$/, "")}\n${linea}\n`,
  );
};

const servidor = createServer(async (peticion, respuesta) => {
  const url = new URL(peticion.url, VUELTA);
  if (url.pathname !== "/callback") return respuesta.writeHead(404).end();
  const cerrar = (texto, error = false) => {
    respuesta.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }).end(texto);
    servidor.close();
    clearTimeout(limite);
    console[error ? "error" : "log"](`\n${texto}\n`);
    process.exitCode = error ? 1 : 0;
  };
  if (url.searchParams.get("state") !== estado) return cerrar("La respuesta no es de esta petición. Vuelve a empezar.", true);
  if (url.searchParams.get("error") === "access_denied") return cerrar("Has cancelado la autorización en Spotify.", true);
  if (url.searchParams.get("error")) return cerrar(`Spotify dice: ${url.searchParams.get("error")}.`, true);

  try {
    const credenciales = Buffer.from(`${id}:${secreto}`).toString("base64");
    const token = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { Authorization: `Basic ${credenciales}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "authorization_code", code: url.searchParams.get("code") ?? "", redirect_uri: VUELTA }),
    });
    const datos = await token.json().catch(() => ({}));
    if (!token.ok || !datos.refresh_token) {
      const causa =
        datos.error === "invalid_client"
          ? "el ID o el secreto de .env no son los de tu app"
          : datos.error === "invalid_grant"
            ? `el código caducó o la URI de redirección de la app no es exactamente ${VUELTA}`
            : `${datos.error ?? token.status}${datos.error_description ? ` (${datos.error_description})` : ""}`;
      return cerrar(`No se pudo sacar el token: ${causa}.`, true);
    }
    guardarRefresco(datos.refresh_token);

    // Comprobación: lo mismo que pedirá api/sonando.js.
    const prueba = await fetch("https://api.spotify.com/v1/me/player/currently-playing", {
      headers: { Authorization: `Bearer ${datos.access_token}` },
    });
    if (prueba.status !== 200 && prueba.status !== 204) {
      return cerrar(`Token guardado en .env, pero la comprobación falla. ${await explicar(prueba)}`, true);
    }
    cerrar(
      "Listo: el token de refresco está en .env y Spotify responde.\n" +
        "Ahora, en Vercel → Settings → Environment Variables → Import .env, sube el archivo .env\n" +
        "(Production y Preview) y vuelve a desplegar.",
    );
  } catch (e) {
    cerrar(`No se pudo hablar con Spotify: ${e.message}.`, true);
  }
});

// Si la URI de redirección no está registrada, Spotify enseña el error en el navegador y nunca vuelve aquí.
const limite = setTimeout(() => {
  servidor.close();
  parar(`Spotify no ha vuelto en 5 minutos. Si en el navegador ponía «Invalid redirect URI», añade exactamente ${VUELTA} en Redirect URIs de tu app.`);
}, 5 * 60_000);

servidor.on("error", (e) =>
  parar(e.code === "EADDRINUSE" ? `El puerto ${PUERTO} está ocupado: cierra lo que lo use y vuelve a probar.` : e.message),
);
servidor.listen(PUERTO, "127.0.0.1", () => {
  console.log("Abriendo Spotify para autorizar la app…\nSi no se abre solo, pega esto en el navegador:\n");
  console.log(autorizar + "\n");
  console.log(`La app debe tener exactamente esta URI de redirección: ${VUELTA}\n`);
  const abrir =
    process.platform === "win32"
      ? `start "" "${autorizar}"`
      : process.platform === "darwin"
        ? `open "${autorizar}"`
        : `xdg-open "${autorizar}"`;
  exec(abrir);
});
