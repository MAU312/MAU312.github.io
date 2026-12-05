// Pruebas en navegador sobre `astro preview` (ejecutar después de `npm run build`).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PORT = 4329;
const URL_BASE = `http://localhost:${PORT}/`;
let server;
let browser;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('astro preview no respondió');
}

before(async () => {
  const astroBin = new URL('../node_modules/astro/bin/astro.mjs', import.meta.url).pathname;
  server = spawn(process.execPath, [astroBin, 'preview', '--port', String(PORT), '--ignore-lock'], { stdio: 'ignore' });
  await waitForServer(URL_BASE);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.kill();
});

async function open(width, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL_BASE, { waitUntil: 'networkidle' });
  return { page, context, errors };
}

for (const width of [375, 768, 1440]) {
  test(`sin desborde horizontal ni errores a ${width}px`, async () => {
    const { page, context, errors } = await open(width);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    assert.ok(overflow <= 0, `desborde de ${overflow}px`);
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('cada enlace interno apunta a un id existente', async () => {
  const { page, context } = await open(1440);
  const missing = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href').slice(1))
      .filter((id) => id && !document.getElementById(id)),
  );
  assert.deepEqual(missing, []);
  await context.close();
});

test('menú móvil abre, cierra con Escape y al elegir un enlace', async () => {
  const { page, context } = await open(375);
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  await toggle.click();
  await page.locator('[data-mobile-menu] a').first().click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  await context.close();
});

test('sin JavaScript todo el contenido es visible', async () => {
  const { page, context } = await open(1440, { javaScriptEnabled: false });
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll('main section, main [data-reveal]')].filter(
      (el) => getComputedStyle(el).opacity !== '1',
    ).length,
  );
  assert.equal(hidden, 0);
  await context.close();
});

test('con movimiento reducido todo el contenido es visible', async () => {
  const { page, context } = await open(1440, { reducedMotion: 'reduce' });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll('main [data-reveal]')].filter((el) => getComputedStyle(el).opacity !== '1').length,
  );
  assert.equal(hidden, 0);
  await context.close();
});

test('el cambio de tema se aplica y se recuerda', async () => {
  const { page, context } = await open(1440);
  const before = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.locator('[data-theme-toggle]').first().click();
  const afterToggle = await page.evaluate(() => document.documentElement.dataset.theme);
  assert.notEqual(before, afterToggle);
  await page.reload();
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), afterToggle);
  await context.close();
});
