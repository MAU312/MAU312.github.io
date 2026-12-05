// Pruebas sobre el HTML generado (ejecutar después de `npm run build`).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const DIST = new URL('../dist/', import.meta.url);
const html = readFileSync(new URL('index.html', DIST), 'utf8');

test('documento en español con un único h1', () => {
  assert.match(html, /<html[^>]*lang="es"/);
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
});

test('metadatos SEO y Open Graph', () => {
  assert.match(html, /<meta name="description" content="[^"]{50,}"/);
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta property="og:image" content="https:\/\/mau312\.github\.io\/[^"]+"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/mau312\.github\.io\/"/);
});

test('JSON-LD de tipo Person válido', () => {
  const block = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(block, 'falta el bloque JSON-LD');
  const data = JSON.parse(block[1]);
  assert.equal(data['@type'], 'Person');
  assert.equal(data.name, 'Mauricio Hidalgo Garzón');
  assert.ok(data.sameAs.includes('https://github.com/MAU312'));
});

test('contenido real presente y sin marcadores sin rellenar', () => {
  for (const text of ['Mauricio Hidalgo Garzón', 'Universidad Fidélitas', 'CeNAT', 'Cooper', 'Ingeniero en Sistemas']) {
    assert.ok(html.includes(text), `falta "${text}"`);
  }
  assert.doesNotMatch(html, /\[Tu /);
});

test('archivos públicos referenciados existen', () => {
  const refs = [...html.matchAll(/(?:href|src)="\/(?!\/)([^"#?]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    assert.ok(existsSync(new URL(decodeURI(ref), DIST)), `no existe /${ref}`);
  }
});

test('enlaces externos seguros', () => {
  const blanks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
  assert.ok(blanks.length > 0);
  for (const a of blanks) assert.match(a, /rel="[^"]*noopener[^"]*"/, a);
});

test('todas las imágenes tienen alt', () => {
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) assert.match(img, /\salt="/, img);
});

test('botón de CV con descarga y archivo existente', () => {
  const a = html.match(/<a\b[^>]*href="\/cv\/[^"]+\.pdf"[^>]*>/);
  assert.ok(a, 'falta el enlace al CV');
  assert.match(a[0], /\sdownload/);
});

test('enlace a Letterboxd en la sección de intereses', () => {
  const section = html.slice(html.indexOf('id="mas-alla"'), html.indexOf('id="contacto"'));
  assert.match(section, /<a\b[^>]*href="https:\/\/letterboxd\.com\/MAU312\/"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.ok(section.includes('>Anime<'), 'falta "Anime"');
  assert.ok(!section.includes('manga'), 'no debería mencionar manga');
});
