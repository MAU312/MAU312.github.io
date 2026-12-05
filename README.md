# mau312.github.io

Portafolio personal de **Mauricio Hidalgo Garzón**, Ingeniero en Sistemas enfocado en calidad del software (QA),
pruebas automatizadas y desarrollo web full-stack.

Sitio estático construido con [Astro](https://astro.build) y publicado en GitHub Pages: <https://mau312.github.io>

## Desarrollo

Requiere Node.js 22.23 o superior.

```bash
npm install
npm run dev        # servidor local en http://localhost:4321
npm run check      # verificación de tipos
npm run build      # genera dist/
npm test           # pruebas sobre el HTML generado (después de build)
npm run test:e2e   # pruebas en navegador con Playwright (después de build)
npm run og         # regenera public/og-image.png
```

## Dónde editar cada cosa

| Quiero cambiar…                           | Archivo                              |
| ----------------------------------------- | ------------------------------------ |
| Nombre, frase, presentación, foto, CV     | `src/content/es/profile.ts`          |
| Sobre mí, objetivos, datos rápidos        | `src/content/es/about.ts`            |
| Educación                                 | `src/content/es/education.ts`        |
| Habilidades                               | `src/content/es/skills.ts`           |
| Experiencia                               | `src/content/es/experience.ts`       |
| Proyectos                                 | `src/content/es/projects.ts`         |
| Intereses y Cooper                        | `src/content/es/interests.ts`        |
| Contacto                                  | `src/content/es/contact.ts`          |
| Textos de la interfaz (botones, menú…)    | `src/i18n/ui.ts`                     |
| Colores, tipografía y espaciado           | `src/styles/tokens.css`              |

Los campos opcionales (foto, CV, enlaces de un proyecto…) se pueden omitir: el componente correspondiente no se muestra.

### Añadir la foto o el CV

- **Foto:** guarda la imagen en `src/assets/images/` e impórtala en `profile.ts`
  (`import retrato from '../../assets/images/retrato.jpg'` → `photo: { src: retrato, alt: '…' }`).
  Astro la optimiza automáticamente. Lo mismo para la foto de Cooper en `interests.ts`.
- **CV:** guarda el PDF en `public/cv/` y define `cvUrl: '/cv/nombre-del-archivo.pdf'` en `profile.ts`.

## Estructura

```
src/
  components/
    layout/     Cabecera, menú móvil, pie, cambio de tema, lista de secciones
    sections/   Una sección por archivo (Hero, About, Education, Skills, Experience, Beyond, Contact)
    ui/         Piezas reutilizables (Button, Icon, TerminalFrame, SectionHeading, Tag, ExternalLink)
  content/      Contenido tipado por idioma (types.ts + es/)
  i18n/         Idiomas, textos de interfaz y utilidades
  layouts/      Plantilla base con SEO, Open Graph y JSON-LD
  pages/        index.astro
  scripts/      JavaScript del cliente (menú, sección activa, revelado, tema, copiar)
  styles/       tokens.css y base.css
tests/          Pruebas (node:test + Playwright)
scripts/        Utilidades (imagen para redes)
```

## Añadir inglés más adelante

1. Añade `en: 'English'` en `src/i18n/config.ts` y `'en'` en `locales` de `astro.config.mjs`.
2. Duplica el bloque `es` de `src/i18n/ui.ts` como `en` y tradúcelo (TypeScript avisa si falta una clave).
3. Crea `src/content/en/` con la misma forma que `es/` y regístralo en `src/content/index.ts`.
4. Crea `src/pages/en/index.astro` con `const lang = 'en'` y añade un selector de idioma y `hreflang`.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que construye y publica el sitio.
En el repositorio: **Settings → Pages → Source: GitHub Actions**.
