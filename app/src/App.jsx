import { useEffect, useState } from "react";
import { ROLES, ACCESS, NAV, MANAGERS, SOORTEN, SOORT_LABEL, TARIFF, nextCaseStatus } from "./config.js";
import {
  members as seedMembers,
  works as seedWorks,
  cases as seedCases,
  shows as seedShows,
  docs as seedDocs,
  notifications as seedNotifs,
  feed,
  settingsSeed,
} from "./data.js";
import { Icon, Tag, Btn, Modal, FormModal, Toast, opts } from "./ui.jsx";
import { formatEUR, parseEuroToCents, isPct, splitAmount } from "./money.js";
import { isValidDate, todayISO, makerPctFor, foundingEnd, daysUntil, foundingReviewDue } from "./tariffs.js";
import {
  Dashboard,
  MembersView,
  CatalogueView,
  LegalView,
  CollectionView,
  TourView,
  FirmView,
  PortalView,
} from "./views.jsx";

function RightPanel({ ctx, go }) {
  const reuses = ctx.works.reduce((s, w) => s + w.reuse, 0);
  const stats = [
    ["Active members", ctx.active.filter((m) => m.status === "Active").length],
    ["Total works", ctx.works.length],
    ["Reuses detected", reuses],
    ["Total collected", formatEUR(ctx.collectedTotal)],
  ];
  return (
    <aside className="rightpanel">
      <div className="rp-h">Platform · 2026</div>
      {stats.map(([l, v]) => (
        <div key={l} className="rp-stat"><span>{l}</span><b>{v}</b></div>
      ))}
      <div className="rp-h">Action feed</div>
      {feed.map((f, i) => (
        <div key={i} className="rp-feed"><p>{f.text}</p><Tag variant={f.tone}>{f.tag}</Tag></div>
      ))}
      <div className="rp-h">Quick actions</div>
      <button className="rp-btn" onClick={() => go("members")}>Members <Icon n="arrowRight" s={10} c="#e1a135" /></button>
      <button className="rp-btn" onClick={() => go("collection")}>Collections <Icon n="arrowRight" s={10} c="#e1a135" /></button>
      <button className="rp-btn" onClick={() => go("firm")}>Firm overview <Icon n="arrowRight" s={10} c="#e1a135" /></button>
    </aside>
  );
}

export default function App() {
  const [role, setRole] = useState(ROLES[0]);
  const [view, setView] = useState("internal");
  const [nav, setNav] = useState("dashboard");
  const [members, setMembers] = useState(seedMembers);
  const [works, setWorks] = useState(seedWorks);
  const [cases, setCases] = useState(seedCases);
  const [shows, setShows] = useState(seedShows);
  const [docs, setDocs] = useState(seedDocs);
  const [notifs, setNotifs] = useState(seedNotifs);
  const [settings, setSettings] = useState(settingsSeed);
  const [dialog, setDialog] = useState(null); // notifs | settings
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 3000);
    return () => clearTimeout(t);
  }, [toastMsg]);

  // Rechten per rol bepalen welke schermen zichtbaar zijn.
  const allowed = ACCESS[role];
  const pages = NAV.filter((n) => allowed.includes(n.id));
  const canPortal = allowed.includes("portal");
  const effView = pages.length === 0 ? "portal" : !canPortal ? "internal" : view;
  const page = pages.some((p) => p.id === nav) ? nav : pages[0]?.id;

  const flash = (msg) => setToastMsg(msg);
  const today = todayISO();

  // Afgeleide waarden. Gearchiveerde leden tellen niet mee in lijsten en totalen.
  const active = members.filter((m) => !m.archived);
  const activeIds = new Set(active.map((m) => m.id));
  const memberById = (id) => members.find((m) => m.id === id);
  const workById = (id) => works.find((w) => w.id === id);
  const worksOf = (id) => works.filter((w) => w.memberId === id);
  const reusesOf = (id) => worksOf(id).reduce((s, w) => s + w.reuse, 0);
  const earned = (id) => cases.filter((c) => c.memberId === id && c.status === "Collected").reduce((s, c) => s + c.amount, 0);
  const activeWorks = works.filter((w) => activeIds.has(w.memberId));
  const activeCases = cases.filter((c) => activeIds.has(c.memberId));
  const collectedTotal = activeCases.filter((c) => c.status === "Collected").reduce((s, c) => s + c.amount, 0);

  // Netto voor de maker per zaak, met het tarief van het lid en de soort van de zaak.
  const netFor = (m, c) => splitAmount(c.amount, makerPctFor(m, c.soort)).net;

  // Founding Members waarvan het tarief na het eerste jaar bevestigd moet worden.
  const foundingDue = active
    .filter((m) => foundingReviewDue(m, today))
    .map((m) => {
      const end = foundingEnd(m.founding.start);
      return { member: m, end, daysLeft: daysUntil(end, today) };
    });

  const actions = {
    addMember: (v) => {
      const name = v.name.trim();
      if (!name) return "Enter a name.";
      let founding = null;
      if (v.lidsoort === "founding") {
        const start = v.startdatum.trim();
        if (!isValidDate(start)) return "Enter the founding start date as YYYY-MM-DD.";
        founding = { start, makerPct: TARIFF.founding.startPct, reviewedAt: null };
      }
      setMembers((ms) => {
        const id = Math.max(0, ...ms.map((m) => m.id)) + 1;
        return [
          ...ms,
          {
            id, number: String(id).padStart(3, "0"), name,
            type: v.type.trim() || "—", platform: v.platform.trim() || "—", platform2: "—",
            status: "Onboarding", manager: v.manager, tags: [], onbDone: 0,
            joined: "2026", archived: false, notes: "", founding,
          },
        ];
      });
      flash(`${name} added`);
    },
    updateMember: (id, patch) => {
      setMembers((ms) => ms.map((m) => (m.id === id ? { ...m, ...patch } : m)));
      flash("Saved");
    },
    // Bewerken van een lid. Voor een Founding Member is het percentage na het eerste jaar in te stellen.
    // Een wijziging of een bevestiging zet de datum van de laatste beoordeling op vandaag.
    saveMember: (id, v) => {
      const m = memberById(id);
      if (!m) return "Member not found.";
      const patch = { status: v.status, manager: v.manager, notes: v.notes };
      if (m.founding) {
        const pct = isPct(v.makerPct);
        if (pct === null) return "Maker share must be a number between 0 and 100.";
        const reviewed = pct !== m.founding.makerPct || v.confirm;
        patch.founding = { ...m.founding, makerPct: pct, reviewedAt: reviewed ? today : m.founding.reviewedAt };
      }
      setMembers((ms) => ms.map((x) => (x.id === id ? { ...x, ...patch } : x)));
      flash("Saved");
    },
    archiveMember: (id) => {
      setMembers((ms) => ms.map((m) => (m.id === id ? { ...m, archived: true } : m)));
      flash("Member archived");
    },
    addWork: (v) => {
      const title = v.title.trim();
      if (!title) return "Enter a title.";
      const memberId = Number(v.memberId);
      if (!memberById(memberId)) return "Choose a member.";
      setWorks((ws) => [
        ...ws,
        {
          id: Math.max(0, ...ws.map((w) => w.id)) + 1,
          memberId, title, platform: v.platform.trim() || "—", rights: v.rights, reuse: 0,
        },
      ]);
      flash(`Work "${title}" registered`);
    },
    addDoc: (v) => {
      const title = v.title.trim();
      if (!title) return "Enter a title.";
      setDocs((ds) => [
        ...ds,
        { id: Math.max(0, ...ds.map((d) => d.id)) + 1, title, type: v.type, status: v.status, notes: v.notes.trim() },
      ]);
      flash("Legal file created");
    },
    addCase: (v) => {
      const amount = parseEuroToCents(v.amount);
      if (amount === null || amount <= 0) return "Enter an amount, e.g. 350 or 1.200,50.";
      const work = workById(Number(v.workId));
      if (!work) return "Choose a work.";
      if (!v.party.trim()) return "Enter the third party.";
      if (!SOORTEN.includes(v.soort)) return "Choose a soort.";
      setCases((cs) => [
        ...cs,
        {
          id: Math.max(0, ...cs.map((c) => c.id)) + 1,
          memberId: work.memberId, workId: work.id, party: v.party.trim(), amount, status: "Detected", soort: v.soort,
        },
      ]);
      flash("Collection case created");
    },
    advanceCase: (id) => {
      setCases((cs) => cs.map((c) => (c.id === id ? { ...c, status: nextCaseStatus(c.status) ?? c.status } : c)));
      flash("Status updated");
    },
    addShow: (v) => {
      if (!v.venue.trim()) return "Enter a venue.";
      const memberId = Number(v.memberId);
      if (!memberById(memberId)) return "Choose an artist.";
      let fee = null;
      if (v.fee.trim() !== "") {
        fee = parseEuroToCents(v.fee);
        if (fee === null) return "Enter a fee, e.g. 800, or leave empty for TBD.";
      }
      setShows((ss) => [
        ...ss,
        {
          id: Math.max(0, ...ss.map((s) => s.id)) + 1,
          date: v.date.trim() || "TBD", venue: v.venue.trim(), memberId, fee,
          manager: v.manager, status: "Prospecting",
        },
      ]);
      flash("Show added");
    },
    dismissNotif: (id) => setNotifs((ns) => ns.filter((n) => n.id !== id)),
    saveSettings: (v) => {
      if (!v.platformName.trim()) return "Enter a platform name.";
      setSettings({
        platformName: v.platformName.trim(),
        adminEmail: v.adminEmail.trim(),
        defaultManager: v.defaultManager,
      });
      flash("Settings saved");
    },
  };

  const ctx = {
    active,
    works: activeWorks,
    cases: activeCases,
    shows,
    docs,
    settings,
    pages,
    today,
    foundingDue,
    memberById,
    workById,
    worksOf,
    reusesOf,
    earned,
    collectedTotal,
    makerPct: makerPctFor,
    netFor,
    actions,
    openSettings: () => setDialog("settings"),
  };

  const pageView = {
    dashboard: <Dashboard ctx={ctx} go={setNav} />,
    members: <MembersView ctx={ctx} />,
    catalogue: <CatalogueView ctx={ctx} />,
    legal: <LegalView ctx={ctx} />,
    collection: <CollectionView ctx={ctx} />,
    tour: <TourView ctx={ctx} />,
    firm: <FirmView ctx={ctx} />,
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brandname">{settings.platformName}</span>
          <span className="kicker">Management platform</span>
        </div>
        <nav className="viewtabs" aria-label="Views">
          {pages.length > 0 && (
            <button className={effView === "internal" ? "on" : ""} onClick={() => setView("internal")}>Internal</button>
          )}
          {canPortal && (
            <button className={effView === "portal" ? "on" : ""} onClick={() => setView("portal")}>Member portal</button>
          )}
        </nav>
        <div className="topright">
          <select className="roleselect" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role (demo)">
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
          <Btn small onClick={() => setDialog("settings")}>Settings</Btn>
          <button className="iconbtn" onClick={() => setDialog("notifs")} aria-label="Notifications">
            <Icon n="bell" s={15} c="rgba(255,255,255,.7)" />
            {notifs.length > 0 && <span className="bdot" />}
          </button>
        </div>
      </header>

      <div className="shell">
        {effView === "internal" && (
          <aside className="sidebar">
            <div className="eyebrow pad">Navigation</div>
            {pages.map((p) => (
              <button key={p.id} className={`navbtn ${page === p.id ? "on" : ""}`} onClick={() => setNav(p.id)}>
                {p.label}
              </button>
            ))}
          </aside>
        )}

        <main className="main">
          {effView === "portal" ? <PortalView ctx={ctx} /> : pageView[page]}
        </main>

        {effView === "internal" && <RightPanel ctx={ctx} go={setNav} />}
      </div>

      {dialog === "notifs" && (
        <Modal title="Notifications" onClose={() => setDialog(null)} footer={<Btn variant="primary" onClick={() => setDialog(null)}>Close</Btn>}>
          {notifs.length === 0 && <p className="muted">No notifications.</p>}
          {notifs.map((n) => (
            <div key={n.id} className="notif">
              <span className={`ndot ${n.tone}`} />
              <div className="grow">
                <div>{n.text}</div>
                <small className="muted italic">{n.time}</small>
              </div>
              <Btn small onClick={() => actions.dismissNotif(n.id)}>Dismiss</Btn>
            </div>
          ))}
        </Modal>
      )}

      {dialog === "settings" && (
        <FormModal
          title="Platform settings"
          submitLabel="Save settings"
          initial={settings}
          fields={[
            { key: "platformName", label: "Platform name" },
            { key: "adminEmail", label: "Admin e-mail" },
            { key: "defaultManager", label: "Default manager", type: "select", options: opts(MANAGERS) },
          ]}
          onSubmit={actions.saveSettings}
          onClose={() => setDialog(null)}
        />
      )}

      {toastMsg && <Toast msg={toastMsg} />}
    </div>
  );
}
