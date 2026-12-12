// NEPDATA. Geen echte makers, geen echte bedragen.
window.DATA = {
  leden: [
    { id: 1, naam: 'Voorbeeld Maker A', profiel: 'Fotograaf', fase: 'Actief', pct: 85, werken: 12 },
    { id: 2, naam: 'Voorbeeld Maker B', profiel: 'Illustrator', fase: 'Onboarding', pct: 85, werken: 4 },
    { id: 3, naam: 'Voorbeeld Maker C', profiel: 'Schilder', fase: 'Getekend', pct: 88, werken: 0 },
    { id: 4, naam: 'Voorbeeld Maker D', profiel: 'Fotograaf', fase: 'Gesprek', pct: 85, werken: 0 },
    { id: 5, naam: 'Voorbeeld Maker E', profiel: 'Ontwerper', fase: 'Uitgenodigd', pct: 85, werken: 0 },
  ],
  werken: [
    { id: 1, titel: 'Werk 001', maker: 1, licentie: 'Exclusief', status: 'Rechten OK' },
    { id: 2, titel: 'Werk 002', maker: 1, licentie: 'Niet-exclusief', status: 'Rechten OK' },
    { id: 3, titel: 'Werk 003', maker: 2, licentie: 'Niet-exclusief', status: 'Rechten onduidelijk' },
    { id: 4, titel: 'Werk 004', maker: 2, licentie: 'Exclusief', status: 'Rechten OK' },
  ],
  campagnes: [
    { id: 1, naam: 'Voorjaarscampagne (voorbeeld)', maker: 1, periode: '2026-01 t/m 2026-06', ads: [
      { naam: 'Advertentie 1', link: 'go.voorbeeld.nl/a1', klikken: 1840 },
      { naam: 'Advertentie 2', link: 'go.voorbeeld.nl/a2', klikken: 920 } ] },
    { id: 2, naam: 'Najaarscampagne (voorbeeld)', maker: 2, periode: '2026-09 t/m 2027-02', ads: [
      { naam: 'Advertentie 1', link: 'go.voorbeeld.nl/b1', klikken: 310 } ] },
  ],
  klikCents: 5, // standaard klikvergoeding (aanname, B3 is nog niet ingevuld)
  facturen: [
    { nr: 'F-0001', maker: 1, bedrag: 125000, status: 'Betaald' },
    { nr: 'F-0002', maker: 2, bedrag: 48000, status: 'Open' },
    { nr: 'F-0003', maker: 1, bedrag: 30000, status: 'Verlopen' },
  ],
};
