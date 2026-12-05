# Portafolio personal — documento de diseño

Fecha: 2026-12-05 · Estado: aprobado en dirección visual, pendiente de contenido

## 1. Intención

Página web personal que combina portafolio, CV digital y presentación personal. La audiencia principal son
reclutadores, empresas y otros profesionales del sector tecnológico. Debe transmitir quién soy, mi formación,
mis conocimientos, mis intereses profesionales y lo que disfruto fuera del trabajo.

Se publica en `https://mau312.github.io` (repositorio `MAU312/MAU312.github.io`, GitHub Pages).

## 2. Objetivos, no-objetivos y anti-objetivos

**Objetivos**
- Presentación profesional con identidad visual propia: oscura, minimalista, elegante y tecnológica, con personalidad.
- Contenido en español, en primera persona, con tono profesional, natural y cercano.
- Estructura preparada para añadir inglés sin rehacer componentes.
- Rápida, accesible (WCAG 2.1 AA), con buen SEO y responsive (móvil, tablet, escritorio).
- Fácil de mantener: el contenido se edita en archivos de datos, no en el marcado.

**No-objetivos (v1)**
- Blog, CMS, panel de administración o backend.
- Formulario de contacto con servidor.
- Versión en inglés (solo se deja preparada la estructura).

**Anti-objetivos (fracaso aunque funcione)**
- Que parezca una plantilla genérica de CV o un dashboard.
- Tarjetas innecesarias, gradientes llamativos, colores saturados, emojis como iconos.
- Barras o porcentajes de "nivel" en habilidades.
- Animaciones que perjudiquen el rendimiento o ignoren `prefers-reduced-motion`.
- **Cualquier dato personal inventado.** Todo el contenido sale de lo que el propietario proporcione.

## 3. Restricciones

- GitHub Pages solo sirve archivos estáticos: sin PHP, sin base de datos, sin funciones de servidor.
- El repositorio se recreó vacío; el historial antiguo (Imprenta4.0) no debe volver a subirse.
- Mínimas dependencias.

## 4. Enfoques considerados

| Enfoque | Ventajas | Inconvenientes |
|---|---|---|
| **Astro (elegido)** | Sitio estático, componentes, cero JS por defecto, rutas i18n nativas, HTML real por idioma (SEO) | Requiere paso de build (resuelto con GitHub Actions) |
| HTML/CSS/JS sin build | Sin herramientas | Duplicar HTML por idioma o renderizar con JS (peor SEO); poco modular |
| React / Next.js | Ecosistema amplio | Excesivo: más JS, más dependencias, peor rendimiento para una página personal |

Elegido por el propietario: **Astro**.

## 5. Decisiones técnicas

### 5.1 Stack
- **Astro** (última versión estable), salida estática, TypeScript estricto.
- **CSS propio** con custom properties (tokens) en `src/styles/`; sin Tailwind ni frameworks CSS.
- **Fuentes autoalojadas** con paquetes `@fontsource-variable/*` (Fraunces, Inter, JetBrains Mono): sin peticiones a Google, mejor privacidad y rendimiento. Subconjunto latino, `font-display: swap`, precarga de la fuente del título.
- **Imágenes** con `astro:assets` (`<Image>` / `<Picture>`): AVIF/WebP, tamaños responsive, `loading="lazy"` salvo la foto del inicio.
- **Iconos** como componentes SVG en línea (trazo), sin librerías.
- **JavaScript del cliente** mínimo y sin dependencias: menú móvil, resaltado de la sección activa, revelado al hacer scroll, cambio de tema y botón de copiar correo.

### 5.2 Estructura de carpetas

```
.
├── .github/workflows/deploy.yml   # Build y publicación en GitHub Pages
├── public/
│   ├── cv/                        # CV en PDF (por idioma)
│   ├── favicon.svg
│   ├── og-image.png               # Imagen para compartir en redes (1200×630)
│   └── robots.txt
├── src/
│   ├── assets/images/             # Fotos optimizadas por Astro
│   ├── components/
│   │   ├── layout/                # Header, Nav, MobileMenu, Footer, ThemeToggle
│   │   ├── sections/              # Hero, About, Education, Skills, Experience, Projects, Beyond, Contact
│   │   └── ui/                    # Button, SectionHeading, TerminalFrame, Tag, Icon, ExternalLink
│   ├── content/
│   │   ├── types.ts               # Tipos de todo el contenido
│   │   └── es/                    # Contenido en español (un archivo por sección)
│   ├── i18n/
│   │   ├── config.ts              # Idiomas disponibles, idioma por defecto
│   │   ├── ui.ts                  # Textos de interfaz por idioma (botones, etiquetas, aria-labels)
│   │   └── utils.ts               # Helpers: obtener idioma, textos y contenido
│   ├── layouts/BaseLayout.astro   # <head>, SEO, Open Graph, JSON-LD, fuentes, tema
│   ├── pages/index.astro          # Página en español (futuro: pages/en/index.astro)
│   ├── scripts/                   # TS del cliente (nav, reveal, theme, copy)
│   └── styles/                    # tokens.css, base.css, utilities.css
├── astro.config.mjs
├── package.json
└── README.md
```

### 5.3 Internacionalización
- `i18n` nativo de Astro con `defaultLocale: 'es'` y `prefixDefaultLocale: false` (español en `/`, inglés futuro en `/en/`).
- Los componentes reciben `lang` y obtienen textos con `t(lang, clave)` y contenido con `getContent(lang)`. Ningún texto visible queda fijo en un componente.
- Para añadir inglés: crear `src/content/en/`, añadir claves a `ui.ts`, crear `pages/en/index.astro` y el selector de idioma. Se añaden `hreflang` alternos en ese momento.

### 5.4 Modelo de contenido (`src/content/types.ts`)
- `Profile`: nombre completo, rol, frase de perfil, presentación breve, ubicación (opcional), foto + texto alternativo, ruta del CV.
- `About`: párrafos (historia, intereses tecnológicos, objetivos) y datos rápidos (formación, ubicación, idiomas).
- `Education[]`: título, institución, periodo, ubicación, detalles relevantes (opcional).
- `SkillGroup[]`: categoría y lista de habilidades (texto, sin niveles).
- `Experience[]`: puesto, organización, periodo, descripción, tecnologías (opcional; la sección se oculta si está vacía).
- `Project[]`: nombre, descripción breve, tipo (académico, personal o profesional), tecnologías, enlace al repo y demo (opcionales), destacado (bool).
- `Interest[]`: título, descripción breve, foto opcional.
- `ContactLink[]`: tipo (correo, GitHub, LinkedIn u otro), etiqueta, URL.

Si un campo opcional falta, el componente no lo muestra (nunca queda un hueco o un enlace roto).

## 6. Identidad visual

Referencia: lienzo "Portafolio — propuestas visuales", propuesta **D · Propuesta combinada**.
Base: la propuesta A (terminal), con la tipografía editorial de C y la navegación numerada de B.

### 6.1 Principio rector
- **La terminal es la estructura:** la fuente monoespaciada y el ámbar se reservan para datos y metadatos (navegación numerada, rutas como `01 — ~/sobre-mí`, etiquetas, pies de foto como comentarios `//`, tecnologías).
- **La serif es la voz:** nombre, frase de perfil y títulos de sección en Fraunces. En cada título, una palabra en cursiva ámbar.
- **Inter para leer:** todo el texto de párrafo.
- Separación con líneas finas (1px) y espacio, no con tarjetas.

### 6.2 Tokens de color (tema oscuro, por defecto)

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0E0F11` | Fondo |
| `--surface` | `#15171A` | Marco de terminal, superficies |
| `--surface-2` | `#1A1C20` | Fondo de imágenes, placeholders |
| `--line` | `#22252A` | Separadores |
| `--line-strong` | `#3A3D43` | Bordes de botones secundarios |
| `--text` | `#E8E6E1` | Texto principal |
| `--text-2` | `#C9C6BF` | Texto destacado secundario |
| `--muted` | `#9A9893` | Texto secundario (≥ 4.5:1 sobre `--bg`) |
| `--faint` | `#6B6964` | Solo decorativo o texto ≥ 24px (no para texto pequeño informativo) |
| `--accent` | `#E8A33D` | Ámbar: acentos, botón principal, foco |

Tema claro (secundario): los mismos tokens con valores claros derivados (fondo hueso cálido y ámbar oscurecido para mantener el contraste AA). Se aplica con `data-theme` en `<html>`.

### 6.3 Tipografía
- Títulos: **Fraunces** (variable; peso 400, cursiva para el acento). Nombre en el inicio: `clamp(3.5rem, 8vw, 6rem)`. Títulos de sección: `clamp(2.25rem, 5vw, 3.5rem)`.
- Texto: **Inter**, 16–17px, interlineado 1.7.
- Metadatos: **JetBrains Mono**, 12–14px.

### 6.4 Movimiento
- Revelado suave al hacer scroll (opacidad + desplazamiento de 8–12px, 400–600ms), una sola vez por elemento.
- Cursor parpadeante en el `$ whoami` del inicio (CSS).
- Hover: cambio de color a ámbar, subrayado animado en enlaces, flecha que se desplaza 2–4px.
- Solo `transform` y `opacity`. Todo se desactiva con `prefers-reduced-motion: reduce`.

## 7. Página y secciones

Página única con anclas, cabecera fija con índice numerado y resaltado de la sección activa. En móvil, el índice
pasa a un menú desplegable accesible (botón con `aria-expanded`, cierre con Escape y al elegir un enlace, foco gestionado).

| # | Sección | Contenido y forma |
|---|---|---|
| — | **Inicio** | `$ whoami`, nombre (apellidos en cursiva ámbar), "Ingeniero en Sistemas", frase de perfil, presentación breve, botones **Descargar CV** (PDF, atributo `download`) y **Contactar** (ancla a Contacto). A la derecha, la foto dentro de un marco de terminal (`retrato.jpg`) con el pie `// fuera del código: …`. |
| 01 | **Sobre mí** | Título + párrafos (historia, intereses tecnológicos, objetivos) + datos rápidos en mono (formación, ubicación, idiomas). |
| 02 | **Educación** | Línea de tiempo vertical sobria: periodo en mono, título en serif, institución, detalles. |
| 03 | **Habilidades** | Categorías (lenguajes, desarrollo web, bases de datos, herramientas, testing y automatización, control de versiones y metodologías) como lista con título de categoría en mono y habilidades como etiquetas de texto. Sin niveles. |
| 04 | **Experiencia y proyectos** | Experiencia como línea de tiempo (si existe). Proyectos como filas separadas por líneas: nombre, tipo, descripción, tecnologías y enlaces a GitHub o demo. Los destacados llevan imagen. |
| 05 | **Más allá del código** | "Cuando no estoy *programando*": foto grande (por ejemplo, con el perro) y lista tipográfica de intereses (videojuegos, películas y series, tecnología y computación, caminar con el perro, otros). |
| 06 | **Contacto** | Invitación breve + correo grande con botón **Copiar** y enlace `mailto:`; enlaces a GitHub, LinkedIn y otros. Pie: `$ echo "gracias por pasar"`. |

## 8. Accesibilidad
- HTML semántico (`header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`), un solo `h1`.
- Enlace "Saltar al contenido".
- Foco visible con el ámbar (`:focus-visible`), objetivos táctiles ≥ 44px.
- Contraste AA en ambos temas; texto alternativo real en todas las fotos.
- Iconos decorativos con `aria-hidden`; enlaces externos con aviso para lectores de pantalla.

## 9. SEO y metadatos
- `title` y `description` únicos, `lang="es"`, URL canónica.
- Open Graph y Twitter Card con imagen 1200×630 (para que se vea bien al compartir en LinkedIn).
- JSON-LD `Person` con nombre, puesto, `sameAs` (GitHub, LinkedIn) y formación.
- `robots.txt`, favicon SVG y `theme-color`.

## 10. Rendimiento
- Objetivo Lighthouse ≥ 95 en las cuatro categorías (móvil).
- JS del cliente < 5 KB comprimido, sin librerías.
- Precarga solo de la fuente del título; foto del inicio con `fetchpriority="high"`; el resto en lazy.

## 11. Despliegue
- GitHub Actions con `withastro/action`, publicando desde `main` en GitHub Pages.
- En el repositorio: *Settings → Pages → Source: GitHub Actions* (lo activa el propietario).
- El desarrollo se hace en una rama de trabajo y llega a `main` mediante pull request.

## 12. Verificación
- `astro check` y `astro build` sin errores ni advertencias.
- Revisión en navegador (Playwright) a 375, 768 y 1440px: sin desbordes horizontales, menú móvil funcional y anclas correctas.
- Comprobación automática de que todos los enlaces internos apuntan a anclas existentes y de que el PDF del CV existe.
- Revisión de accesibilidad (contraste, foco, lectores de pantalla) y Lighthouse.

## 13. Contenido pendiente del propietario

Nada de esto se inventa; hasta recibirlo, el desarrollo usa marcadores visibles `[…]`.

1. Nombre completo y cómo quieres que aparezca (por ejemplo, nombre de pila + apellidos).
2. Frase de perfil profesional y presentación breve (o ideas para redactarlas contigo).
3. Historia, intereses tecnológicos y objetivos profesionales.
4. Educación: universidad, título exacto, periodo (inicio y fin, o "en curso"), ciudad y detalles relevantes.
5. Habilidades por categoría.
6. Experiencia profesional (puesto, empresa, fechas, logros), si la hay.
7. Proyectos: nombre, descripción, tecnologías, tipo y enlaces.
8. Intereses: detalles de cada uno y el nombre de tu perro, si quieres mencionarlo.
9. Contacto: correo para la web, URL de GitHub y de LinkedIn, y otros.
10. Archivos: CV en PDF, foto profesional y, opcionalmente, foto con tu perro.
11. Ubicación e idiomas (opcionales).

## 14. Decisiones tomadas por el desarrollador (revisables)
- Tema oscuro por defecto, con un tema claro opcional mediante un botón, recordado en el navegador.
- Sin formulario de contacto: correo con botón de copiar y `mailto:`.
- Fuentes autoalojadas con Fontsource.
- Habilidades sin niveles ni porcentajes.
- Una sola página con anclas; nada de páginas separadas por proyecto en la v1.

## 15. Queda a criterio del desarrollador
- Detalles de espaciado, escalas exactas y transiciones dentro de los principios de la sección 6.
- Valores exactos del tema claro (respetando AA).
- Diseño concreto del favicon (monograma en mono ámbar) y de la imagen Open Graph.
