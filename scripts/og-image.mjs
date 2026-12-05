// Genera public/og-image.png (1200×630), la imagen que aparece al compartir el enlace.
// Uso: npm run og   (requiere Playwright disponible en el entorno)
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = new URL('../', import.meta.url);
const font = (pkg, file) => new URL(`node_modules/@fontsource-variable/${pkg}/files/${file}`, root).href;

const html = /* html */ `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: F; src: url(${font('fraunces', 'fraunces-latin-opsz-normal.woff2')}); }
  @font-face { font-family: F; font-style: italic; src: url(${font('fraunces', 'fraunces-latin-opsz-italic.woff2')}); }
  @font-face { font-family: M; src: url(${font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}); }
  body { margin: 0; width: 1200px; height: 630px; background: #0e0f11; color: #e8e6e1; font-family: F, serif;
         display: flex; flex-direction: column; justify-content: space-between; padding: 72px 88px; box-sizing: border-box; }
  .mono { font-family: M, monospace; font-size: 22px; color: #9a9893; }
  .a { color: #e8a33d; }
  h1 { margin: 0; font-weight: 400; font-size: 104px; line-height: .98; letter-spacing: -.035em; }
  h1 em { color: #e8a33d; }
  .role { display: flex; align-items: center; gap: 18px; font-family: M, monospace; font-size: 22px;
          letter-spacing: .06em; text-transform: uppercase; color: #c9c6bf; margin-top: 36px; }
  .role span { width: 44px; height: 2px; background: #e8a33d; }
  .foot { display: flex; justify-content: space-between; border-top: 1px solid #22252a; padding-top: 28px; }
</style></head><body>
  <div class="mono"><span class="a">$</span> whoami</div>
  <div>
    <h1>Mauricio<br><em>Hidalgo Garzón</em></h1>
    <div class="role"><span></span>Ingeniero en Sistemas · QA y desarrollo web</div>
  </div>
  <div class="foot mono"><span>~/<span class="a">mauricio</span></span><span>mau312.github.io</span></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
// Se carga desde un archivo para que el navegador permita leer las fuentes locales (file://).
const dir = mkdtempSync(join(tmpdir(), 'og-'));
const file = join(dir, 'og.html');
writeFileSync(file, html);
await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: fileURLToPath(new URL('public/og-image.png', root)) });
await browser.close();
rmSync(dir, { recursive: true, force: true });
console.log('public/og-image.png generada');
