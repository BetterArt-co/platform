const assert = require('assert');
const BA = require('../prototype/logic.js');
let ok = 0; const t = (n, f) => { try { f(); ok++; console.log('OK  ', n); } catch (e) { console.log('FOUT', n, '-', e.message); process.exitCode = 1; } };

const regulier = { founding: null };
const founding = { founding: { start: '2026-03-01', makerPct: 90 } };

t('regulier incasso 72%: 100,00 wordt 72,00 voor de maker', () => assert.deepStrictEqual(BA.split(10000, BA.makerPctFor(regulier, 'incasso')), { maker: 7200, platform: 2800 }));
t('regulier licentie 85%: 100,00 wordt 85,00 voor de maker', () => assert.deepStrictEqual(BA.split(10000, BA.makerPctFor(regulier, 'licentie')), { maker: 8500, platform: 1500 }));
t('Founding Member: 90% op incasso en licentie', () => {
  assert.strictEqual(BA.makerPctFor(founding, 'incasso'), 90);
  assert.strictEqual(BA.makerPctFor(founding, 'licentie'), 90);
});
t('Founding-percentage na het eerste jaar blijft wat is ingesteld', () => assert.strictEqual(BA.makerPctFor({ founding: { start: '2025-06-01', makerPct: 88 } }, 'incasso'), 88));
t('onbekende soort wordt geweigerd', () => assert.throws(() => BA.makerPctFor(regulier, 'onzin')));
t('oneven bedrag: geen verloren cent (alle bedragen 0-999, alle tarieven)', () => {
  for (const pct of [72, 85, 90]) for (let c = 0; c < 1000; c++) { const s = BA.split(c, pct); assert.strictEqual(s.maker + s.platform, c); }
});
t('kommabedrag wordt geweigerd', () => assert.throws(() => BA.split(10.5, 85)));
t('percentage boven 100 wordt geweigerd', () => assert.throws(() => BA.split(100, 120)));
t('klik: 1000 klikken = 150,00 euro, 135,00 voor de maker en 15,00 voor Better Art',() => assert.deepStrictEqual(BA.klikSplit(1000), { gross: 15000, maker: 13500, platform: 1500 }));
t('klik: 3 klikken, afgerond op het totaal (40,5 naar 41 cent)', () => assert.deepStrictEqual(BA.klikSplit(3), { gross: 45, maker: 41, platform: 4 }));
t('klik: maker + Better Art = totaal, voor 0-999 klikken', () => { for (let c = 0; c < 1000; c++) { const s = BA.klikSplit(c); assert.strictEqual(s.maker + s.platform, s.gross); } });
t('klik: kommagetal wordt geweigerd', () => assert.throws(() => BA.klikSplit(1.5)));
t('Founding Member ziet geen geldscherm', () => assert.ok(!BA.canSee('Founding Member', 'geld')));
t('Collections Staff ziet geen campagnes', () => assert.ok(!BA.canSee('Collections Staff', 'campagnes')));
t('elk scherm is voor minstens één rol toegankelijk', () => Object.keys(BA.ACCESS).forEach((s) => assert.ok(BA.ACCESS[s].length > 0, s)));
t('elke rol heeft minstens één scherm', () => BA.ROLES.forEach((r) => assert.ok(Object.keys(BA.ACCESS).some((s) => BA.canSee(r, s)), r)));
console.log(`\n${ok} geslaagd`);
