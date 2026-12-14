import { TARIFF, MANAGERS } from "./config.js";

// FICTIEVE testdata. Geen echte makers, partijen, locaties of bedragen.
const MEMBER_SEED = [
  // naam, type, platform, tweede platform, status, manager, tags, onboardingstappen gedaan
  ["Noor Vanderberg", "Content Creator", "Instagram", "TikTok", "Active", "Manager A", ["Lifestyle", "Social"], 7],
  ["Liam Okonkwo", "Drummer & Content Creator", "YouTube", "Instagram", "Active", "Manager A", ["Music", "Drums"], 7],
  ["Sanne Hofstra", "Film Maker", "Vimeo", "YouTube", "Active", "Manager B", ["Film", "Narrative"], 7],
  ["Mateo Lindqvist", "Film Producer", "Vimeo", "LinkedIn", "Active", "Manager A", ["Production", "Film"], 7],
  ["Iris Achterberg", "Photographer", "Instagram", "Behance", "Active", "Manager C", ["Photography", "Portrait"], 7],
  ["Tomas Veenstra", "Photographer", "Instagram", "Vsco", "Active", "Manager C", ["Photography", "Moody"], 7],
  ["Yara Benali", "Visual Artist", "Instagram", "Behance", "Active", "Manager B", ["Visual Art", "Digital"], 7],
  ["Kasper Dijkman", "Videographer", "YouTube", "Vimeo", "Onboarding", "Manager D", ["Video", "Events"], 2],
  ["Leila Haddad", "Animator", "YouTube", "Instagram", "Active", "Manager B", ["Animation", "2D"], 7],
  ["Jarno Mulder", "DJ & Music Producer", "Spotify", "SoundCloud", "Active", "Manager A", ["Music", "DJ"], 7],
  ["Esra Kaya", "Content Creator", "TikTok", "Instagram", "Active", "Manager C", ["Fashion", "Social"], 7],
  ["Bo Lindgren", "Photographer", "Behance", "Instagram", "Monitoring", "Manager D", ["Architecture", "Urban"], 5],
  ["Fenna Roos", "Podcaster & Creator", "Spotify", "YouTube", "Active", "Manager B", ["Podcast", "Culture"], 7],
  ["Dario Costa", "Clipmaker", "YouTube", "TikTok", "Active", "Manager D", ["Clips", "Short Form"], 7],
  ["Mila Janssen", "Content Creator", "Instagram", "TikTok", "Active", "Manager A", ["Beauty", "Lifestyle"], 7],
  ["Oskar Nilsen", "Videographer", "Vimeo", "YouTube", "Onboarding", "Manager C", ["Documentary", "Travel"], 2],
  ["Amina Sow", "Visual Artist", "Behance", "Instagram", "Active", "Manager B", ["Art", "Cultural"], 7],
  ["Ruben Tan", "Photographer", "Instagram", "Flickr", "Active", "Manager D", ["Street", "Urban"], 7],
  ["Zoe Marsh", "Film Director", "Vimeo", "YouTube", "Monitoring", "Manager A", ["Film", "Short Film"], 5],
  ["Eva Lund", "Illustrator", "Dribbble", "Behance", "Active", "Manager C", ["Illustration", "Brand"], 7],
];

// Founding Members (id = volgnummer). Startdatum van het eerste jaar; reviewedAt = laatste bevestiging van het tarief.
const FOUNDING_START = {
  1: "2026-03-01",
  2: "2025-12-30",
  3: "2025-06-01",
  4: "2026-02-15",
  5: "2026-05-10",
  6: "2026-09-01",
};

const JOINED = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

export const members = MEMBER_SEED.map(([name, type, platform, platform2, status, manager, tags, onbDone], i) => {
  const id = i + 1;
  const start = FOUNDING_START[id];
  return {
    id,
    number: String(id).padStart(3, "0"),
    name, type, platform, platform2, status, manager, tags, onbDone,
    joined: `${JOINED[i % 6]} 2025`,
    archived: false,
    notes: "",
    founding: start ? { start, makerPct: TARIFF.founding.startPct, reviewedAt: null } : null,
  };
});

// Werken per lid: 1 tot 3 per lid. Reuses zijn vaste testwaarden.
const TITLES = ["Late Night Sessions", "Rooftops", "Winter Series", "The Last Train", "Neon Concrete", "Portraits of the City", "Brand Film", "Everyday People", "Pulse", "Quiet Hours", "Harbour Light", "Field Notes"];

export const works = [];
members.forEach((m, i) => {
  for (let k = 0; k < 1 + (i % 3); k++) {
    const id = works.length + 1;
    works.push({
      id,
      memberId: m.id,
      title: `${TITLES[(i * 3 + k) % TITLES.length]} (${id})`,
      platform: m.platform,
      rights: k === 1 ? "Partial" : "Full",
      reuse: (i * 7 + k * 3) % 12,
    });
  }
});

// Zaken: [lid-id, partij, bedrag in euro, status, soort]. Het werk wordt het eerste werk van het lid.
// soort: "incasso" (standaard) of "licentie". Welke zaak licentie is, is een aanname (zie docs/fase1-invoer.md).
const CASE_SEED = [
  [1, "Partner A", 340, "Collected", "incasso"],
  [2, "Partner B", 280, "In Progress", "incasso"],
  [3, "Partner C", 420, "Claimed", "licentie"],
  [4, "Partner D", 1200, "In Progress", "incasso"],
  [5, "Partner E", 180, "Collected", "incasso"],
  [6, "Partner F", 950, "Collected", "licentie"],
  [7, "Partner G", 75, "Detected", "incasso"],
  [9, "Partner H", 640, "Collected", "incasso"],
  [10, "Partner I", 2100, "Claimed", "licentie"],
  [11, "Partner J", 310, "In Progress", "incasso"],
  [14, "Partner K", 525, "Collected", "incasso"],
  [18, "Partner L", 88, "Detected", "incasso"],
];

export const cases = CASE_SEED.map(([memberId, party, eur, status, soort], i) => ({
  id: i + 1,
  memberId,
  workId: works.find((w) => w.memberId === memberId).id,
  party,
  amount: eur * 100,
  status,
  soort,
}));

// Fee in centen; null betekent TBD.
export const shows = [
  { id: 1, date: "Jul 8", venue: "Club Example", memberId: 2, fee: 80000, manager: "Manager A", status: "Confirmed" },
  { id: 2, date: "Jul 15", venue: "Venue Nova", memberId: 1, fee: 60000, manager: "Manager B", status: "Rider pending" },
  { id: 3, date: "Jul 22", venue: "Cafe Lumen", memberId: 10, fee: 120000, manager: "Manager A", status: "Negotiating" },
  { id: 4, date: "Aug 3", venue: "Hall 7", memberId: 14, fee: null, manager: "Manager C", status: "Prospecting" },
  { id: 5, date: "Aug 10", venue: "Studio Space", memberId: 2, fee: 50000, manager: "Manager D", status: "Confirmed" },
];

export const docs = [
  { id: 1, title: `Quick scan: ${members[0].name}`, type: "Content Creator", status: "Complete", notes: "IP rights confirmed. Platform monetisation clear." },
  { id: 2, title: `Quick scan: ${members[1].name}`, type: "Drummer & Creator", status: "Complete", notes: "Platform and sync rights confirmed." },
  { id: 3, title: `Quick scan: ${members[2].name}`, type: "Film Maker", status: "In Progress", notes: "Review of co-production agreements pending." },
  { id: 4, title: `Quick scan: ${members[4].name}`, type: "Photographer", status: "Complete", notes: "Portrait and editorial licensing confirmed." },
  { id: 5, title: "Standard Creator Contract", type: "Template", status: "Active", notes: "Used for all new members." },
  { id: 6, title: "Founding Member Agreement", type: "Template", status: "Active", notes: "Founding Members receive 90% of all income during year one. After year one the rate is agreed with the member and stays until an admin changes it." },
];

export const notifications = [
  { id: 1, text: `${members[5].name}: reuses detected this week`, time: "2h ago", tone: "orange" },
  { id: 2, text: `${members[4].name}: monitoring report ready`, time: "4h ago", tone: "gold" },
  { id: 3, text: `${members[7].name}: onboarding contract pending signature`, time: "Yesterday", tone: "orange" },
  { id: 4, text: "A collection case was updated", time: "Yesterday", tone: "muted" },
];

export const feed = [
  { text: `${members[5].name}: new reuses detected`, tag: "Reuse", tone: "orange" },
  { text: `${members[4].name}: monitoring report ready`, tag: "Report", tone: "gold" },
  { text: `${members[7].name}: contract pending`, tag: "Legal", tone: "brown" },
  { text: "Open collection cases in progress", tag: "Collection", tone: "brown" },
];

export const firms = [
  { name: "CN Law Finance", desc: "Legal & financial services", note: "Primary counsel for member contracts." },
  { name: "Collections & Lending", desc: "Debt collection & annuity lending", note: "" },
  { name: "Novitasz", desc: "Real estate management", note: "Portfolio & asset brokerage for firm principals." },
  { name: "Better Art", desc: "IP rights & licence management", note: "" },
];

export const settingsSeed = {
  platformName: "Better Art",
  adminEmail: "beheer@example.com",
  defaultManager: MANAGERS[0],
};
