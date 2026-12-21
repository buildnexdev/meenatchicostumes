const API = `${(import.meta.env.VITE_API_URL || "").replace(/\/$/, "")}/api`;

async function getJson(path) {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export const fetchSite = () => getJson("/site");
export const fetchCollection = (slug) => getJson(`/collections/${slug}`);

export async function sendEnquiry(payload) {
  const res = await fetch(`${API}/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Could not send enquiry");
  return data;
}

export function waLink(phone, text = "Hello Meenatchi Cine Costumes and Makeovers, I would like to enquire about costumes.") {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function mapEmbed(query) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}
