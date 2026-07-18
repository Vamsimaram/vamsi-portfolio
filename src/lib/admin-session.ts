export const ADMIN_COOKIE = "vm_admin";

const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function getSecret() {
  return process.env.ADMIN_PASSWORD ?? "";
}

function toBase64Url(value: string) {
  const bytes = encoder.encode(value);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return decoder.decode(bytes);
}

function bufferToHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(message)
  );
  return bufferToHex(signature);
}

export async function createAdminSessionToken() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const secret = getSecret();

  if (!email || !secret) return null;

  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = toBase64Url(JSON.stringify({ email, exp }));
  const sig = await hmacSha256(secret, payload);

  return `${payload}.${sig}`;
}

export async function verifyAdminSessionToken(token: string | undefined) {
  const secret = getSecret();
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();

  if (!token || !secret || !adminEmail) return false;

  const dotIndex = token.lastIndexOf(".");
  if (dotIndex <= 0) return false;

  const payload = token.slice(0, dotIndex);
  const sig = token.slice(dotIndex + 1);

  try {
    const { email, exp } = JSON.parse(fromBase64Url(payload)) as {
      email?: string;
      exp?: number;
    };

    if (!email || !exp || email !== adminEmail) return false;
    if (Math.floor(Date.now() / 1000) > exp) return false;

    const expected = await hmacSha256(secret, payload);
    return sig === expected;
  } catch {
    return false;
  }
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: MAX_AGE_SECONDS,
    path: "/",
  };
}

export function verifyAdminCredentials(email: string, password: string) {
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) return false;

  return email.toLowerCase() === adminEmail && password === adminPassword;
}
