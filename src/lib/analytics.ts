const HIGH_SIGNAL = [
  "hire",
  "hiring",
  "interview",
  "role",
  "position",
  "offer",
  "salary",
  "full time",
  "full-time",
  "contract",
  "opportunity",
  "backend",
  "full stack",
  "engineer",
  "developer",
  "resume",
  "cv",
];

const MEDIUM_SIGNAL = [
  "collaborate",
  "project",
  "freelance",
  "consult",
  "connect",
  "chat",
  "discuss",
  "startup",
  "team",
];

const LOW_SIGNAL = [
  "nice portfolio",
  "great website",
  "love your site",
  "seo",
  "backlink",
  "guest post",
];

export function scoreMessage(name: string, email: string, message: string) {
  const text = `${name} ${email} ${message}`.toLowerCase();
  let score = 30;

  for (const word of HIGH_SIGNAL) {
    if (text.includes(word)) score += 12;
  }
  for (const word of MEDIUM_SIGNAL) {
    if (text.includes(word)) score += 6;
  }
  for (const word of LOW_SIGNAL) {
    if (text.includes(word)) score -= 15;
  }

  if (message.length > 120) score += 8;
  if (message.length < 30) score -= 10;
  if (email.includes("@gmail.com") || email.includes("@outlook.com")) score += 2;

  score = Math.max(0, Math.min(100, score));

  let label: "hot" | "warm" | "cold" | "noise" = "warm";
  if (score >= 75) label = "hot";
  else if (score >= 50) label = "warm";
  else if (score >= 25) label = "cold";
  else label = "noise";

  return { score, label };
}

export function getGeoFromHeaders(headers: Headers) {
  return {
    country:
      headers.get("x-vercel-ip-country") ||
      headers.get("cf-ipcountry") ||
      null,
    city:
      headers.get("x-vercel-ip-city") ||
      headers.get("cf-ipcity") ||
      null,
    region:
      headers.get("x-vercel-ip-country-region") ||
      headers.get("cf-region") ||
      null,
  };
}

export function parseDevice(userAgent: string | null) {
  if (!userAgent) return "unknown";
  const ua = userAgent.toLowerCase();
  if (ua.includes("mobile") || ua.includes("android") || ua.includes("iphone")) {
    return "mobile";
  }
  if (ua.includes("ipad") || ua.includes("tablet")) return "tablet";
  return "desktop";
}

export const SECTIONS = [
  "hero",
  "timeline",
  "projects",
  "system-map",
  "education",
  "contact",
] as const;

export type SectionId = (typeof SECTIONS)[number];
