// Función de Vercel: lo que suena ahora en el Spotify de Samuel, para la tarjeta «Suena ahora» de la portada.
//
// Lee tres variables de entorno de Vercel (nunca van al navegador ni al repositorio):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET y SPOTIFY_REFRESH_TOKEN
// El token de refresco se saca una vez con `npm run spotify:token` (ver README, «Spotify en directo»).
// App de nivel Personal: solo usa dos endpoints de su especificación (currently-playing y recently-played).
//
// Devuelve JSON: { estado, titulo?, artista?, url?, cambia? }, con estado
//   "sonando" | "ultima"   una canción (título, artistas y enlace a Spotify; nada más). Si suena, `cambia` es cuándo
//                          acaba (milisegundos desde 1970), para que la tarjeta vuelva a preguntar justo entonces;
//   "silencio"             no suena nada y no hay nada reciente;
//   "no-disponible"        Spotify no responde o rechaza la petición (la tarjeta lo dice, no falla en silencio);
//   "sin-configurar"       faltan las variables.
// Vercel guarda la respuesta en su CDN: 15 s si suena algo, sin servir respuestas viejas (la tarjeta pregunta cada
// 20 s mientras se ve, así que la canción cambia casi en directo); 30 s si no suena nada. Así Spotify recibe como mucho
// una consulta cada 15 s, la vea quien la vea. Si Spotify pide esperar (429), la respuesta se guarda
// lo que diga Retry-After, así que nadie vuelve a llamar a Spotify antes de tiempo; si es cuota agotada
// (QUOTA_EXCEEDED), no se reintenta hasta entonces. Los errores se explican en los registros de Vercel, sin tokens.

const TOKEN = "https://accounts.spotify.com/api/token";
const AHORA = "https://api.spotify.com/v1/me/player/currently-playing";
const ULTIMA = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

// `viejo`: segundos que Vercel puede seguir sirviendo la respuesta anterior mientras pide la nueva (0, nunca).
const responder = (datos, segundos, viejo = 0) =>
  new Response(JSON.stringify(datos), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, s-maxage=${segundos}${viejo ? `, stale-while-revalidate=${viejo}` : ""}`,
    },
  });

// Solo lo que se enseña: título, artistas y enlace a la canción en Spotify.
const pista = (track) => ({
  titulo: track.name,
  artista: (track.artists ?? []).map((a) => a.name).join(", "),
  url: track.external_urls?.spotify ?? null,
});

// Un error de Spotify: se explica en los registros con su causa probable y la tarjeta dice que no está disponible.
const fallo = async (respuesta, donde) => {
  const cuerpo = await respuesta.json().catch(() => ({}));
  const motivo = cuerpo.error?.reason ?? (typeof cuerpo.error === "string" ? cuerpo.error : undefined);
  const espera = Number(respuesta.headers.get("retry-after")) || 0;
  const causas = {
    400: "token de refresco no válido o revocado: vuelve a ejecutar `npm run spotify:token` y actualiza Vercel",
    401: "token rechazado: vuelve a ejecutar `npm run spotify:token` y actualiza Vercel",
    403: "la cuenta dueña de la app no tiene Premium, la cuenta no está en «User Management» o falta un permiso",
    429:
      motivo === "QUOTA_EXCEEDED"
        ? "cuota de la cuenta de desarrollador agotada: no se reintenta hasta Retry-After"
        : "demasiadas peticiones seguidas",
  };
  console.error(
    `Spotify ${respuesta.status} en ${donde}${motivo ? ` (${motivo})` : ""}: ${causas[respuesta.status] ?? "error de Spotify"}${espera ? `; Retry-After ${espera} s` : ""}.`,
  );
  // Con 429, nadie vuelve a pedir nada a Spotify hasta que pase Retry-After (como mínimo 1 min, como mucho 1 día).
  const segundos = respuesta.status === 429 ? Math.min(Math.max(espera, 60), 86_400) : 300;
  return responder({ estado: "no-disponible" }, segundos);
};

export async function GET() {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secreto, SPOTIFY_REFRESH_TOKEN: refresco } = process.env;
  if (!id || !secreto || !refresco) return responder({ estado: "sin-configurar" }, 300, 300);

  try {
    const credenciales = Buffer.from(`${id}:${secreto}`).toString("base64");
    const token = await fetch(TOKEN, {
      method: "POST",
      headers: { Authorization: `Basic ${credenciales}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresco }),
    });
    if (!token.ok) return fallo(token, "el token");
    const { access_token: acceso } = await token.json();
    const cabeceras = { Authorization: `Bearer ${acceso}` };

    // Lo que suena ahora (204 si no hay nada). Un anuncio o un pódcast no cuentan como canción.
    const ahora = await fetch(AHORA, { headers: cabeceras });
    if (ahora.status !== 200 && ahora.status !== 204) return fallo(ahora, "currently-playing");
    if (ahora.status === 200) {
      const datos = await ahora.json();
      if (datos.is_playing && datos.currently_playing_type === "track" && datos.item) {
        const quedan = datos.item.duration_ms - datos.progress_ms;
        const cambia = Number.isFinite(quedan) && quedan > 0 ? Date.now() + quedan : undefined;
        return responder({ estado: "sonando", ...pista(datos.item), ...(cambia ? { cambia } : {}) }, 15);
      }
    }

    // Si no suena nada, la última canción que sonó.
    const ultima = await fetch(ULTIMA, { headers: cabeceras });
    if (!ultima.ok) return fallo(ultima, "recently-played");
    const track = (await ultima.json()).items?.[0]?.track;
    return track ? responder({ estado: "ultima", ...pista(track) }, 30, 30) : responder({ estado: "silencio" }, 30, 30);
  } catch (e) {
    console.error(`Spotify no responde: ${e.message}.`);
    return responder({ estado: "no-disponible" }, 120);
  }
}
