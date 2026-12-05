// Nodos de datos estructurados de un proyecto, los mismos en la portada y en su página (mismo @id; la url
// apunta a la página del proyecto si la tiene). Ver el ADR «Páginas de proyecto».
import type { Proyecto } from "../data/perfil";

const licencias: Record<string, string> = { MIT: "https://opensource.org/licenses/MIT" };

/** SoftwareSourceCode del repositorio público y VideoObject de su grabación, si los tiene. */
export function nodosProyecto(p: Proyecto, sitio: URL, url: string): Record<string, unknown>[] {
  const abs = (ruta: string) => new URL(ruta, sitio).href;
  const idPersona = abs("/#samuel");
  return [
    ...(p.repo
      ? [
          {
            "@type": "SoftwareSourceCode",
            "@id": abs(`/#${p.id}`),
            name: p.nombre,
            description: p.resumen,
            url,
            codeRepository: p.repo.url,
            programmingLanguage: p.repo.lenguaje,
            license: licencias[p.repo.licencia] ?? p.repo.licencia,
            ...(p.repo.version ? { version: p.repo.version } : {}),
            author: { "@id": idPersona },
            ...(p.video ? { video: { "@id": abs(`/#${p.id}-video`) } } : {}),
          },
        ]
      : []),
    ...(p.video
      ? [
          {
            "@type": "VideoObject",
            "@id": abs(`/#${p.id}-video`),
            name: `${p.nombre} en funcionamiento`,
            description: p.video.alt,
            thumbnailUrl: abs(p.video.poster),
            contentUrl: abs(p.video.src),
            uploadDate: p.video.fecha,
            duration: p.video.duracion,
            width: p.video.ancho,
            height: p.video.alto,
            creator: { "@id": idPersona },
          },
        ]
      : []),
  ];
}
