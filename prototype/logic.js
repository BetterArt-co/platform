// Bedrijfslogica van het prototype. Werkt in de browser én in Node (voor tests).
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
  const canSee = (role, screen) => (ACCESS[screen] || []).includes(role);

  // Alle bedragen in hele centen: nooit floats voor geld.
  function split(amountCents, makerPct) {
    if (!Number.isInteger(amountCents) || amountCents < 0) throw new Error('bedrag moet een geheel aantal centen zijn');
    if (!(makerPct >= 0 && makerPct <= 100)) throw new Error('percentage moet tussen 0 en 100 liggen');
    const maker = Math.round(amountCents * makerPct / 100);
    return { maker, platform: amountCents - maker }; // som klopt altijd exact
  }
  const euro = (c) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(c / 100);
  const clickRevenue = (clicks, centsPerClick) => clicks * centsPerClick;

  root.BA = { ROLES, ACCESS, STAGES, canSee, split, euro, clickRevenue };
  if (typeof module !== 'undefined') module.exports = root.BA;
})(typeof window !== 'undefined' ? window : globalThis);
