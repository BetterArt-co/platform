// Geld wordt altijd in hele centen gerekend. Weergave gebeurt pas aan het eind.
const eurFormat = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" });

export const formatEUR = (cents) => eurFormat.format(cents / 100);

// Splitst een bruto bedrag in het deel voor de maker (net) en de platformkosten (fee).
// De twee tellen altijd exact op: er verdwijnt geen cent.
export const splitAmount = (cents, pct) => {
  const net = Math.round((cents * pct) / 100);
  return { gross: cents, net, fee: cents - net };
};

// "1.200,50" -> 120050, "1200" -> 120000, "12.5" -> 1250. Ongeldig -> null.
export const parseEuroToCents = (input) => {
  const cleaned = String(input).trim().replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100);
};

// Percentage tussen 0 en 100, ook met komma. Ongeldig -> null.
export const isPct = (input) => {
  const s = String(input).trim().replace(",", ".");
  if (s === "") return null;
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? n : null;
};
