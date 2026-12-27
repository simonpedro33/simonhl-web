# Instrucciones para agentes en `simonhl-web` (`simonhl.com`)

Antes de modificar páginas, componentes o copy en este repositorio, aplica siempre estas reglas:

1. **Directrices de UX (`README.md` · Leyes de UX `lawsofux.com/es/`):**
   - Proteger la simplicidad y minimizar la carga cognitiva (1 tarjeta vertical por idea en portada, máx. 4 entradas en `Header`, 1 acción primaria clara, cero formularios duplicados en el mismo pantallazo, cero barritas decorativas falsas).
   - **Ley de Fitts:** controles táctiles e ítems de menú móvil ≥ `44 × 44 px`; texto de cuerpo `15–16 px`; menú móvil con cierre al pulsar fuera y con `Escape`.
   - **Anclas y continuidad:** toda sección enlazada por `#hash` debe incluir `scroll-mt-24` (o `scroll-mt-28`), mantener activo `/#seguir` y los enlaces directos a generales (`/laboratorio/#klaus`, `/laboratorio/#kotori`, etc.).
   - **Registro «puertas afuera»:** traducir jerga interna del laboratorio a lenguaje comprensible para una primera visita (explicar ADRs, estado real de los 12 generales y anteponer un resumen llano en `/laboratorio/metricas/`).
2. **Estabilidad de rutas y SEO/GEO:**
   - No renombrar URLs existentes (`/laboratorio/`, `/laboratorio/metricas/`, `/artefactos/`, `/blog/`, `/speaking/`, `/slides/`, `/about/`) sin redirecciones explícitas.
   - Mantener `/about/` vivo en `Footer`, `sitemap` y enlaces secundarios aunque no esté en el `Header`.
3. **Frontera de privacidad en `src/data/lab_metrics.json`:**
   - Nunca editar manualmente con datos internos; regenerar siempre desde `Codex-SPU` mediante `node lab.mjs analytics export-web --rebuild`.
   - Cero datos fisiológicos/personales, cero Morning Pages, cero prospectos comerciales de `C4` — *Offer Shadow Validation*, cero logs internos y cero rutas locales en JSON o HTML compilado.
4. **Política de Imágenes y Media CDN (Cloudflare R2 · `assets.simonhl.com`):**
   - **Prohibido añadir binarios pesados nuevos** (PNGs/JPGs de posts, héroes, diagramas Blueprint o fotos de galería) dentro de `public/` o `src/assets/` en GitHub. Solo se conservan en el repo los micro-activos esenciales del sitio (`favicon.png`, `apple-touch-icon.png`, `brand-wolf.png` y placeholders mínimos si aplican).
   - **Fuente única de media:** Toda imagen nueva se guarda en su banco maestro local (solo lectura) y se publica vía `kotori` (`node ./scripts/r2-media-sync.mjs --source "<ruta>" --prefix "<prefijo>"`) con compresión adaptativa `sharp` (`PNG → WebP q=90`, `JPG → WebP q=84`, `effort: 6`, guardia anti-engorde) hacia el bucket R2 `simonhl-assets`.
   - **Consumo en Astro/MDX:** Referenciar siempre las URLs públicas inmutables de `https://assets.simonhl.com/...` listadas en `C:\02 - RESPOSITORIOS\kotori\config\assets_manifest.json` (cero credenciales en el repo ni en el build).
5. **Verificación obligatoria antes de cerrar:**
   - `npm run build` (Astro + Pagefind en verde; en sandbox usar `ASTRO_TELEMETRY_DISABLED=1`).
   - Revisar `Search.astro` (degradación limpia en `dev` cuando `dist/pagefind` no se sirve; funcional en producción).
   - No hacer `git push` sin confirmación explícita del usuario.
