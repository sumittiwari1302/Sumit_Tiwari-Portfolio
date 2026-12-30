import crypto from "crypto";
import { cookies } from "next/headers";
import { getDb } from "./db";

export const SESSION_COOKIE_NAME = "cms_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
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
  const db = getDb();
  const token = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;

  // Clean up expired sessions
  db.prepare("DELETE FROM admin_sessions WHERE expires_at < ?").run(now);
  db.prepare(
    "INSERT INTO admin_sessions (token_hash, created_at, expires_at) VALUES (?, ?, ?)"
  ).run(tokenHash, now, expiresAt);

  return { token, expiresAt };
}

export function validateSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const db = getDb();
  const tokenHash = hashToken(token);
  const now = Date.now();
  const row = db
    .prepare("SELECT expires_at FROM admin_sessions WHERE token_hash = ?")
    .get(tokenHash) as { expires_at: number } | undefined;

  if (!row) return false;
  if (row.expires_at < now) {
    db.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").run(tokenHash);
    return false;
  }
  return true;
}

export function revokeSessionToken(token: string | undefined): void {
  if (!token) return;
  const db = getDb();
  const tokenHash = hashToken(token);
  db.prepare("DELETE FROM admin_sessions WHERE token_hash = ?").run(tokenHash);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return validateSessionToken(token);
}
