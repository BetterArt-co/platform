// NEPDATA. Geen echte makers, geen echte bedragen.
// founding: null = Regular Member; anders de startdatum van het eerste jaar en het ingestelde percentage.
window.DATA = {
  leden: [
    { id: 1, naam: 'Voorbeeld Maker A', profiel: 'Fotograaf', fase: 'Actief', werken: 12, founding: { start: '2026-03-01', makerPct: 90 } },
    { id: 2, naam: 'Voorbeeld Maker B', profiel: 'Illustrator', fase: 'Onboarding', werken: 4, founding: null },
    { id: 3, naam: 'Voorbeeld Maker C', profiel: 'Schilder', fase: 'Getekend', werken: 0, founding: { start: '2025-06-01', makerPct: 90 } },
    { id: 4, naam: 'Voorbeeld Maker D', profiel: 'Fotograaf', fase: 'Gesprek', werken: 0, founding: null },
    { id: 5, naam: 'Voorbeeld Maker E', profiel: 'Ontwerper', fase: 'Uitgenodigd', werken: 0, founding: null },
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
  // soort: 'incasso' (72% regulier) of 'licentie' (85% regulier). Founding Members krijgen 90% op beide.
  facturen: [
    { nr: 'F-0001', maker: 1, soort: 'incasso', bedrag: 125000, status: 'Betaald' },
    { nr: 'F-0002', maker: 2, soort: 'incasso', bedrag: 48000, status: 'Open' },
    { nr: 'F-0003', maker: 1, soort: 'licentie', bedrag: 30000, status: 'Verlopen' },
    { nr: 'F-0004', maker: 2, soort: 'licentie', bedrag: 20000, status: 'Open' },
  ],
};
