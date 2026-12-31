import crypto from "crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";

export const SESSION_COOKIE_NAME = "cms_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const SESSION_SECRET =
  process.env.CMS_SESSION_SECRET ||
  crypto
    .createHash("sha256")
    .update(process.env.CMS_ADMIN_PASSWORD || "Sumit@1302-cms-session-key")
    .digest("hex");
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 1000 * 60 * 15; // 15 minutes

// Scrypt-hashed password for "Sumit@1302"
const PASSWORD_SALT = "sumit-portfolio-cms-v1-salt";
const EXPECTED_HASH = crypto
  .scryptSync(process.env.CMS_ADMIN_PASSWORD || "Sumit@1302", PASSWORD_SALT, 64)
  .toString("hex");

export function verifyPassword(password: string): boolean {
  if (!password || typeof password !== "string") return false;
  const derived = crypto.scryptSync(password, PASSWORD_SALT, 64).toString("hex");
  const a = Buffer.from(derived, "hex");
  const b = Buffer.from(EXPECTED_HASH, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const db = getDb();
  const now = Date.now();
  const row = db
    .prepare("SELECT attempts, locked_until FROM login_attempts WHERE ip = ?")
    .get(ip) as { attempts: number; locked_until: number | null } | undefined;

  if (!row) return { allowed: true };
  if (row.locked_until && row.locked_until > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((row.locked_until - now) / 1000),
    };
  }
  return { allowed: true };
}

export function recordFailedAttempt(ip: string): void {
  const db = getDb();
  const now = Date.now();
  const row = db
    .prepare("SELECT attempts, locked_until FROM login_attempts WHERE ip = ?")
    .get(ip) as { attempts: number; locked_until: number | null } | undefined;

  const currentAttempts = row && (!row.locked_until || row.locked_until <= now) ? row.attempts : 0;
  const nextAttempts = currentAttempts + 1;
  const lockedUntil = nextAttempts >= MAX_ATTEMPTS ? now + LOCKOUT_MS : null;

  db.prepare(
    `INSERT INTO login_attempts (ip, attempts, locked_until)
     VALUES (?, ?, ?)
     ON CONFLICT(ip) DO UPDATE SET attempts = excluded.attempts, locked_until = excluded.locked_until`
  ).run(ip, nextAttempts, lockedUntil);
}

export function clearFailedAttempts(ip: string): void {
  const db = getDb();
  db.prepare("DELETE FROM login_attempts WHERE ip = ?").run(ip);
}

export function createSession(): { token: string; expiresAt: number } {
  const expiresAt = Date.now() + SESSION_TTL_MS;
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = Buffer.from(JSON.stringify({ exp: expiresAt, nonce })).toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");
  return { token: `${payload}.${sig}`, expiresAt };
}

export function validateSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { exp?: number };
    return typeof decoded.exp === "number" && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function revokeSessionToken(_token: string | undefined): void {
  // Stateless HMAC cookie is cleared on the client via Set-Cookie maxAge=0
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return validateSessionToken(token);
}
