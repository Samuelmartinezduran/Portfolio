import type { APIRoute } from "astro";
import { paginas } from "../data/paginas";
import {
  actualizada,
  certificacion,
  cursos,
  experiencia,
  formacion,
  habilidades,
  otrosProyectos,
  persona,
  proyectos,
  sobreMi,
} from "../data/perfil";

// Resumen para asistentes de IA (formato de llmstxt.org), generado con los mismos datos que la página para
// que nunca diga otra cosa. Las cifras llevan su procedencia para que se puedan citar con contexto.
export const GET: APIRoute = ({ site }) => {
  const url = (ruta: string) => new URL(ruta, site).href;
  const lineas = [
    `# ${persona.nombre}`,
    "",
    `> ${persona.puesto} en ${persona.ciudad} (${persona.region}, ${persona.pais}). Python y TypeScript.`,
    "",
    sobreMi,
    "",
    "## Proyectos",
    "",
    ...proyectos.map((p) => {
      const enlace = paginas[p.id] ? url(`/proyectos/${p.id}/`) : (p.enlaces[0]?.url ?? url(`/#${p.id}`));
      const codigo = paginas[p.id] && p.enlaces[0] ? ` Código: ${p.enlaces[0].url}.` : "";
      const cifras = p.datos.map((d) => `${d.texto}: ${d.valor}`).join("; ");
      const version = p.repo?.version ? ` Última versión: ${p.repo.version}.` : "";
      // La licencia, si no está ya entre las cifras (agenteval la lleva).
      const licencia = p.repo && !p.datos.some((d) => d.texto === "licencia") ? ` Licencia ${p.repo.licencia}.` : "";
      return `- [${p.nombre}](${enlace}): ${p.etiqueta}. ${p.resumen} ${p.detalle.join(" ")} Tecnologías: ${p.stack.join(", ")}. Cifras: ${cifras}.${version}${licencia}${codigo}`;
    }),
    "",
    "## Otros proyectos",
    "",
    ...otrosProyectos.map(
      (o) =>
        `- [${o.nombre}](${o.web?.url ?? o.enlace?.url ?? url(`/#${o.id}`)}): ${o.texto} Tecnologías: ${o.stack.split(" · ").join(", ")}. ${o.pruebas} pruebas automatizadas. ${o.enlace ? `Código: ${o.enlace.url}.` : "Repositorio privado."}`,
    ),
    "",
    "## Experiencia",
    "",
    ...experiencia.map((e) => `- ${e.puesto} en ${e.empresa} (${e.fechas}). ${e.puntos.join(" ")}`),
    "",
    "## Formación",
    "",
    ...formacion.map((f) => `- ${f.titulo}, ${f.centro} (${f.fechas}).`),
    `- ${certificacion.titulo}, ${certificacion.entidad} (${certificacion.fecha}).`,
    `- Cursos de ${cursos.entidad} (${cursos.fecha}): ${cursos.lista}`,
    "",
    "## Habilidades",
    "",
    ...habilidades.map((h) => `- ${h.grupo}: ${h.lista}.`),
    "",
    "## Contacto",
    "",
    `- Web: ${url("/")}`,
    `- Correo: ${persona.correo}`,
    `- GitHub: ${persona.github}`,
    `- LinkedIn: ${persona.linkedin}`,
    `- CV en PDF: ${url(persona.cv)}`,
    "",
    "## Notas",
    "",
    `- Actualizado el ${actualizada}.`,
    `- Las cifras de pruebas salen de ejecuciones reales: Deep Prep en su versión ${proyectos.find((p) => p.id === "deep-prep")?.repo?.version} publicada; Cryptonite, de las de su motor de combate; el asistente, de su suite de base de datos; agenteval, de su suite de ejemplo; Desk y Lowmark, de todas sus suites.`,
    "",
  ];
  return new Response(lineas.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
