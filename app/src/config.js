// Invoerwaarden voor fase 1. Herkomst en status per waarde: docs/fase1-invoer.md.

// Uitbetaling aan de maker in procenten. AANNAME: 72%, later aan te passen in Instellingen.
export const PAYOUT_PCT = 72;

// Klikvergoeding in centen. AANNAME uit het prototype, nog niet gekoppeld (komt in E3).
export const CLICK_CENTS = 5;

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
