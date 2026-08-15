# Biblioteca de guías

Guías libres sobre construir software con IA, escritas a partir de lo que
se me rompió construyendo. En castellano, enteras, sin registro y sin lista de
correo detrás.

**→ [guias-ia.vercel.app](https://guias-ia.vercel.app)**

| | Guía | Lectura |
|---|---|---|
| 01 | [Toca tu proyecto sin romper nada](https://guias-ia.vercel.app/guias/git-basico-sin-romper-tu-proyecto/) — Git explicado como los puntos de guardado de un videojuego | 9 min |
| 02 | [Construye con IA sin romper nada](https://guias-ia.vercel.app/guias/construir-con-ia-sin-romper-nada/) — la versión larga: flujo completo, deshacer, publicar y prompts | 12 min |
| 03 | [15 errores creando apps con IA](https://guias-ia.vercel.app/guias/errores-al-crear-apps-con-ia/) | 9 min |
| 04 | [Claude Code desde cero](https://guias-ia.vercel.app/guias/claude-code-desde-cero/) | 21 min |
| 05 | [Cómo revisar el código que escribió la IA](https://guias-ia.vercel.app/guias/revisar-codigo-que-escribio-la-ia/) | 11 min |
| 06 | [Los 7 agujeros de seguridad de tu proyecto](https://guias-ia.vercel.app/guias/seguridad-en-apps-hechas-con-ia/) | 12 min |
| 07 | [Los 6 errores que rompen tu primer deploy](https://guias-ia.vercel.app/guias/errores-deploy-nextjs-vercel/) | 6 min |
| 08 | [Se te ha filtrado una clave: qué hacer](https://guias-ia.vercel.app/guias/clave-filtrada-que-hacer/) | 11 min |
| 09 | [Hermes Agent: anatomía de un agente que trabaja solo](https://guias-ia.vercel.app/guias/hermes-agent-agente-autoalojado/) | 15 min |
| 10 | [Tu primera automatización que no se rompe](https://guias-ia.vercel.app/guias/tu-primera-automatizacion/) | 10 min |

Los minutos salen de contar las palabras del cuerpo de cada guía a 200 por
minuto. Si un dato no se puede comprobar, no se publica.

## Cómo está hecho

HTML, CSS y algo de JavaScript. Sin framework, sin compilación, sin dependencias:
cada guía es un archivo que se abre en el navegador tal cual. Se despliega en
Vercel, que sirve los archivos y resuelve las rutas bonitas con `vercel.json`.

- `_assets/piel-v4.css` — la capa que unifica la estética de las nueve.
  Se carga la última y redefine los tokens de color sin tocar el HTML.
- `_assets/library.css` + `themes.css` — la base de las guías que la usan.
- `_assets/*.excalidraw` — las fuentes editables de los diagramas.

Los contrastes de color están calculados contra WCAG 2.2 AA, no estimados.
Nada del contenido depende de que el JavaScript funcione: si no se ejecuta, la
página se lee igual.

## Licencia

El código está aquí para que se pueda mirar y aprender de él. Los textos son
míos; si algo te sirve, cógelo y cita de dónde salió.

---

Noel Aliaga · Alicante
