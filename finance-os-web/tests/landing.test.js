import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { money } from '../src/domain.js';

const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('home: menu responsive, anteprime accessibili e movimento ridotto',()=>{const js=read('landing.js'),html=read('index.html'),css=read('landing.css');assert.ok(html.includes('aria-controls="site-links"'));assert.ok(html.includes('data-preview="portfolio"'));assert.ok(js.includes('aria-pressed'));assert.ok(css.includes('prefers-reduced-motion:reduce'));assert.ok(!html.includes('vault-player'));});

test('le CTA della home portano alle tre entrate dell\'app', () => {
  const html = read('index.html');
  for (const go of ['demo', 'nuovo', 'accedi']) assert.ok(html.includes(`app.html?go=${go}`), go);
  const app = read('src/app.js');
  for (const go of ['demo', 'nuovo', 'accedi']) assert.ok(app.includes(`go==='${go}'`), go);
});

test('testi della home: niente trattini lunghi e niente parole stock', () => {
  const html = read('index.html');
  assert.ok(!html.includes('—'));
  assert.ok(!/leverage|seamless|empower|unlock|robust|actionable|data-driven|solutions/i.test(html));
});

test('il service worker mette in cache solo file esistenti', () => {
  const sw = read('sw.js');
  const files = JSON.parse(sw.match(/const FILES=(\[[^\]]+\])/)[1].replace(/'/g, '"'));
  for (const f of files) {
    const path = f.split('?')[0].replace(/^\.\//, '') || 'index.html';
    assert.ok(fs.existsSync(new URL('../' + path, import.meta.url)), path);
  }
});

test('gli importi usano sempre il separatore delle migliaia', () => {
  assert.equal(money(23500000), '2.350,00 €');
  assert.equal(money(4000), '0,40 €');
});
