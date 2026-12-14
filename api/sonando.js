// Función de Vercel: lo que suena ahora en el Spotify de Samuel, para la tarjeta «Suena ahora» de la portada.
//
// Lee tres variables de entorno de Vercel (nunca van al navegador ni al repositorio):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET y SPOTIFY_REFRESH_TOKEN
// El token de refresco se saca una vez con `npm run spotify:token` (ver README, «Spotify en directo»).
// App de nivel Personal: solo usa dos endpoints de su especificación (currently-playing y recently-played).
//
// Devuelve JSON: { estado, titulo?, artista?, url?, cambia? }, con estado
//   "sonando" | "ultima"   una canción (título, artistas y enlace a Spotify; nada más). Si suena, `cambia` es cuándo
//                          acaba (milisegundos desde 1970), para que la tarjeta vuelva a preguntar justo entonces.
//                          En pausa, «ultima» es la canción pausada; si no hay nada en ningún dispositivo, la última
//                          de recently-played;
//   "silencio"             no suena nada y no hay nada reciente;
//   "no-disponible"        Spotify no responde o rechaza la petición (la tarjeta lo dice, no falla en silencio);
//   "sin-configurar"       faltan las variables.
// Vercel guarda la respuesta en su CDN FRESCO segundos y nunca sirve una vieja: la tarjeta vuelve a preguntar justo
// cuando caduca, así que un cambio de canción o una pausa se ven en unos 3 s, y Spotify recibe como mucho una consulta
// cada FRESCO segundos por región de Vercel, la vea quien la vea. El token de acceso dura una hora y se reutiliza
// mientras la instancia de la función siga viva, así que casi nunca hay que pedir uno nuevo. Si Spotify pide esperar
// (429), la respuesta se guarda lo que diga Retry-After, así que nadie vuelve a llamar a Spotify antes de tiempo; si
// es cuota agotada (QUOTA_EXCEEDED), no se reintenta hasta entonces. Los errores se explican en los registros de
// Vercel, sin tokens.

const TOKEN = "https://accounts.spotify.com/api/token";
const AHORA = "https://api.spotify.com/v1/me/player/currently-playing";
const ULTIMA = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

// Segundos que la CDN guarda lo que suena (o no). La tarjeta de la portada (src/pages/index.astro) usa el mismo valor.
const FRESCO = 3;

const responder = (datos, segundos) =>
  new Response(JSON.stringify(datos), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, s-maxage=${segundos}`,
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

// El token de acceso de la última vez, mientras viva esta instancia de la función (Spotify lo da para una hora).
let guardado = null;

const pedirToken = async (id, secreto, refresco) => {
  const credenciales = Buffer.from(`${id}:${secreto}`).toString("base64");
  const respuesta = await fetch(TOKEN, {
    method: "POST",
    headers: { Authorization: `Basic ${credenciales}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresco }),
  });
  if (!respuesta.ok) return { respuesta };
  const { access_token: acceso, expires_in: dura } = await respuesta.json();
  // Se da por caducado un minuto antes de tiempo, para no usarlo justo cuando deja de valer.
  guardado = { acceso, caduca: Date.now() + ((Number(dura) || 3600) - 60) * 1000 };
  return { acceso };
};

export async function GET() {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secreto, SPOTIFY_REFRESH_TOKEN: refresco } = process.env;
  if (!id || !secreto || !refresco) return responder({ estado: "sin-configurar" }, 300);

  try {
    let acceso = guardado && guardado.caduca > Date.now() ? guardado.acceso : null;
    const reutilizado = Boolean(acceso);
    if (!acceso) {
      const token = await pedirToken(id, secreto, refresco);
      if (token.respuesta) return fallo(token.respuesta, "el token");
      acceso = token.acceso;
    }

    // Lo que suena ahora (204 si no hay nada en ningún dispositivo). Un anuncio o un pódcast no cuentan como canción.
    let ahora = await fetch(AHORA, { headers: { Authorization: `Bearer ${acceso}` } });
    // Si Spotify rechaza el token guardado (lo ha anulado antes de tiempo), se pide otro y se repite una vez.
    if (ahora.status === 401 && reutilizado) {
      guardado = null;
      const token = await pedirToken(id, secreto, refresco);
      if (token.respuesta) return fallo(token.respuesta, "el token");
      acceso = token.acceso;
      ahora = await fetch(AHORA, { headers: { Authorization: `Bearer ${acceso}` } });
    }
    if (ahora.status === 401) guardado = null;
    if (ahora.status !== 200 && ahora.status !== 204) return fallo(ahora, "currently-playing");
    if (ahora.status === 200) {
      const datos = await ahora.json();
      if (datos.currently_playing_type === "track" && datos.item) {
        // En pausa: la canción pausada es lo último que sonó, sin preguntar nada más a Spotify.
        if (!datos.is_playing) return responder({ estado: "ultima", ...pista(datos.item) }, FRESCO);
        const quedan = datos.item.duration_ms - datos.progress_ms;
        const cambia = Number.isFinite(quedan) && quedan > 0 ? Date.now() + quedan : undefined;
        return responder({ estado: "sonando", ...pista(datos.item), ...(cambia ? { cambia } : {}) }, FRESCO);
      }
    }

    // Si no hay ninguna canción en ningún dispositivo, la última que sonó.
    const ultima = await fetch(ULTIMA, { headers: { Authorization: `Bearer ${acceso}` } });
    if (!ultima.ok) return fallo(ultima, "recently-played");
    const track = (await ultima.json()).items?.[0]?.track;
    return responder(track ? { estado: "ultima", ...pista(track) } : { estado: "silencio" }, FRESCO);
  } catch (e) {
    console.error(`Spotify no responde: ${e.message}.`);
    return responder({ estado: "no-disponible" }, 120);
  }
}
