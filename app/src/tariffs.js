import { TARIFF, FOUNDING_WARNING_DAYS } from "./config.js";
import { splitAmount } from "./money.js";

// Datums zijn ISO-strings (JJJJ-MM-DD). Ze worden in UTC gerekend, zodat tijdzones geen dag verschuiven.
const DAY = 86400000;
const pad = (n) => String(n).padStart(2, "0");

export const isValidDate = (s) => {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
};

// Vandaag in lokale tijd, als JJJJ-MM-DD.
export const todayISO = () => {
  const n = new Date();
  return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
};

export const addDays = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);

// Een jaar later. Vanaf 29 februari wordt 28 februari genomen (aanname, zie docs/fase1-invoer.md).
export const addYear = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const t = new Date(Date.UTC(y + 1, m - 1, d));
  if (t.getUTCDate() !== d) return new Date(Date.UTC(y + 1, m, 0)).toISOString().slice(0, 10);
  return t.toISOString().slice(0, 10);
};

export const foundingEnd = (start) => addYear(start);

// Hele dagen van fromIso tot iso. Negatief = al voorbij.
export const daysUntil = (iso, fromIso) => Math.round((Date.parse(iso) - Date.parse(fromIso)) / DAY);

// Melding voor het tarief na het eerste jaar. Verschijnt vanaf FOUNDING_WARNING_DAYS voor afloop
// en blijft staan tot een beheerder het tarief na dat venster heeft bevestigd.
export const foundingReviewDue = (member, today) => {
  const f = member.founding;
  if (!f) return false;
  const windowStart = addDays(foundingEnd(f.start), -FOUNDING_WARNING_DAYS);
  if (today < windowStart) return false;
  return !(f.reviewedAt && f.reviewedAt >= windowStart);
};

// Het percentage voor de maker. Founding: het ingestelde percentage (90 tenzij een beheerder dat wijzigt).
// Regular: 72 voor incasso, 85 voor licentie.
export const makerPctFor = (member, soort = "incasso") => {
  if (member.founding) return member.founding.makerPct ?? TARIFF.founding.startPct;
  if (!Object.hasOwn(TARIFF.regular, soort)) throw new Error(`onbekende soort: ${soort}`);
  return TARIFF.regular[soort];
};

// Klikvergoeding. Eerst alle klikken van de periode optellen, dan één keer in hele centen verdelen.
// Niet per klik afronden: dat geeft bij veel kleine klikken een ander totaal.
export const clickShare = (clicks) => {
  if (!Number.isInteger(clicks) || clicks < 0) throw new Error("klikken moeten een geheel getal zijn");
  return splitAmount(clicks * TARIFF.klikCents, TARIFF.klikMakerPct);
};

// Weergave: 30 Dec 2026.
export const fmtDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });

export const tariffText = (m) =>
  m.founding
    ? `Founding Member · ${makerPctFor(m)}% of all income`
    : `Regular Member · ${TARIFF.regular.incasso}% collection / ${TARIFF.regular.licentie}% licence`;
