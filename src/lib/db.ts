import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DATA_DIR =
  process.env.VERCEL === "1"
    ? "/tmp/sumit-portfolio-data"
    : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "portfolio.db");

let dbInstance: Database.Database | null = null;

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

export function getCmsContent(kind: "draft" | "published"): { data: string; updated_at: string } | null {
  const db = getDb();
  const row = db
    .prepare("SELECT data, updated_at FROM cms_content WHERE id = ?")
    .get(kind) as { data: string; updated_at: string } | undefined;
  return row ?? null;
}

export function setCmsContent(kind: "draft" | "published", dataJson: string): string {
  const db = getDb();
  const now = new Date().toISOString();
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
  const row = db.prepare("SELECT * FROM media_files WHERE id = ?").get(id) as MediaRecord | undefined;
  return row ?? null;
}

export function deleteMediaFile(id: string): void {
  const db = getDb();
  db.prepare("DELETE FROM media_files WHERE id = ?").run(id);
}
