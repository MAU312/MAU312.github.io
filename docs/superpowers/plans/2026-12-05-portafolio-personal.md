# Portafolio personal — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir la página personal de Mauricio Hidalgo Garzón en Astro, publicada en GitHub Pages, siguiendo la propuesta visual D.

**Architecture:** Sitio estático de una sola página. El contenido vive en `src/content/es/*.ts` (tipado en `src/content/types.ts`); los componentes lo reciben ya resuelto por idioma mediante `src/i18n/utils.ts`. JS de cliente mínimo en `src/scripts/`.

**Tech Stack:** Astro 7 (estático), TypeScript estricto, CSS propio con custom properties, `@fontsource-variable/{fraunces,inter,jetbrains-mono}`, GitHub Actions (`withastro/action`). Pruebas: `node:test` + Playwright (preinstalado en el entorno; no se añade como dependencia).

**Spec:** `docs/superpowers/specs/2026-12-05-portafolio-personal-design.md`

## Global Constraints

- Ningún dato personal inventado: todo el contenido sale de lo que el propietario dio en el chat o de su CV; si falta, el campo es opcional y no se renderiza.
- Dependencias de producción: solo `astro` y las tres fuentes de Fontsource. Dev: `@astrojs/check`, `typescript`.
- Ningún texto visible fijo en componentes: textos de interfaz en `src/i18n/ui.ts`, contenido en `src/content/<lang>/`.
- Colores y tipografía: tokens exactos de la sección 6.2–6.3 del spec.
- Animaciones solo con `transform`/`opacity` y desactivadas con `prefers-reduced-motion: reduce`.
- Contraste AA; `--faint` (#6B6964) nunca para texto informativo pequeño.
- Publicación en `https://mau312.github.io` (sin `base`).

## Review Focus

1. Ancho de móvil (375px): sin scroll horizontal; nombre largo "Mauricio Hidalgo Garzón" debe partir bien.
2. Menú móvil: abre/cierra con botón y Escape, se cierra al elegir un enlace, `aria-expanded` correcto.
3. Campos opcionales ausentes (foto, CV, repo de un proyecto): el bloque se oculta o usa su alternativa, nunca un enlace roto ni un hueco.
4. Cada enlace del índice apunta a una sección existente y cada enlace externo abre en pestaña nueva con `rel="noopener noreferrer"`.
5. Sin JS o con movimiento reducido: todo el contenido es visible (el "reveal" no deja nada oculto).

---

### Task 1: Scaffold, tokens, layout base y despliegue

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `README.md`, `.github/workflows/deploy.yml`, `public/favicon.svg`, `public/robots.txt`
- Create: `src/styles/{tokens.css,base.css}`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`
- Create: `src/i18n/{config.ts,ui.ts,utils.ts}`
- Test: `tests/site.test.mjs`

**Interfaces:**
- Produces: `type Lang = 'es'`; `defaultLang`; `t(lang: Lang, key: UiKey): string`; `getContent(lang: Lang): SiteContent`; `BaseLayout` props `{ lang: Lang; title: string; description: string }`.

- [ ] Prueba `tests/site.test.mjs` (node:test) que lee `dist/index.html` tras `npm run build` y afirma: `<html lang="es">`, exactamente un `<h1`, `<meta name="description"`, `og:title`, `og:image`, `<link rel="canonical" href="https://mau312.github.io/"`, JSON-LD que parsea con `@type: "Person"`.
- [ ] Ejecutar `npm test` → falla (no existe `dist`).
- [ ] Implementar scaffold, tokens, BaseLayout (SEO, OG, JSON-LD, fuentes, script de tema en `<head>` sin parpadeo), workflow de despliegue.
- [ ] `npm run check && npm run build && npm test` → todo PASS.
- [ ] Commit.

### Task 2: Contenido tipado (español)

**Files:**
- Create: `src/content/types.ts`, `src/content/es/{profile,about,education,skills,experience,projects,interests,contact}.ts`, `src/content/index.ts`

**Interfaces:**
- Produces: `SiteContent { profile: Profile; about: About; education: Education[]; skills: SkillGroup[]; experience: Experience[]; projects: Project[]; interests: Interest[]; contact: ContactLink[] }` con los campos del spec §5.4. `Profile.photo?: ImageMetadata`, `Profile.cvUrl?: string`.

- [ ] Prueba en `tests/site.test.mjs`: el HTML contiene "Mauricio Hidalgo Garzón", "Universidad Fidélitas", "CeNAT", "Cooper" y no contiene `[` + `Tu` (marcadores sin rellenar).
- [ ] Implementar contenido literal del chat/CV.
- [ ] Commit junto con Task 3 (la prueba pasa cuando las secciones renderizan).

### Task 3: Componentes de layout y secciones

**Files:**
- Create: `src/components/layout/{Header,MobileMenu,Footer,ThemeToggle,SkipLink}.astro`
- Create: `src/components/ui/{Button,SectionHeading,TerminalFrame,Tag,Icon,ExternalLink}.astro`
- Create: `src/components/sections/{Hero,About,Education,Skills,Experience,Projects,Beyond,Contact}.astro`
- Create: `src/scripts/{nav.ts,reveal.ts,theme.ts,copy.ts}`

**Interfaces:**
- Consumes: `getContent`, `t`, `Lang`.
- Produces: secciones con ids `sobre-mi`, `educacion`, `habilidades`, `proyectos`, `mas-alla`, `contacto`; `SectionHeading` props `{ id: string; index: string; path: string; title: string; accent: string }`.

- [ ] Pruebas de navegador en `tests/e2e.test.mjs` (Playwright sobre `astro preview`): (a) a 375/768/1440px `document.documentElement.scrollWidth <= innerWidth`; (b) cada `nav a[href^="#"]` apunta a un id existente; (c) menú móvil a 375px: clic abre (`aria-expanded="true"`), Escape cierra; (d) enlaces `target="_blank"` llevan `rel` con `noopener`; (e) con `javaScriptEnabled: false` todas las secciones tienen opacidad 1; (f) sin errores de consola; (g) todas las `img` tienen `alt`.
- [ ] Ejecutar → FAIL.
- [ ] Implementar componentes y scripts.
- [ ] `npm run check && npm run build && npm test && npm run test:e2e` → PASS.
- [ ] Commit.

### Task 4: Pulido y verificación final

- [ ] Revisión visual con capturas a 375/768/1440 en ambos temas; corregir.
- [ ] Contraste del tema claro (AA) verificado con cálculo.
- [ ] Commit y push.
