(function () {
  const { ROLES, STAGES, canSee, split, euro, clickRevenue } = BA;
  const D = DATA, $ = (s) => document.querySelector(s);
  const lid = (id) => D.leden.find((l) => l.id === id);
  let role = ROLES[0];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const badge = (t, bad) => `<span class="badge ${bad ? 'bad' : ''}">${esc(t)}</span>`;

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
      return `<h2>Ledenbeheer</h2>` + table(['Naam', 'Profiel', 'Fase', 'Maker-%', 'Werken'],
        D.leden.map((l) => [esc(l.naam), l.profiel, badge(l.fase), l.pct + '%', l.werken]));
    },
    catalogus() {
      return `<h2>Catalogus</h2>` + table(['Titel', 'Maker', 'Licentie', 'Rechtenstatus'],
        D.werken.map((w) => [w.titel, esc(lid(w.maker).naam), w.licentie, badge(w.status, w.status !== 'Rechten OK')]));
    },
    campagnes() {
      return `<h2>Campagnes en klikken</h2>` + D.campagnes.map((c) => `<h3>${esc(c.naam)}</h3><p class="muted">${esc(lid(c.maker).naam)} · ${c.periode}</p>` +
        table(['Advertentie', 'Trackinglink', 'Klikken', 'Klikvergoeding'],
          c.ads.map((a) => [a.naam, `<code>${a.link}</code>`, a.klikken, euro(clickRevenue(a.klikken, D.klikCents))]))).join('');
    },
    geld() {
      return `<h2>Facturen en uitbetaling</h2>` + table(['Nr', 'Maker', 'Bedrag', 'Naar maker', 'Better Art', 'Status'],
        D.facturen.map((f) => { const s = split(f.bedrag, lid(f.maker).pct);
          return [f.nr, esc(lid(f.maker).naam), euro(f.bedrag), euro(s.maker), euro(s.platform), badge(f.status, f.status === 'Verlopen')]; })) +
        `<p class="muted">Testmodus. Geen echte betalingen.</p>`;
    },
    portal() {
      const m = lid(1);
      const mine = D.facturen.filter((f) => f.maker === m.id);
      return `<h2>Member Portal: ${esc(m.naam)}</h2><div class="cards">
        <div class="card"><b>${m.werken}</b>mijn werken</div>
        <div class="card"><b>${D.campagnes.filter((c) => c.maker === m.id).length}</b>campagnes</div>
        <div class="card"><b>${euro(mine.filter((f) => f.status === 'Betaald').reduce((s, f) => s + split(f.bedrag, m.pct).maker, 0))}</b>ontvangen</div></div>
        <h3>Mijn campagnes</h3>` + D.campagnes.filter((c) => c.maker === m.id).map((c) => `<p>${esc(c.naam)}: ${c.ads.reduce((s, a) => s + a.klikken, 0)} klikken</p>`).join('') +
        `<h3>Mijn uitbetalingen</h3>` + table(['Factuur', 'Voor mij', 'Status'], mine.map((f) => [f.nr, euro(split(f.bedrag, m.pct).maker), badge(f.status)])) +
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
