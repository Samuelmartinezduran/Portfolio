// Función de Vercel: lo que suena ahora en el Spotify de Samuel, para la tarjeta «Suena ahora» de la portada.
//
// Lee tres variables de entorno de Vercel (nunca van al navegador ni al repositorio):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET y SPOTIFY_REFRESH_TOKEN
// El token de refresco se saca una vez con `npm run spotify:token` (ver README, «Spotify en directo»).
//
// Devuelve JSON: { estado: "sonando" | "ultima" | "silencio" | "sin-configurar", titulo, artista, url }.
// Vercel la guarda 30 s en su CDN, así que Spotify recibe como mucho una consulta cada 30 s, venga quien venga.

const TOKEN = "https://accounts.spotify.com/api/token";
const AHORA = "https://api.spotify.com/v1/me/player/currently-playing";
const ULTIMA = "https://api.spotify.com/v1/me/player/recently-played?limit=1";

const responder = (datos, segundos = 30) =>
  new Response(JSON.stringify(datos), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": `public, s-maxage=${segundos}, stale-while-revalidate=${segundos * 4}`,
    },
  });

// Solo lo que se enseña: título, artistas y enlace a la canción en Spotify.
const pista = (track) => ({
  titulo: track.name,
  artista: (track.artists ?? []).map((a) => a.name).join(", "),
  url: track.external_urls?.spotify ?? null,
});

export async function GET() {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secreto, SPOTIFY_REFRESH_TOKEN: refresco } = process.env;
  if (!id || !secreto || !refresco) return responder({ estado: "sin-configurar" }, 300);

  try {
    const credenciales = Buffer.from(`${id}:${secreto}`).toString("base64");
    const token = await fetch(TOKEN, {
      method: "POST",
      headers: { Authorization: `Basic ${credenciales}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresco }),
    });
    if (!token.ok) return responder({ estado: "silencio" }, 60);
    const { access_token: acceso } = await token.json();
    const cabeceras = { Authorization: `Bearer ${acceso}` };

    // Lo que suena ahora (204 si no hay nada). Un anuncio o un pódcast no cuentan como canción.
    const ahora = await fetch(AHORA, { headers: cabeceras });
    if (ahora.status === 200) {
      const datos = await ahora.json();
      if (datos.is_playing && datos.currently_playing_type === "track" && datos.item) {
        return responder({ estado: "sonando", ...pista(datos.item) });
      }
    }

    // Si no suena nada, la última canción que sonó.
    const ultima = await fetch(ULTIMA, { headers: cabeceras });
    if (ultima.ok) {
      const datos = await ultima.json();
      const track = datos.items?.[0]?.track;
      if (track) return responder({ estado: "ultima", ...pista(track) }, 60);
    }
    return responder({ estado: "silencio" }, 60);
  } catch {
    return responder({ estado: "silencio" }, 60);
  }
}
