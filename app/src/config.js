// Invoerwaarden voor fase 1. Herkomst en status per waarde: docs/fase1-invoer.md.

// Tarieven, bevestigd op 14-12-2026. Alle percentages zijn het deel voor de maker.
export const TARIFF = {
  // Regular Member: uitbetalingen en incasso (72%) en licentie-inkomsten (85%).
  regular: { incasso: 72, licentie: 85 },
  // Founding Member: 90% op alle inkomsten gedurende het eerste jaar, vanaf de startdatum van het lid.
  // Na het eerste jaar blijft het ingestelde percentage staan tot een beheerder het aanpast.
  founding: { startPct: 90 },
  // Klikvergoeding: 15 cent per klik, 90/10 voor alle leden.
  klikCents: 15,
  klikMakerPct: 90,
};

// Vanaf zoveel dagen voor afloop van het eerste Founding-jaar verschijnt een melding op het dashboard.
export const FOUNDING_WARNING_DAYS = 30;

export const SOORTEN = ["incasso", "licentie"];
export const SOORT_LABEL = { incasso: "Collection", licentie: "Licence" };

export const ROLES = [
  "Super Admin",
  "Better Art Manager",
  "CN Law Finance",
  "Collections Staff",
  "Founding Member",
];

// Schermen per rol. AANNAME tot B1 (rollen en rechten) is ingevuld.
export const ACCESS = {
  "Super Admin": ["dashboard", "members", "catalogue", "legal", "collection", "tour", "firm", "portal"],
  "Better Art Manager": ["dashboard", "members", "catalogue", "collection", "tour", "firm", "portal"],
  "CN Law Finance": ["dashboard", "members", "legal", "collection", "firm"],
  "Collections Staff": ["dashboard", "members", "collection"],
  "Founding Member": ["portal"],
};

export const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "members", label: "Members" },
  { id: "catalogue", label: "Catalogue" },
  { id: "legal", label: "Legal" },
  { id: "collection", label: "Collections" },
  { id: "tour", label: "Tour" },
  { id: "firm", label: "Firm" },
];

export const MEMBER_STATUSES = ["Active", "Onboarding", "Monitoring", "Inactive"];
export const CASE_STATUSES = ["Detected", "Claimed", "In Progress", "Collected"];
export const SHOW_STATUSES = ["Prospecting", "Negotiating", "Rider pending", "Confirmed"];
export const RIGHTS = ["Full", "Partial"];
export const MANAGERS = ["Manager A", "Manager B", "Manager C", "Manager D"];

export const ONBOARDING_STEPS = [
  ["Contract signed & gift package", "Day 1"],
  ["Welcome package sent", "Day 2"],
  ["Onboarding call completed", "Day 4"],
  ["Catalogue intake received", "Week 2"],
  ["Legal quick scan", "Week 3"],
  ["Monitoring activated", "Week 4"],
  ["First report sent", "Month 2"],
];

export const nextCaseStatus = (s) => CASE_STATUSES[CASE_STATUSES.indexOf(s) + 1] ?? null;
