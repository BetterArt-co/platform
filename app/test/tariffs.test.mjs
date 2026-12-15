import { test } from "node:test";
import assert from "node:assert/strict";
import { members } from "../src/data.js";
import { splitAmount } from "../src/money.js";
import { makerPctFor, foundingEnd, daysUntil, foundingReviewDue, clickShare, klikPctFor, isValidDate, addYear } from "../src/tariffs.js";

// Vaste "vandaag" zodat de meldingen reproduceerbaar zijn.
const TODAY = "2026-12-14";
const byName = (n) => members.find((m) => m.name === n);
const kasper = byName("Kasper Dijkman"); // Regular Member
const noor = byName("Noor Vanderberg"); // Founding, start 2026-03-01
const liam = byName("Liam Okonkwo"); // Founding, start 2025-12-30
const sanne = byName("Sanne Hofstra"); // Founding, start 2025-06-01 (eerste jaar voorbij)
const reviewed = (m, d) => ({ ...m, founding: { ...m.founding, reviewedAt: d } });

test("seed: zes Founding Members, de rest Regular", () => {
  assert.equal(members.filter((m) => m.founding).length, 6);
  assert.equal(kasper.founding, null);
});

test("tarief Regular Member: 85% op incasso en licentie", () => {
  assert.equal(makerPctFor(kasper, "incasso"), 85);
  assert.equal(makerPctFor(kasper, "licentie"), 85);
});

test("tarief Founding Member: 90% op alle soorten", () => {
  assert.equal(makerPctFor(noor, "incasso"), 90);
  assert.equal(makerPctFor(noor, "licentie"), 90);
});

test("onbekende soort wordt geweigerd", () => {
  assert.throws(() => makerPctFor(kasper, "onzin"));
});

test("eerste jaar eindigt een jaar na de startdatum", () => {
  assert.equal(foundingEnd("2025-12-30"), "2026-12-30");
});

test("29 februari: een jaar later wordt 28 februari", () => {
  assert.equal(addYear("2028-02-29"), "2029-02-28");
});

test("datumcontrole", () => {
  assert.equal(isValidDate("2028-02-29"), true);
  assert.equal(isValidDate("2026-02-29"), false);
  assert.equal(isValidDate("2026-13-01"), false);
  assert.equal(isValidDate("26-01-01"), false);
  assert.equal(isValidDate(""), false);
});

test("dagen tot afloop", () => {
  assert.equal(daysUntil("2026-12-30", TODAY), 16);
  assert.equal(daysUntil("2026-06-01", TODAY), -196);
});

test("melding: Liam (16 dagen voor afloop) en niet bevestigd", () => {
  assert.equal(foundingReviewDue(liam, TODAY), true);
});

test("geen melding: Noor (eerste jaar loopt tot 2027)", () => {
  assert.equal(foundingReviewDue(noor, TODAY), false);
});

test("geen melding: Regular Member", () => {
  assert.equal(foundingReviewDue(kasper, TODAY), false);
});

test("melding: Sanne, eerste jaar voorbij en niet bevestigd", () => {
  assert.equal(foundingReviewDue(sanne, TODAY), true);
});

test("geen melding: Sanne, tarief bevestigd na het venster (2026-12-01)", () => {
  assert.equal(foundingReviewDue(reviewed(sanne, "2026-12-01"), TODAY), false);
});

test("melding: Sanne, tarief alleen bevestigd vóór het venster (2026-01-01)", () => {
  assert.equal(foundingReviewDue(reviewed(sanne, "2026-01-01"), TODAY), true);
});

test("klikpercentage: Regular Member 85, Founding Member 90", () => {
  assert.equal(klikPctFor(kasper), 85);
  assert.equal(klikPctFor(noor), 90);
});

test("klikvergoeding Regular Member: 1000 klikken = 15.000 cent, 12.750 voor de maker en 2.250 voor Better Art", () => {
  const s = clickShare(kasper, 1000);
  assert.equal(s.gross, 15000);
  assert.equal(s.net, 12750);
  assert.equal(s.fee, 2250);
});

test("klikvergoeding Founding Member: 1000 klikken = 15.000 cent, 13.500 voor de maker en 1.500 voor Better Art", () => {
  const s = clickShare(noor, 1000);
  assert.equal(s.gross, 15000);
  assert.equal(s.net, 13500);
  assert.equal(s.fee, 1500);
});

test("klikvergoeding Regular Member: 3 klikken, 38,25 cent wordt 38 voor de maker en 7 voor Better Art", () => {
  const s = clickShare(kasper, 3);
  assert.equal(s.gross, 45);
  assert.equal(s.net, 38);
  assert.equal(s.fee, 7);
});

test("klikvergoeding Founding Member: 3 klikken, 40,5 cent wordt 41 voor de maker en 4 voor Better Art", () => {
  const s = clickShare(noor, 3);
  assert.equal(s.gross, 45);
  assert.equal(s.net, 41);
  assert.equal(s.fee, 4);
});

test("klikvergoeding: maker + Better Art = totaal, voor 0 t/m 999 klikken, beide soorten leden", () => {
  for (const m of [kasper, noor]) {
    for (let c = 0; c < 1000; c++) {
      const s = clickShare(m, c);
      assert.equal(s.net + s.fee, s.gross, `klikken ${c}`);
    }
  }
});

test("klikvergoeding: geen kommagetallen of negatieve klikken", () => {
  assert.throws(() => clickShare(kasper, 1.5));
  assert.throws(() => clickShare(kasper, -1));
});

test("uitsplitsing van bedragen: som klopt voor alle tarieven, 0 t/m 999 cent", () => {
  for (const pct of [85, 90]) {
    for (let c = 0; c < 1000; c++) {
      const s = splitAmount(c, pct);
      assert.equal(s.net + s.fee, c, `${pct}% van ${c}`);
    }
  }
});
