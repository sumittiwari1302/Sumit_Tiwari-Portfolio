import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { Pool } from "pg";

const DATA_DIR =
  process.env.VERCEL === "1"
    ? "/tmp/sumit-portfolio-data"
    : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "portfolio.db");

const POSTGRES_URL =
  process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
const USE_POSTGRES = Boolean(POSTGRES_URL);

const REDIS_URL =
  process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const REDIS_TOKEN =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const USE_REDIS = !USE_POSTGRES && Boolean(REDIS_URL && REDIS_TOKEN);

let pgPool: Pool | null = null;
let pgInitialized = false;
let dbInstance: Database.Database | null = null;

async function getPgPool(): Promise<Pool> {
  if (!pgPool) {
    pgPool = new Pool({
      connectionString: POSTGRES_URL,
      ssl:
        process.env.NODE_ENV === "production"
          ? { rejectUnauthorized: false }
          : undefined,
    });
  }
  if (!pgInitialized) {
    await pgPool.query(`
      CREATE TABLE IF NOT EXISTS cms_content (
        id TEXT PRIMARY KEY,
        data TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS media_files (
        id TEXT PRIMARY KEY,
        filename TEXT NOT NULL,
        original_name TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        size INTEGER NOT NULL,
        url TEXT NOT NULL,
        category TEXT NOT NULL DEFAULT 'general',
        created_at TEXT NOT NULL
      );
    `);
    pgInitialized = true;
  }
  return pgPool;
}

export function getDb(): Database.Database {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS cms_content (
      id TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_sessions (
      token_hash TEXT PRIMARY KEY,
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      ip TEXT PRIMARY KEY,
      attempts INTEGER NOT NULL DEFAULT 0,
      locked_until INTEGER
    );

    CREATE TABLE IF NOT EXISTS media_files (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      original_name TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size INTEGER NOT NULL,
      url TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'general',
      created_at TEXT NOT NULL
    );
  `);

  dbInstance = db;
  return db;
}

async function redisCommand<T = unknown>(command: unknown[]): Promise<T | null> {
  const res = await fetch(REDIS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { result?: T };
  return json.result ?? null;
}

export interface MediaRecord {
  id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  category: string;
  created_at: string;
}

export async function getCmsContent(
  kind: "draft" | "published"
): Promise<{ data: string; updated_at: string } | null> {
  if (USE_POSTGRES) {
    const pool = await getPgPool();
    const res = await pool.query<{ data: string; updated_at: string }>(
      "SELECT data, updated_at FROM cms_content WHERE id = $1",
      [kind]
    );
    return res.rows[0] ?? null;
  }

  if (USE_REDIS) {
    const raw = await redisCommand<string>(["GET", `portfolio:cms:${kind}`]);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as { data: string; updated_at: string };
    } catch {
      return null;
    }
  }

  const db = getDb();
  const row = db
    .prepare("SELECT data, updated_at FROM cms_content WHERE id = ?")
    .get(kind) as { data: string; updated_at: string } | undefined;
  return row ?? null;
}

export async function setCmsContent(
  kind: "draft" | "published",
  dataJson: string
): Promise<string> {
  const now = new Date().toISOString();

  if (USE_POSTGRES) {
    const pool = await getPgPool();
    await pool.query(
      `INSERT INTO cms_content (id, data, updated_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = EXCLUDED.updated_at`,
      [kind, dataJson, now]
    );
    return now;
  }

  if (USE_REDIS) {
    const payload = JSON.stringify({ data: dataJson, updated_at: now });
    await redisCommand(["SET", `portfolio:cms:${kind}`, payload]);
    return now;
  }

  const db = getDb();
  db.prepare(
    `INSERT INTO cms_content (id, data, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`
  ).run(kind, dataJson, now);
  return now;
}

export function listMediaFiles(): MediaRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM media_files ORDER BY created_at DESC")
    .all() as MediaRecord[];
}

export function insertMediaFile(record: MediaRecord): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO media_files (id, filename, original_name, mime_type, size, url, category, created_at)
     VALUES (@id, @filename, @original_name, @mime_type, @size, @url, @category, @created_at)`
  ).run(record);
}

export function getMediaFile(id: string): MediaRecord | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM media_files WHERE id = ?").get(id) as
    | MediaRecord
    | undefined;
  return row ?? null;
}

export function deleteMediaFile(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM media_files WHERE id = ?").run(id);
}
