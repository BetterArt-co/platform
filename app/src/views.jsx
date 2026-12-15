import { useState } from "react";
import { MEMBER_STATUSES, ONBOARDING_STEPS, RIGHTS, MANAGERS, SOORTEN, SOORT_LABEL, TARIFF, FOUNDING_WARNING_DAYS, nextCaseStatus } from "./config.js";
import { Icon, Tag, Btn, Modal, FormModal, Head, Stat, toneFor, opts, initials, downloadCSV } from "./ui.jsx";
import { formatEUR } from "./money.js";
import { firms } from "./data.js";
import { foundingEnd, fmtDate, tariffText } from "./tariffs.js";

const sum = (list, f = (x) => x.amount) => list.reduce((s, x) => s + f(x), 0);

const COLS_MEMBERS = "44px minmax(160px,1.4fr) minmax(150px,1.2fr) 120px 64px 72px 110px 84px";
const COLS_WORKS = "minmax(0,1.6fr) minmax(0,1.2fr) 110px 120px 84px";
const COLS_CASES = "minmax(0,1.5fr) minmax(0,1fr) 110px 100px 120px 200px";
const COLS_SHOWS = "64px minmax(0,1.5fr) 110px 120px 130px 84px";
const COLS_FIN = "minmax(0,1.3fr) minmax(0,1fr) 96px 84px 110px 120px 120px";
const COLS_PORTAL = "minmax(0,1.5fr) 100px 110px 84px 120px 120px";

const LIDSOORT = [
  { value: "regular", label: "Regular Member" },
  { value: "founding", label: "Founding Member" },
];

const memberRows = (ctx) => [
  ["number", "name", "type", "status", "manager", "membership", "works", "reuses", "collected_eur"],
  ...ctx.active.map((m) => [
    m.number, m.name, m.type, m.status, m.manager, m.founding ? "Founding" : "Regular",
    ctx.worksOf(m.id).length, ctx.reusesOf(m.id), (ctx.earned(m.id) / 100).toFixed(2),
  ]),
];

const workFields = (list) => [
  { key: "title", label: "Work title", placeholder: "e.g. Rooftops (new)" },
  { key: "memberId", label: "Member", type: "select", options: list.map((m) => ({ value: String(m.id), label: m.name })) },
  { key: "platform", label: "Primary platform", placeholder: "e.g. Instagram" },
  { key: "rights", label: "Rights", type: "select", options: opts(RIGHTS) },
];

const caseFields = (ctx) => [
  { key: "workId", label: "Work", type: "select", options: ctx.works.map((w) => ({ value: String(w.id), label: `${w.title}: ${ctx.memberById(w.memberId)?.name ?? ""}` })) },
  { key: "party", label: "Third party", placeholder: "e.g. Partner M" },
  { key: "amount", label: "Claimed amount (€)", placeholder: "e.g. 350 or 1.200,50", inputMode: "decimal" },
  { key: "soort", label: "Soort", type: "select", options: SOORTEN.map((s) => ({ value: s, label: SOORT_LABEL[s] })) },
];

const showFields = (ctx) => [
  { key: "date", label: "Date", placeholder: "e.g. Aug 20" },
  { key: "venue", label: "Venue", placeholder: "e.g. Club Example" },
  { key: "memberId", label: "Artist", type: "select", options: ctx.active.map((m) => ({ value: String(m.id), label: m.name })) },
  { key: "fee", label: "Fee (€)", placeholder: "e.g. 800, or empty for TBD", inputMode: "decimal" },
  { key: "manager", label: "Manager", type: "select", options: opts(MANAGERS) },
];

const KV = ({ k, v }) => <div className="kv"><span>{k}</span><b>{v}</b></div>;

export function Dashboard({ ctx, go }) {
  const { active, works, pages, foundingDue } = ctx;
  const top = [...active].sort((a, b) => ctx.earned(b.id) - ctx.earned(a.id)).slice(0, 5);
  return (
    <>
      <Head
        eyebrow="Internal"
        title="Overview"
        sub={`${active.length} members · ${works.length} registered works · ${formatEUR(ctx.collectedTotal)} collected`}
      />
      {foundingDue.length > 0 && (
        <div className="notice">
          <div className="eyebrow">Founding rate: action needed</div>
          {foundingDue.map(({ member, end, daysLeft }) => (
            <button key={member.id} className="listrow" onClick={() => go("members")}>
              <span className="grow">
                <b>{member.name}</b>
                <small>
                  {daysLeft >= 0
                    ? `Year one ends ${fmtDate(end)} (${daysLeft} days left)`
                    : `Year one ended ${fmtDate(end)}, rate not yet confirmed`}
                </small>
              </span>
              <Tag variant="orange">{daysLeft >= 0 ? `${daysLeft} d` : "Overdue"}</Tag>
            </button>
          ))}
          <small className="muted">The rate stays as it is until an admin changes it. Open the member and confirm the rate.</small>
        </div>
      )}
      <div className="statusrow">
        {MEMBER_STATUSES.map((s) => (
          <div key={s}>
            <div className="bignum">{active.filter((m) => m.status === s).length}</div>
            <div className="eyebrow">{s}</div>
          </div>
        ))}
      </div>
      <div className="grid2">
        <section>
          <div className="eyebrow">Top earners</div>
          {top.map((m, i) => (
            <button key={m.id} className="listrow" onClick={() => go("members")}>
              <span className="rank">{i + 1}</span>
              <span className="avatar">{initials(m.name)}</span>
              <span className="grow"><b>{m.name}</b><small>{m.type}</small></span>
              <span className="gold">{formatEUR(ctx.earned(m.id))}</span>
            </button>
          ))}
          <button className="link" onClick={() => go("members")}>All {active.length} members →</button>
        </section>
        <section>
          <div className="eyebrow">Recent works</div>
          {works.slice(0, 6).map((w, i) => (
            <div key={w.id} className="listrow static">
              <span className="rank">{i + 1}</span>
              <span className="grow"><b>{w.title}</b><small>{ctx.memberById(w.memberId)?.name} · {w.platform}</small></span>
              {w.reuse > 0 ? <Tag variant="gold">{w.reuse}×</Tag> : <Tag>Active</Tag>}
            </div>
          ))}
          <button className="link" onClick={() => go("catalogue")}>Full catalogue →</button>
        </section>
      </div>
      <div className="index">
        <div className="eyebrow">Platform index</div>
        <div className="indexgrid">
          {pages.filter((p) => p.id !== "dashboard").map((p) => (
            <button key={p.id} onClick={() => go(p.id)}>{p.label} →</button>
          ))}
        </div>
      </div>
    </>
  );
}

export function MembersView({ ctx }) {
  const [q, setQ] = useState("");
  const [typeF, setTypeF] = useState("All");
  const [statusF, setStatusF] = useState("All");
  const [sortKey, setSortKey] = useState("number");
  const [dir, setDir] = useState("asc");
  const [selId, setSelId] = useState(null);
  const [tab, setTab] = useState("file");
  const [modal, setModal] = useState(null); // add | edit | remove | work

  const getters = {
    number: (m) => m.number,
    name: (m) => m.name,
    type: (m) => m.type,
    status: (m) => m.status,
    works: (m) => ctx.worksOf(m.id).length,
    reuses: (m) => ctx.reusesOf(m.id),
    earned: (m) => ctx.earned(m.id),
  };
  const types = [...new Set(ctx.active.map((m) => m.type))];
  const rows = ctx.active
    .filter((m) => !q.trim() || `${m.name} ${m.type}`.toLowerCase().includes(q.trim().toLowerCase()))
    .filter((m) => typeF === "All" || m.type === typeF)
    .filter((m) => statusF === "All" || m.status === statusF)
    .sort((a, b) => {
      const x = getters[sortKey](a), y = getters[sortKey](b);
      const r = typeof x === "string" ? x.localeCompare(y) : x - y;
      return dir === "asc" ? r : -r;
    });
  const sel = ctx.active.find((m) => m.id === selId) ?? null;

  const sortBy = (k) => {
    if (k === sortKey) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(k); setDir("asc"); }
  };
  const th = (k, label) => (
    <button className={`sortbtn ${sortKey === k ? "on" : ""}`} onClick={() => sortBy(k)}>
      {label}{sortKey === k && <Icon n={dir === "asc" ? "chevronUp" : "chevronDown"} s={10} />}
    </button>
  );
  const open = (id) => { setSelId(id); setTab("file"); };

  const list = (
    <>
      <Head eyebrow="Roster" title={<>Members <span>({rows.length})</span></>}>
        <Btn small onClick={() => downloadCSV("members.csv", memberRows(ctx))}><Icon n="download" s={11} /> Export CSV</Btn>
        <Btn variant="primary" onClick={() => setModal("add")}><Icon n="plus" s={11} c="#faede4" /> Add member</Btn>
      </Head>
      <div className="toolbar">
        <label className="search">
          <Icon n="search" s={13} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search members…" aria-label="Search members" />
        </label>
        <select value={typeF} onChange={(e) => setTypeF(e.target.value)} aria-label="Filter by type">
          <option>All</option>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
        <select value={statusF} onChange={(e) => setStatusF(e.target.value)} aria-label="Filter by status">
          {["All", ...MEMBER_STATUSES].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="tw">
        <div className="tbl">
          <div className="trow thead" style={{ "--cols": COLS_MEMBERS }}>
            <span>#</span>{th("name", "Member")}{th("type", "Type")}{th("status", "Status")}{th("works", "Works")}{th("reuses", "Reuses")}{th("earned", "Collected")}<span>Action</span>
          </div>
          {rows.map((m) => (
            <div key={m.id} className="trow" style={{ "--cols": COLS_MEMBERS }}>
              <span className="muted">#{m.number}</span>
              <button className="namecell" onClick={() => open(m.id)}>
                <span className="avatar dark">{initials(m.name)}</span>
                <span className="grow"><b>{m.name}</b><small>{m.platform}{m.founding ? " · Founding" : ""}</small></span>
              </button>
              <span>{m.type}</span>
              <span><Tag variant={toneFor(m.status)}>{m.status}</Tag></span>
              <span>{ctx.worksOf(m.id).length}</span>
              <span className={ctx.reusesOf(m.id) > 15 ? "orange" : undefined}>{ctx.reusesOf(m.id)}</span>
              <span className="gold">{formatEUR(ctx.earned(m.id))}</span>
              <span><Btn small onClick={() => open(m.id)}>Open</Btn></span>
            </div>
          ))}
          {rows.length === 0 && <div className="empty">No members match.</div>}
        </div>
      </div>
    </>
  );

  const detail = sel && (
    <>
      <button className="link back" onClick={() => setSelId(null)}>← Back to members</button>
      <div className="detailhead">
        <span className="avatar xl">{initials(sel.name)}</span>
        <div className="grow">
          <div className="h2">{sel.name}</div>
          <div className="muted">{sel.type} · {sel.platform} / {sel.platform2}</div>
          <div className="tags">
            <Tag variant="ink">#{sel.number}</Tag>
            <Tag variant={toneFor(sel.status)}>{sel.status}</Tag>
            <Tag>{sel.manager}</Tag>
            {sel.founding && <Tag variant="gold">Founding</Tag>}
            {sel.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </div>
        <div className="actions">
          <Btn small onClick={() => setModal("edit")}>Edit</Btn>
          <Btn small variant="danger" onClick={() => setModal("remove")}>Remove</Btn>
        </div>
      </div>
      <div className="tabs">
        {[["file", "Overview"], ["onboarding", "Onboarding"], ["catalogue", "Catalogue"], ["financial", "Financial"]].map(([k, l]) => (
          <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "file" && (
        <>
          <div className="cards">
            <Stat label="Works" value={ctx.worksOf(sel.id).length} />
            <Stat label="Reuses detected" value={ctx.reusesOf(sel.id)} />
            <Stat label="Collected (gross)" value={formatEUR(ctx.earned(sel.id))} />
            <Stat label="Manager" value={sel.manager} />
          </div>
          <KV k="Platforms" v={`${sel.platform} / ${sel.platform2}`} />
          <KV k="Member since" v={sel.joined} />
          <KV k="Tarief" v={tariffText(sel)} />
          {sel.founding && (
            <>
              <KV k="Founding start" v={fmtDate(sel.founding.start)} />
              <KV k="Year one ends" v={fmtDate(foundingEnd(sel.founding.start))} />
              <KV k="Rate last confirmed" v={sel.founding.reviewedAt ? fmtDate(sel.founding.reviewedAt) : "Not yet"} />
            </>
          )}
          {sel.notes && <KV k="Internal notes" v={sel.notes} />}
        </>
      )}

      {tab === "onboarding" && (
        <>
          {ONBOARDING_STEPS.map(([label, day], i) => {
            const done = i < sel.onbDone;
            return (
              <div key={label} className="steprow">
                <span className={`step ${done ? "done" : ""}`}>{done ? "✓" : i + 1}</span>
                <span className="grow">{label}</span>
                <small className="muted">{day}</small>
                {i === sel.onbDone && (
                  <Btn small variant="ghost" onClick={() => ctx.actions.updateMember(sel.id, { onbDone: i + 1 })}>Mark done</Btn>
                )}
              </div>
            );
          })}
          <p className="muted small" style={{ marginTop: 10 }}>{sel.onbDone} of {ONBOARDING_STEPS.length} steps done.</p>
        </>
      )}

      {tab === "catalogue" && (
        <>
          {ctx.worksOf(sel.id).length === 0 && <p className="muted">No works registered yet.</p>}
          {ctx.worksOf(sel.id).map((w) => (
            <div key={w.id} className="listrow static">
              <span className="grow"><b>{w.title}</b><small>{w.platform} · Rights: {w.rights}</small></span>
              {w.reuse > 0 ? <Tag variant="gold">{w.reuse}× reuse</Tag> : <Tag>Active</Tag>}
            </div>
          ))}
          <div style={{ marginTop: 14 }}>
            <Btn variant="ghost" onClick={() => setModal("work")}><Icon n="plus" s={11} c="#db6923" /> Add work</Btn>
          </div>
        </>
      )}

      {tab === "financial" && (() => {
        const mine = ctx.cases.filter((c) => c.memberId === sel.id);
        const collected = mine.filter((c) => c.status === "Collected");
        const gross = sum(collected);
        const net = sum(collected, (c) => ctx.netFor(sel, c));
        return (
          <>
            <KV k="Tarief" v={tariffText(sel)} />
            <div className="cards" style={{ marginTop: 18 }}>
              <Stat label="Collected (gross)" value={formatEUR(gross)} />
              <Stat label="Net payout" value={formatEUR(net)} sub="Per case, at the rate for its soort" />
              <Stat label="Platform fee" value={formatEUR(gross - net)} />
            </div>
            <div className="tw">
              <div className="tbl">
                <div className="trow thead" style={{ "--cols": COLS_FIN }}>
                  <span>Work</span><span>Party</span><span>Soort</span><span>Maker %</span><span>Gross</span><span>Net to member</span><span>Status</span>
                </div>
                {mine.map((c) => (
                  <div key={c.id} className="trow" style={{ "--cols": COLS_FIN }}>
                    <span>{ctx.workById(c.workId)?.title ?? "—"}</span>
                    <span>{c.party}</span>
                    <span>{SOORT_LABEL[c.soort]}</span>
                    <span>{ctx.makerPct(sel, c.soort)}%</span>
                    <span>{formatEUR(c.amount)}</span>
                    <span className="gold">{formatEUR(ctx.netFor(sel, c))}</span>
                    <span><Tag variant={toneFor(c.status)}>{c.status}</Tag></span>
                  </div>
                ))}
                {mine.length === 0 && <div className="empty">No collection cases.</div>}
              </div>
            </div>
          </>
        );
      })()}
    </>
  );

  return (
    <div>
      {sel ? detail : list}

      {modal === "add" && (
        <FormModal
          title="Add new member"
          submitLabel="Add member"
          initial={{ manager: ctx.settings.defaultManager }}
          fields={[
            { key: "name", label: "Full name", placeholder: "e.g. Jordan V." },
            { key: "type", label: "Type / discipline", placeholder: "e.g. Photographer" },
            { key: "platform", label: "Primary platform", placeholder: "e.g. Instagram" },
            { key: "manager", label: "Assign manager", type: "select", options: opts(MANAGERS) },
            { key: "lidsoort", label: "Membership", type: "select", options: LIDSOORT },
            { key: "startdatum", label: "Founding start date (YYYY-MM-DD, Founding only)", placeholder: "e.g. 2026-03-01" },
          ]}
          onSubmit={ctx.actions.addMember}
          onClose={() => setModal(null)}
        />
      )}
      {sel && modal === "edit" && (
        <FormModal
          title={`Edit: ${sel.name}`}
          submitLabel="Save changes"
          initial={{
            status: sel.status, manager: sel.manager, notes: sel.notes,
            makerPct: String(sel.founding?.makerPct ?? ""), confirm: false,
          }}
          fields={[
            { key: "status", label: "Status", type: "select", options: opts(MEMBER_STATUSES) },
            { key: "manager", label: "Manager", type: "select", options: opts(MANAGERS) },
            { key: "notes", label: "Internal notes", type: "textarea" },
            ...(sel.founding ? [
              { key: "makerPct", label: `Founding maker share (%). Default ${TARIFF.founding.startPct}. A changed share counts as reviewed.`, inputMode: "decimal" },
              { key: "confirm", label: "Rate confirmed with the member (sets the review date)", type: "check" },
            ] : []),
          ]}
          onSubmit={(v) => ctx.actions.saveMember(sel.id, v)}
          onClose={() => setModal(null)}
        />
      )}
      {sel && modal === "work" && (
        <FormModal
          title="Add work"
          submitLabel="Add work"
          initial={{ memberId: String(sel.id), platform: sel.platform, rights: "Full" }}
          fields={workFields(ctx.active)}
          onSubmit={ctx.actions.addWork}
          onClose={() => setModal(null)}
        />
      )}
      {sel && modal === "remove" && (
        <Modal
          title="Remove member"
          onClose={() => setModal(null)}
          footer={
            <>
              <Btn onClick={() => setModal(null)}>Cancel</Btn>
              <Btn variant="danger" onClick={() => { ctx.actions.archiveMember(sel.id); setSelId(null); setModal(null); }}>Remove member</Btn>
            </>
          }
        >
          <p>Remove <b>{sel.name}</b> from the roster? Their works and collection cases are archived and no longer shown. Restoring archived records is not built yet.</p>
        </Modal>
      )}
    </div>
  );
}

export function CatalogueView({ ctx }) {
  const [filter, setFilter] = useState("All");
  const [memberF, setMemberF] = useState("All");
  const [modal, setModal] = useState(false);
  const [viewId, setViewId] = useState(null);
  const list = ctx.works.filter(
    (w) =>
      (filter === "All" || (filter === "Reuse" ? w.reuse > 0 : w.reuse === 0)) &&
      (memberF === "All" || String(w.memberId) === memberF)
  );
  const viewing = viewId ? ctx.workById(viewId) : null;
  return (
    <div>
      <Head eyebrow="IP registry" title="Catalogue & rights">
        <Btn variant="primary" onClick={() => setModal(true)}><Icon n="plus" s={11} c="#faede4" /> Register work</Btn>
      </Head>
      <div className="toolbar">
        {["All", "Reuse", "No reuse"].map((t) => (
          <button key={t} className={`chip ${filter === t ? "on" : ""}`} onClick={() => setFilter(t)}>{t}</button>
        ))}
        <select className="ml" value={memberF} onChange={(e) => setMemberF(e.target.value)} aria-label="Filter by member">
          <option value="All">All members</option>
          {ctx.active.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </div>
      <div className="tw">
        <div className="tbl">
          <div className="trow thead" style={{ "--cols": COLS_WORKS }}>
            <span>Work</span><span>Member</span><span>Platform</span><span>Status</span><span>Action</span>
          </div>
          {list.map((w) => (
            <div key={w.id} className="trow" style={{ "--cols": COLS_WORKS }}>
              <span className="grow"><b>{w.title}</b><small>Rights: {w.rights}</small></span>
              <span>{ctx.memberById(w.memberId)?.name}</span>
              <span>{w.platform}</span>
              <span>{w.reuse > 0 ? <Tag variant="gold">{w.reuse}× reuse</Tag> : <Tag>Active</Tag>}</span>
              <span><Btn small onClick={() => setViewId(w.id)}>View</Btn></span>
            </div>
          ))}
          {list.length === 0 && <div className="empty">No works match this filter.</div>}
        </div>
      </div>
      {modal && (
        <FormModal
          title="Register work"
          submitLabel="Register work"
          initial={{ rights: "Full" }}
          fields={workFields(ctx.active)}
          onSubmit={ctx.actions.addWork}
          onClose={() => setModal(false)}
        />
      )}
      {viewing && (
        <Modal title={viewing.title} onClose={() => setViewId(null)} footer={<Btn onClick={() => setViewId(null)}>Close</Btn>}>
          <KV k="Member" v={ctx.memberById(viewing.memberId)?.name} />
          <KV k="Platform" v={viewing.platform} />
          <KV k="Rights" v={viewing.rights} />
          <KV k="Reuses detected" v={viewing.reuse} />
        </Modal>
      )}
    </div>
  );
}

export function LegalView({ ctx }) {
  const [modal, setModal] = useState(false);
  const [viewId, setViewId] = useState(null);
  const doc = ctx.docs.find((d) => d.id === viewId);
  return (
    <div>
      <Head eyebrow="CN Law Finance" title="Legal files">
        <Btn variant="primary" onClick={() => setModal(true)}><Icon n="plus" s={11} c="#faede4" /> New file</Btn>
      </Head>
      <div className="grid2">
        {ctx.docs.map((d) => (
          <div key={d.id} className="card doc">
            <div className="row"><b>{d.title}</b><Tag variant={toneFor(d.status)}>{d.status}</Tag></div>
            <div><Tag>{d.type}</Tag></div>
            <p className="muted italic">{d.notes}</p>
            <div><Btn small onClick={() => setViewId(d.id)}>View</Btn></div>
          </div>
        ))}
      </div>
      {modal && (
        <FormModal
          title="New legal file"
          submitLabel="Create file"
          initial={{ type: "Quick scan", status: "In Progress" }}
          fields={[
            { key: "title", label: "Title", placeholder: "e.g. Quick scan: name" },
            { key: "type", label: "Type", type: "select", options: opts(["Quick scan", "Template", "Contract", "Other"]) },
            { key: "status", label: "Status", type: "select", options: opts(["In Progress", "Complete", "Active"]) },
            { key: "notes", label: "Notes", type: "textarea" },
          ]}
          onSubmit={ctx.actions.addDoc}
          onClose={() => setModal(false)}
        />
      )}
      {doc && (
        <Modal title={doc.title} onClose={() => setViewId(null)} footer={<Btn onClick={() => setViewId(null)}>Close</Btn>}>
          <div className="row"><Tag>{doc.type}</Tag><Tag variant={toneFor(doc.status)}>{doc.status}</Tag></div>
          <p className="italic" style={{ marginTop: 14 }}>{doc.notes}</p>
        </Modal>
      )}
    </div>
  );
}

export function CollectionView({ ctx }) {
  const [modal, setModal] = useState(false);
  const [viewId, setViewId] = useState(null);
  const cs = ctx.cases;
  const collected = cs.filter((c) => c.status === "Collected");
  const open = cs.filter((c) => c.status === "Claimed" || c.status === "In Progress");
  const viewing = cs.find((c) => c.id === viewId);
  const viewingWork = viewing && ctx.workById(viewing.workId);
  return (
    <div>
      <Head eyebrow="Financial" title="Collections">
        <Btn variant="primary" onClick={() => setModal(true)}><Icon n="plus" s={11} c="#faede4" /> New case</Btn>
      </Head>
      <div className="cards">
        <Stat label="Total claimed" value={formatEUR(sum(cs))} sub={`${cs.length} cases`} />
        <Stat label="Collected" value={formatEUR(sum(collected))} sub={`${collected.length} closed`} />
        <Stat label="In progress" value={formatEUR(sum(open))} sub={`${open.length} open`} />
      </div>
      <div className="tw">
        <div className="tbl">
          <div className="trow thead" style={{ "--cols": COLS_CASES }}>
            <span>Work / party</span><span>Member</span><span>Amount</span><span>Soort</span><span>Status</span><span>Actions</span>
          </div>
          {cs.map((c) => {
            const next = nextCaseStatus(c.status);
            return (
              <div key={c.id} className="trow" style={{ "--cols": COLS_CASES }}>
                <span className="grow"><b>{ctx.workById(c.workId)?.title ?? "—"}</b><small>{c.party}</small></span>
                <span>{ctx.memberById(c.memberId)?.name}</span>
                <span className="gold">{formatEUR(c.amount)}</span>
                <span>{SOORT_LABEL[c.soort]}</span>
                <span><Tag variant={toneFor(c.status)}>{c.status}</Tag></span>
                <span className="btnrow">
                  <Btn small onClick={() => setViewId(c.id)}>View</Btn>
                  {next && <Btn small variant="ghost" onClick={() => ctx.actions.advanceCase(c.id)}>→ {next}</Btn>}
                </span>
              </div>
            );
          })}
          {cs.length === 0 && <div className="empty">No cases yet.</div>}
        </div>
      </div>
      {modal && (
        <FormModal title="New collection case" submitLabel="Create case" fields={caseFields(ctx)} onSubmit={ctx.actions.addCase} onClose={() => setModal(false)} />
      )}
      {viewing && (
        <Modal title={viewingWork?.title ?? "Case"} onClose={() => setViewId(null)} footer={<Btn onClick={() => setViewId(null)}>Close</Btn>}>
          <KV k="Member" v={ctx.memberById(viewing.memberId)?.name} />
          <KV k="Third party" v={viewing.party} />
          <KV k="Soort" v={SOORT_LABEL[viewing.soort]} />
          <KV k="Claimed amount" v={formatEUR(viewing.amount)} />
          <KV k="Status" v={viewing.status} />
        </Modal>
      )}
    </div>
  );
}

export function TourView({ ctx }) {
  const [modal, setModal] = useState(false);
  const [viewId, setViewId] = useState(null);
  const show = ctx.shows.find((s) => s.id === viewId);
  const feeText = (s) => (s.fee == null ? "TBD" : formatEUR(s.fee));
  return (
    <div>
      <Head eyebrow="Live & events" title="Tour management">
        <Btn variant="primary" onClick={() => setModal(true)}><Icon n="plus" s={11} c="#faede4" /> Add show</Btn>
      </Head>
      <div className="cards">
        <Stat label="Confirmed" value={ctx.shows.filter((s) => s.status === "Confirmed").length} />
        <Stat label="Rider pending" value={ctx.shows.filter((s) => s.status === "Rider pending").length} />
        <Stat label="Total shows" value={ctx.shows.length} />
      </div>
      <div className="tw">
        <div className="tbl">
          <div className="trow thead" style={{ "--cols": COLS_SHOWS }}>
            <span>Date</span><span>Venue / artist</span><span>Fee</span><span>Manager</span><span>Status</span><span>Action</span>
          </div>
          {ctx.shows.map((s) => (
            <div key={s.id} className="trow" style={{ "--cols": COLS_SHOWS }}>
              <span className="muted italic">{s.date}</span>
              <span className="grow"><b>{s.venue}</b><small>{ctx.memberById(s.memberId)?.name}</small></span>
              <span className="gold">{feeText(s)}</span>
              <span>{s.manager}</span>
              <span><Tag variant={toneFor(s.status)}>{s.status}</Tag></span>
              <span><Btn small onClick={() => setViewId(s.id)}>View</Btn></span>
            </div>
          ))}
        </div>
      </div>
      {modal && (
        <FormModal title="Add show" submitLabel="Add show" initial={{ manager: ctx.settings.defaultManager }} fields={showFields(ctx)} onSubmit={ctx.actions.addShow} onClose={() => setModal(false)} />
      )}
      {show && (
        <Modal title={show.venue} onClose={() => setViewId(null)} footer={<Btn onClick={() => setViewId(null)}>Close</Btn>}>
          <KV k="Date" v={show.date} />
          <KV k="Artist" v={ctx.memberById(show.memberId)?.name} />
          <KV k="Fee" v={feeText(show)} />
          <KV k="Manager" v={show.manager} />
          <KV k="Status" v={show.status} />
        </Modal>
      )}
    </div>
  );
}

export function FirmView({ ctx }) {
  const open = ctx.cases.filter((c) => c.status !== "Collected");
  const notes = {
    "Collections & Lending": `${open.length} open cases, ${formatEUR(sum(open))} under management.`,
    "Better Art": `${ctx.active.length} members, ${ctx.works.length} works registered, ${formatEUR(ctx.collectedTotal)} collected.`,
  };
  return (
    <div>
      <Head eyebrow="Corporate" title="Firm overview" />
      <div className="grid2">
        {firms.map((f) => (
          <div key={f.name} className="card">
            <div className="row"><b>{f.name}</b><Tag variant="brown">Active</Tag></div>
            <div className="eyebrow" style={{ marginTop: 8 }}>{f.desc}</div>
            <p className="muted italic">{notes[f.name] ?? f.note}</p>
          </div>
        ))}
      </div>
      <div className="section">
        <div className="eyebrow">Confirmed tariffs</div>
        <div className="grid2">
          <div className="card">
            <div className="row"><b>Regular Member</b></div>
            <p className="muted italic">
              Collections and payouts: {TARIFF.regular.incasso}% to the member, {100 - TARIFF.regular.incasso}% to Better Art.
              Licence income: {TARIFF.regular.licentie}% / {100 - TARIFF.regular.licentie}%.
            </p>
          </div>
          <div className="card">
            <div className="row"><b>Founding Member</b></div>
            <p className="muted italic">
              {TARIFF.founding.startPct}% to the member on all income (licence, collection and payouts) during year one.
              After year one the rate is agreed with the member and stays until an admin changes it.
              The dashboard shows a notice {FOUNDING_WARNING_DAYS} days before the end of year one.
            </p>
          </div>
          <div className="card">
            <div className="row"><b>Click fee</b></div>
            <p className="muted italic">
              {formatEUR(TARIFF.klikCents)} per click. Regular Member: {TARIFF.klikMakerPct.regular}% to the member, {100 - TARIFF.klikMakerPct.regular}% to Better Art.
              Founding Member: {TARIFF.klikMakerPct.founding}% / {100 - TARIFF.klikMakerPct.founding}%.
              Clicks are added up per period, then split once.
            </p>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="eyebrow">Platform actions</div>
        <div className="actions">
          <Btn variant="primary" onClick={() => downloadCSV("members.csv", memberRows(ctx))}><Icon n="download" s={11} c="#faede4" /> Export member list (CSV)</Btn>
          <Btn onClick={ctx.openSettings}><Icon n="settings" s={11} /> Platform settings</Btn>
        </div>
      </div>
    </div>
  );
}

export function PortalView({ ctx }) {
  const [selId, setSelId] = useState(ctx.active[0]?.id ?? null);
  const [tab, setTab] = useState("works");
  const m = ctx.active.find((x) => x.id === selId) ?? ctx.active[0];
  if (!m) return <div className="empty">No members yet.</div>;

  const mine = ctx.cases.filter((c) => c.memberId === m.id);
  const received = sum(mine.filter((c) => c.status === "Collected"), (c) => ctx.netFor(m, c));
  const expected = sum(mine.filter((c) => c.status !== "Collected"), (c) => ctx.netFor(m, c));

  return (
    <div className="portal">
      <aside className="pl">
        {ctx.active.map((x) => (
          <button key={x.id} className={`plbtn ${x.id === m.id ? "on" : ""}`} onClick={() => setSelId(x.id)}>
            <span className="avatar sm">{initials(x.name)}</span>
            {x.name}
          </button>
        ))}
      </aside>
      <section className="pmain">
        <Head eyebrow="Member portal" title={m.name} sub={`${m.type} · ${m.platform} / ${m.platform2}`} />
        <div className="cards">
          <Stat label="Works" value={ctx.worksOf(m.id).length} />
          <Stat label="Reuses detected" value={ctx.reusesOf(m.id)} />
          <Stat label="Received (net)" value={formatEUR(received)} sub={tariffText(m)} />
          <Stat label="Expected (net)" value={formatEUR(expected)} sub="Claimed or in progress" />
        </div>
        <div className="tabs">
          {[["works", "Works"], ["payouts", "Payouts"], ["onboarding", "Onboarding"]].map(([k, l]) => (
            <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {tab === "works" && (
          <>
            {ctx.worksOf(m.id).map((w) => (
              <div key={w.id} className="listrow static">
                <span className="grow"><b>{w.title}</b><small>{w.platform} · Rights: {w.rights}</small></span>
                {w.reuse > 0 ? <Tag variant="gold">{w.reuse}× reuse</Tag> : <Tag>Active</Tag>}
              </div>
            ))}
          </>
        )}

        {tab === "payouts" && (
          <div className="tw">
            <div className="tbl">
              <div className="trow thead" style={{ "--cols": COLS_PORTAL }}>
                <span>Work</span><span>Soort</span><span>Claimed</span><span>Maker %</span><span>Your share</span><span>Status</span>
              </div>
              {mine.map((c) => (
                <div key={c.id} className="trow" style={{ "--cols": COLS_PORTAL }}>
                  <span>{ctx.workById(c.workId)?.title ?? "—"}</span>
                  <span>{SOORT_LABEL[c.soort]}</span>
                  <span>{formatEUR(c.amount)}</span>
                  <span>{ctx.makerPct(m, c.soort)}%</span>
                  <span className="gold">{formatEUR(ctx.netFor(m, c))}</span>
                  <span><Tag variant={toneFor(c.status)}>{c.status}</Tag></span>
                </div>
              ))}
              {mine.length === 0 && <div className="empty">No payouts yet.</div>}
            </div>
          </div>
        )}

        {tab === "onboarding" && (
          <>
            {ONBOARDING_STEPS.map(([label, day], i) => (
              <div key={label} className="steprow">
                <span className={`step ${i < m.onbDone ? "done" : ""}`}>{i < m.onbDone ? "✓" : i + 1}</span>
                <span className="grow">{label}</span>
                <small className="muted">{day}</small>
              </div>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
