const assert = require('assert');
const BA = require('../prototype/logic.js');
let ok = 0; const t = (n, f) => { try { f(); ok++; console.log('OK  ', n); } catch (e) { console.log('FOUT', n, '-', e.message); process.exitCode = 1; } };

t('85/15 splitsing telt exact op', () => { const s = BA.split(100001, 85); assert.strictEqual(s.maker + s.platform, 100001); });
t('splitsing 85% van 1000,00', () => assert.deepStrictEqual(BA.split(100000, 85), { maker: 85000, platform: 15000 }));
t('oneven bedrag: geen verloren cent (alle bedragen 0-999)', () => { for (let c = 0; c < 1000; c++) { const s = BA.split(c, 85); assert.strictEqual(s.maker + s.platform, c); } });
t('Founding Member-percentage 88%', () => assert.strictEqual(BA.split(10000, 88).maker, 8800));
t('kommabedrag wordt geweigerd', () => assert.throws(() => BA.split(10.5, 85)));
t('percentage boven 100 wordt geweigerd', () => assert.throws(() => BA.split(100, 120)));
t('Founding Member ziet geen geldscherm', () => assert.ok(!BA.canSee('Founding Member', 'geld')));
t('Collections Staff ziet geen campagnes', () => assert.ok(!BA.canSee('Collections Staff', 'campagnes')));
t('elk scherm is voor minstens één rol toegankelijk', () => Object.keys(BA.ACCESS).forEach((s) => assert.ok(BA.ACCESS[s].length > 0, s)));
t('elke rol heeft minstens één scherm', () => BA.ROLES.forEach((r) => assert.ok(Object.keys(BA.ACCESS).some((s) => BA.canSee(r, s)), r)));
t('klikvergoeding rekent in centen', () => assert.strictEqual(BA.clickRevenue(1840, 5), 9200));
console.log(`\n${ok} geslaagd`);
