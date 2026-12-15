(function () {
  const { ROLES, STAGES, TARIFF, canSee, split, makerPctFor, klikSplit, euro } = BA;
  const D = DATA, $ = (s) => document.querySelector(s);
  const lid = (id) => D.leden.find((l) => l.id === id);
  const SOORT = { incasso: 'Incasso', licentie: 'Licentie' };
  let role = ROLES[0];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const badge = (t, bad) => `<span class="badge ${bad ? 'bad' : ''}">${esc(t)}</span>`;
  // Tarief in één regel, zoals in de app.
  const tarief = (l) => l.founding
    ? `Founding Member · ${makerPctFor(l)}% op alles`
    : `Regulier · ${TARIFF.regular.incasso}% incasso / ${TARIFF.regular.licentie}% licentie`;

  const screens = {
    dashboard() {
      const klikken = D.campagnes.flatMap((c) => c.ads).reduce((s, a) => s + a.klikken, 0);
      const open = D.facturen.filter((f) => f.status !== 'Betaald').length;
      return `<h2>Overzicht</h2><div class="cards">
        <div class="card"><b>${D.leden.length}</b>leden</div>
        <div class="card"><b>${D.leden.filter((l) => l.fase === 'Actief').length}</b>actief</div>
        <div class="card"><b>${klikken}</b>klikken</div>
        <div class="card"><b>${open}</b>open facturen</div></div>
        <h3>Onboarding per fase</h3>` +
        table(['Fase', 'Aantal'], STAGES.map((s) => [s, D.leden.filter((l) => l.fase === s).length]));
    },
    leden() {
      return `<h2>Ledenbeheer</h2>` + table(['Naam', 'Profiel', 'Fase', 'Tarief', 'Werken'],
        D.leden.map((l) => [esc(l.naam), l.profiel, badge(l.fase), tarief(l), l.werken]));
    },
    catalogus() {
      return `<h2>Catalogus</h2>` + table(['Titel', 'Maker', 'Licentie', 'Rechtenstatus'],
        D.werken.map((w) => [w.titel, esc(lid(w.maker).naam), w.licentie, badge(w.status, w.status !== 'Rechten OK')]));
    },
    campagnes() {
      // Klikken per campagne eerst optellen, dan één keer verdelen (geen afronding per klik).
      return `<h2>Campagnes en klikken</h2>` + D.campagnes.map((c) => {
        const totaal = c.ads.reduce((s, a) => s + a.klikken, 0);
        const s = klikSplit(lid(c.maker), totaal);
        return `<h3>${esc(c.naam)}</h3><p class="muted">${esc(lid(c.maker).naam)} · ${c.periode}</p>` +
          table(['Advertentie', 'Trackinglink', 'Klikken'], c.ads.map((a) => [a.naam, `<code>${a.link}</code>`, a.klikken])) +
          `<p>Totaal ${totaal} klikken × ${euro(TARIFF.klikCents)} = <b>${euro(s.gross)}</b>: ${euro(s.maker)} naar de maker, ${euro(s.platform)} naar Better Art.</p>`;
      }).join('');
    },
    geld() {
      return `<h2>Facturen en uitbetaling</h2>` + table(['Nr', 'Maker', 'Soort', 'Maker-%', 'Bedrag', 'Naar maker', 'Better Art', 'Status'],
        D.facturen.map((f) => { const pct = makerPctFor(lid(f.maker), f.soort); const s = split(f.bedrag, pct);
          return [f.nr, esc(lid(f.maker).naam), SOORT[f.soort], pct + '%', euro(f.bedrag), euro(s.maker), euro(s.platform), badge(f.status, f.status === 'Verlopen')]; })) +
        `<p class="muted">Testmodus. Geen echte betalingen.</p>`;
    },
    portal() {
      const m = lid(1);
      const mine = D.facturen.filter((f) => f.maker === m.id);
      const voorMij = (f) => split(f.bedrag, makerPctFor(m, f.soort)).maker;
      const campagnes = D.campagnes.filter((c) => c.maker === m.id);
      return `<h2>Member Portal: ${esc(m.naam)}</h2><div class="cards">
        <div class="card"><b>${m.werken}</b>mijn werken</div>
        <div class="card"><b>${campagnes.length}</b>campagnes</div>
        <div class="card"><b>${euro(mine.filter((f) => f.status === 'Betaald').reduce((s, f) => s + voorMij(f), 0))}</b>ontvangen</div></div>
        <p class="muted">${tarief(m)}</p>
        <h3>Mijn campagnes</h3>` + campagnes.map((c) => {
          const totaal = c.ads.reduce((s, a) => s + a.klikken, 0);
          return `<p>${esc(c.naam)}: ${totaal} klikken, voor mij ${euro(klikSplit(m, totaal).maker)}</p>`;
        }).join('') +
        `<h3>Mijn uitbetalingen</h3>` + table(['Factuur', 'Soort', 'Voor mij', 'Status'], mine.map((f) => [f.nr, SOORT[f.soort], euro(voorMij(f)), badge(f.status)])) +
        `<p class="muted">De 5 portal-schermen uit de blueprint zijn niet beschikbaar; dit is een aanname.</p>`;
    },
  };
  const NAMES = { dashboard: 'Overzicht', leden: 'Leden', catalogus: 'Catalogus', campagnes: 'Campagnes', geld: 'Geld', portal: 'Member Portal' };

  function render() {
    const want = location.hash.slice(1) || 'dashboard';
    $('#nav').innerHTML = Object.keys(screens).filter((s) => canSee(role, s))
      .map((s) => `<a href="#${s}" class="${s === want ? 'on' : ''}">${NAMES[s]}</a>`).join('');
    $('#main').innerHTML = canSee(role, want) ? screens[want]()
      : `<h2>Geen toegang</h2><p>De rol <b>${esc(role)}</b> mag dit scherm niet zien.</p>`;
  }
  $('#role').innerHTML = ROLES.map((r) => `<option>${r}</option>`).join('');
  $('#role').onchange = (e) => { role = e.target.value;
    const first = Object.keys(screens).find((s) => canSee(role, s)); if (!canSee(role, location.hash.slice(1) || 'dashboard')) location.hash = first; render(); };
  window.onhashchange = render; render();
})();
