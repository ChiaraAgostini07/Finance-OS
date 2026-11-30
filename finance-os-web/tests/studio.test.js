import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {marketCatalog,searchCatalog} from '../src/market-catalog.js';
import {ticker} from '../src/investments.js';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('catalogo: ticker validi, univoci e ricerca per classe',()=>{assert.equal(new Set(marketCatalog.map(r=>r.ticker)).size,marketCatalog.length);for(const r of marketCatalog)assert.equal(ticker(r.ticker),r.ticker);assert.ok(searchCatalog('MSCI World','ETF').length>0);assert.ok(searchCatalog('apple','ETF').length===0);assert.equal(searchCatalog('NASDAQ:AAPL').length,1)});
test('home: anteprime reali disponibili offline',()=>{const sw=read('sw.js');for(const f of ['app-panoramica.webp','app-portafoglio.webp','app-obiettivi.webp']){assert.ok(fs.statSync(new URL('../assets/shots/'+f,import.meta.url)).size>1000);assert.ok(sw.includes(f))}});
test('riserva di emergenza: progressione senza illustrazione e nuova navigazione mobile',()=>{const ui=read('src/wealth-ui.js'),app=read('src/app.js');assert.ok(ui.includes('emergency-progress'));assert.ok(ui.includes('Aggiorna riserva'));assert.ok(!ui.includes('safeArt('));assert.ok(app.includes('mobile-menu-toggle'));assert.ok(!read('sw.js').includes('vault-frames'))});
