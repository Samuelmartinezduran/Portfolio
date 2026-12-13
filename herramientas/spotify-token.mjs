// Saca el token de refresco de Spotify para la tarjeta «Suena ahora» (api/sonando.js). Se ejecuta una sola vez,
// en tu ordenador, con los datos de tu app de Spotify (panel de desarrolladores):
//
//   $env:SPOTIFY_CLIENT_ID = "…"; $env:SPOTIFY_CLIENT_SECRET = "…"; npm run spotify:token
//
// Abre el navegador para que autorices la app (solo lectura de lo que suena y de lo último que sonó), recibe la
// respuesta en http://127.0.0.1:8888/callback y escribe el token en la consola. El token no se guarda en ningún
// archivo: se copia a mano en Vercel, como SPOTIFY_REFRESH_TOKEN, junto al ID y el secreto.

import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { exec } from "node:child_process";

const id = process.env.SPOTIFY_CLIENT_ID;
const secreto = process.env.SPOTIFY_CLIENT_SECRET;
if (!id || !secreto) {
  console.error("Faltan SPOTIFY_CLIENT_ID y SPOTIFY_CLIENT_SECRET (ver el comentario de arriba).");
  process.exit(1);
}

const PUERTO = 8888;
const VUELTA = `http://127.0.0.1:${PUERTO}/callback`;
const permisos = "user-read-currently-playing user-read-recently-played";
const estado = randomBytes(16).toString("hex");
const autorizar =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({ client_id: id, response_type: "code", redirect_uri: VUELTA, scope: permisos, state: estado });

const servidor = createServer(async (peticion, respuesta) => {
  const url = new URL(peticion.url, VUELTA);
  if (url.pathname !== "/callback") return respuesta.writeHead(404).end();
  const cerrar = (texto, codigo = 0) => {
    respuesta.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" }).end(texto);
    servidor.close();
    process.exitCode = codigo;
  };
  if (url.searchParams.get("state") !== estado) return cerrar("La respuesta no es de esta petición. Vuelve a empezar.", 1);
  if (url.searchParams.get("error")) return cerrar(`Spotify dice: ${url.searchParams.get("error")}`, 1);

  const credenciales = Buffer.from(`${id}:${secreto}`).toString("base64");
  const token = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { Authorization: `Basic ${credenciales}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code: url.searchParams.get("code") ?? "", redirect_uri: VUELTA }),
  });
  const datos = await token.json();
  if (!token.ok || !datos.refresh_token) return cerrar(`No se pudo sacar el token: ${JSON.stringify(datos)}`, 1);

  console.log("\nToken de refresco (cópialo en Vercel como SPOTIFY_REFRESH_TOKEN):\n");
  console.log(datos.refresh_token);
  console.log("");
  cerrar("Listo. Ya puedes cerrar esta pestaña y volver a la consola.");
});

servidor.listen(PUERTO, "127.0.0.1", () => {
  console.log("Abriendo Spotify para autorizar la app…\nSi no se abre solo, pega esto en el navegador:\n");
  console.log(autorizar + "\n");
  const abrir = process.platform === "win32" ? `start "" "${autorizar}"` : process.platform === "darwin" ? `open "${autorizar}"` : `xdg-open "${autorizar}"`;
  exec(abrir);
});
