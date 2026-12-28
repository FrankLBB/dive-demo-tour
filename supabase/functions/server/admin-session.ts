import type { Context, Next } from "npm:hono";

// Signierte Admin-Sitzungen. Der Schlüssel wird aus ADMIN_PASSWORD und dem
// Service-Role-Key abgeleitet: Ein neues Passwort beendet alle Sitzungen.

export const ADMIN_TOKEN_HEADER = "X-Admin-Token";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;
const BASE_PATH = "/make-server-281a395c";

const encoder = new TextEncoder();

async function getKey(): Promise<CryptoKey | null> {
  const password = Deno.env.get("ADMIN_PASSWORD");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!password || !serviceKey) return null;

  const secret = await crypto.subtle.digest(
    "SHA-256",
    encoder.encode(JSON.stringify(["admin-session", serviceKey, password])),
  );
  return crypto.subtle.importKey(
    "raw",
    secret,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

const toHex = (buffer: ArrayBuffer) =>
  [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

const fromHex = (hex: string) =>
  new Uint8Array((hex.match(/../g) ?? []).map((byte) => parseInt(byte, 16)));

/** Vergleicht über HMAC, damit die Antwortzeit nichts über das Passwort verrät. */
export async function isAdminPassword(input: unknown): Promise<boolean> {
  const key = await getKey();
  const password = Deno.env.get("ADMIN_PASSWORD");
  if (!key || !password || typeof input !== "string") return false;
  const expected = await crypto.subtle.sign("HMAC", key, encoder.encode(password));
  return crypto.subtle.verify("HMAC", key, expected, encoder.encode(input));
}

export async function createSessionToken(now = Date.now()): Promise<string> {
  const key = await getKey();
  if (!key) throw new Error("Admin session key is not configured");
  const payload = `v1.${now + SESSION_DURATION_MS}`;
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return `${payload}.${toHex(signature)}`;
}

export async function isValidSessionToken(token: unknown, now = Date.now()): Promise<boolean> {
  if (typeof token !== "string") return false;
  const match = /^(v1\.(\d{1,15}))\.([0-9a-f]{64})$/.exec(token);
  if (!match || Number(match[2]) <= now) return false;
  const key = await getKey();
  if (!key) return false;
  return crypto.subtle.verify("HMAC", key, fromHex(match[3]), encoder.encode(match[1]));
}

// Nur diese Routen sind öffentlich. Alles andere, auch künftige Routen,
// verlangt automatisch eine Admin-Sitzung.
const PUBLIC_ROUTES: Record<string, RegExp> = {
  GET: /^\/(health|homepage|(events|brands|partners|modules)(\/[^/]+)?)$/,
  POST: /^\/(registrations|auth\/login|auth\/verify)$/,
};

export async function requireAdmin(c: Context, next: Next) {
  const path = c.req.path.startsWith(`${BASE_PATH}/`)
    ? c.req.path.slice(BASE_PATH.length)
    : "";
  if (PUBLIC_ROUTES[c.req.method]?.test(path)) return next();
  if (await isValidSessionToken(c.req.header(ADMIN_TOKEN_HEADER))) return next();

  return c.json(
    {
      success: false,
      code: "ADMIN_AUTH_REQUIRED",
      error: "Bitte melden Sie sich als Administrator an.",
    },
    401,
  );
}
