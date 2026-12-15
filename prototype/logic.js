// Bedrijfslogica van het prototype. Werkt in de browser én in Node (voor tests).
// Tarieven: bevestigd op 14-12-2026, zie docs/fase1-invoer.md. Gelijk aan app/src/config.js en app/src/tariffs.js.
(function (root) {
  const ROLES = ['Super Admin', 'Better Art Manager', 'CN Law Finance', 'Collections Staff', 'Founding Member'];
  // Aanname (B1 is nog niet ingevuld): welke rol mag welk scherm zien.
  const ACCESS = {
    dashboard:  ['Super Admin', 'Better Art Manager', 'CN Law Finance', 'Collections Staff'],
    leden:      ['Super Admin', 'Better Art Manager', 'CN Law Finance', 'Collections Staff'],
    catalogus:  ['Super Admin', 'Better Art Manager', 'Collections Staff'],
    campagnes:  ['Super Admin', 'Better Art Manager'],
    geld:       ['Super Admin', 'Better Art Manager', 'CN Law Finance'],
    portal:     ['Founding Member', 'Super Admin'],
  };
  const STAGES = ['Uitgenodigd', 'Gesprek', 'Getekend', 'Onboarding', 'Actief'];
  // Gewijzigd 15-12-2026: Regular Member 85/15, ook op klikken. Founding Member 90% op alles, klikken 90/10.
  const TARIFF = {
    regular: { incasso: 85, licentie: 85 },
    founding: { startPct: 90 },
    klikCents: 15,
    klikMakerPct: { regular: 85, founding: 90 },
  };
  const canSee = (role, screen) => (ACCESS[screen] || []).includes(role);

  // Alle bedragen in hele centen: nooit floats voor geld.
  function split(amountCents, makerPct) {
    if (!Number.isInteger(amountCents) || amountCents < 0) throw new Error('bedrag moet een geheel aantal centen zijn');
    if (!(makerPct >= 0 && makerPct <= 100)) throw new Error('percentage moet tussen 0 en 100 liggen');
    const maker = Math.round(amountCents * makerPct / 100);
    return { maker, platform: amountCents - maker }; // som klopt altijd exact
  }

  // Percentage voor de maker. Founding: ingesteld percentage (90 tenzij een beheerder dat wijzigt).
  // Regular: 85 voor incasso en licentie.
  function makerPctFor(member, soort = 'incasso') {
    if (member.founding) return member.founding.makerPct ?? TARIFF.founding.startPct;
    if (!Object.prototype.hasOwnProperty.call(TARIFF.regular, soort)) throw new Error('onbekende soort: ' + soort);
    return TARIFF.regular[soort];
  }

  // Klikvergoeding: eerst alle klikken per periode optellen, dan één keer in hele centen verdelen.
  function klikSplit(member, clicks) {
    if (!Number.isInteger(clicks) || clicks < 0) throw new Error('klikken moeten een geheel getal zijn');
    const pct = member.founding ? TARIFF.klikMakerPct.founding : TARIFF.klikMakerPct.regular;
    const gross = clicks * TARIFF.klikCents;
    return { gross, ...split(gross, pct) };
  }

  const euro = (c) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(c / 100);

  root.BA = { ROLES, ACCESS, STAGES, TARIFF, canSee, split, makerPctFor, klikSplit, euro };
  if (typeof module !== 'undefined') module.exports = root.BA;
})(typeof window !== 'undefined' ? window : globalThis);
