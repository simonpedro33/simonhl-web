# simonhl-web (`simonhl.com`)

Sitio estático del **SimonHL Venture Lab** construido con **Astro 6**, **Tailwind CSS v4** y **Pagefind** (búsqueda estática sin backend).

## Identidad visual (Venture Lab)

- **Canvas:** `#F8FAFC` (`bg-lab-canvas`)
- **Tarjetas / papel:** `#FFFFFF` (`lab-card`)
- **Tinta principal:** `#0F1D40` (`text-lab-ink`) · texto secundario `#475569` (`text-lab-muted`)
- **Acento primario:** `#1D70D8` (`text-lab-cobalt`, soft `#EAF3FF`)
- **Acento secundario:** `#EA580C` (`bg-lab-coral`, texto accesible WCAG AA `#C2410C` `text-lab-coral-text`, soft `#FFF3EB`)
- **Tipografía:** `Atkinson` (cuerpo) + `JetBrains Mono` (metadatos, etiquetas y `tabular-nums`)
- **Gráficas:** SVG vectoriales ligeros generados en build time (cero librerías pesadas de charts en cliente).

*(El sistema Blueprint oscuro `#0A1E3F` / `#D4A017` en `style_guide.md` se conserva únicamente para landings aisladas `ShadowLanding.astro` y el bloque de contraste Navy de la portada.)*

---

## Directrices de UX (Leyes de UX — `lawsofux.com/es/`)

Toda revisión, nueva sección o cambio de copy en `simonhl-web` debe verificarse contra estos principios para evitar sobrecarga cognitiva y proteger la claridad:

1. **Carga Cognitiva (extrínseca → mínima):**
   - Cero formularios duplicados visibles en el mismo pantallazo (el newsletter vive en el `Header` en escritorio y en `/#seguir` al final de la portada para móvil/anclas).
   - Cero elementos decorativos que parezcan datos reales (sin sparklines o barritas falsas).
   - Cada página debe responder en **≤ 5 segundos** qué es y cuál es el siguiente paso.
2. **Ley de Hick (menos opciones, una acción dominante):**
   - Mantener la navegación principal en **4 entradas** (`Laboratorio · Artefactos · Jardín · Charlas`). `/about/` permanece indexado en `Footer`, `sitemap`, avatar/nombre de la portada y *Para organizadores* en `/speaking/`.
   - Definir **1 acción primaria clara** por bloque o cabecera; las demás son secundarias.
3. **Ley de Miller y Principio de Prägnanz (Fragmentación y Buena Forma):**
   - Agrupar en **1 sola tarjeta vertical por idea** en la portada (máximo 3–4 filas escaneables), evitando grids con demasiadas mini-cajas compitiendo.
4. **Ley de Fitts (móvil y escritorio):**
   - Botones principales, botón de menú móvil e ítems de menú móvil con objetivo táctil mínimo de **`44 × 44 px`**.
   - Texto descriptivo en `15–16 px`; metadatos y etiquetas clave ≥ `12 px`.
   - El menú móvil debe cambiar el icono a `X` al abrirse y cerrarse al pulsar fuera o con `Escape`.
5. **Ley de Jakob y Modelo Mental (registro «puertas afuera»):**
   - Traducir jerga interna del laboratorio a lenguaje comprensible para un visitante nuevo (ej. `ADRs / Architecture Decision Records` en lugar de códigos internos; presentar los 12 generales con su estado operativo real: activos, en desarrollo y en hoja de ruta).
6. **Ley de la Semejanza:**
   - No usar etiquetas visualmente idénticas para dimensiones distintas (ej. mezclar estado operativo con disponibilidad de código). En listas de portada, priorizar la **acción disponible** (`Ver general →`, `GitHub ↗`).
7. **Ley de Tesler y Divulgación Progresiva:**
   - Portada limpia → profundidad técnica en `/laboratorio/` y `/laboratorio/metricas/`.
   - En `/laboratorio/metricas/`, anteponer siempre un **resumen en lenguaje llano** antes de las tarjetas KPI y las gráficas.
   - Todas las secciones con ancla (`#temas`, `#seguir`, `#klaus`, `#kotori`, `#robot-army`) deben usar `scroll-mt-24` (o `scroll-mt-28`) para que el `Header` fijo nunca tape el título al saltar.
8. **Efecto Von Restorff y Regla de Fin de Pico:**
   - Reservar el bloque oscuro Navy para la gran pregunta de investigación.
   - Cerrar cada página con una acción útil y funcional (cero enlaces huérfanos como anclas sin destino).

---

## Telemetría pública (`/laboratorio/metricas/`) y frontera de privacidad

Los datos de `/laboratorio/metricas/` y del bloque resumen en `/laboratorio/` se consumen en build time desde `src/data/lab_metrics.json`, generado desde `Codex-SPU`:

```powershell
# Desde C:\02 - RESPOSITORIOS\Codex-SPU
node lab.mjs analytics export-web --rebuild
```

**Frontera estricta de privacidad (auditada automáticamente por `assertPublicMetricsSanitized`):**
- **Solo** conteos agregados públicos (activos de conocimiento, ADRs, misiones cerradas, ingeniería editorial, commits y Knowledge Reuse Rate).
- **Nunca** incluir datos fisiológicos o personales (sueño, energía, estrés, Morning Pages, Atleta Cognitivo), nombres de prospectos/clientes comerciales, logs internos de operación ni rutas locales (`C:\...`).

### Hoja de ruta técnica (`simonhl.com`)

- **Hosting estable:** se mantiene **GitHub Pages** detrás del proxy CDN de Cloudflare *(sin migración a Cloudflare Pages por ahora)*.
- **Media CDN soberano (`✅ activo`):** todas las imágenes optimizadas (`WebP` vía `kotori/scripts/r2-media-sync.mjs`) se sirven desde `https://assets.simonhl.com` (Cloudflare R2, `0` binarios pesados nuevos en GitHub).
- **Telemetría editorial cerrada (`⏳ en roadmap`):** conectar **Umami Cloud API** (`e44faa29-7bc0-4ad5-9ca0-bc65b3ce4b5a`) + **Cloudflare Web Analytics (RUM)** en un dashboard de feedback de visitas, páginas top y referrers (`LinkedIn / X / dev.to → simonhl.com`) para alimentar decisiones editoriales de `Kotori` y optimización continua.

---

## Estabilidad de URLs y comandos

- **URLs estables:** mantener `/laboratorio/`, `/laboratorio/metricas/`, `/artefactos/`, `/blog/`, `/speaking/`, `/slides/` y `/about/` intactas para proteger SEO, GEO (`/llms.txt`, JSON-LD) y el sitemap.

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Servidor local de desarrollo en `http://localhost:4321` |
| `npm run build` | Compila Astro en `./dist/` y genera el índice estático de Pagefind |
| `npm run preview` | Previsualiza el build de `./dist/` en local |

*(En Windows PowerShell con ExecutionPolicy restrictiva usar `npm.cmd`, y en entornos sandboxed añadir `ASTRO_TELEMETRY_DISABLED=1`.)*

### Checklist pre-deploy

1. Si cambió la actividad del laboratorio, regenerar `src/data/lab_metrics.json` con `node lab.mjs analytics export-web --rebuild`.
2. Ejecutar `npm run build` (0 errores en Astro + Pagefind).
3. Revisar cumplimiento de las **Directrices de UX** (anclas con `scroll-mt-24`, sin enlaces rotos, móvil `390 px`, sin jerga interna sin contexto).
4. Commit firmado SSH y `git push origin main`.
