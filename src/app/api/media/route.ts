import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteMediaFile,
  getMediaFile,
  insertMediaFile,
  listMediaFiles,
  type MediaRecord,
} from "@/lib/db";

const UPLOAD_DIR =
  process.env.VERCEL === "1"
    ? "/tmp/sumit-portfolio-uploads"
    : path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB
const ALLOWED_MIME_PREFIXES = ["image/", "application/pdf", "video/"];

function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const uploaded = listMediaFiles();

  // Also list built-in public/images for easy selection
  const publicImagesDir = path.join(process.cwd(), "public", "images");
  let builtIn: MediaRecord[] = [];
  if (fs.existsSync(publicImagesDir)) {
    const files = fs.readdirSync(publicImagesDir);
    builtIn = files
      .filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f))
      .map((f) => ({
        id: `builtin-${f}`,
        filename: f,
        original_name: f,
        mime_type: "image/jpeg",
        size: 0,
        url: `/images/${f}`,
        category: "built-in",
        created_at: "",
      }));
  }

  return NextResponse.json({ files: [...uploaded, ...builtIn] });
}

export async function POST(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  ensureUploadDir();

  const formData = await req.formData();
  const file = formData.get("file");
  const category = (formData.get("category") as string) || "general";

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: "File exceeds 15MB limit" }, { status: 400 });
  }

  const isAllowed = ALLOWED_MIME_PREFIXES.some((prefix) =>
    file.type.startsWith(prefix)
  );
  if (!isAllowed) {
    return NextResponse.json(
      { error: "Unsupported file type. Upload images, PDFs, or videos." },
      { status: 400 }
    );
  }

  const ext = path.extname(file.name) || "";
  const safeBase = path
    .basename(file.name, ext)
    .replace(/[^a-zA-Z0-9_-]/g, "-")
    .slice(0, 48);
  const id = crypto.randomUUID();
  const filename = `${safeBase}-${id.slice(0, 8)}${ext}`;
  const destPath = path.join(UPLOAD_DIR, filename);

  const arrayBuffer = await file.arrayBuffer();
  fs.writeFileSync(destPath, Buffer.from(arrayBuffer));

  const record: MediaRecord = {
    id,
    filename,
    original_name: file.name,
    mime_type: file.type,
    size: file.size,
    url: `/uploads/${filename}`,
    category,
    created_at: new Date().toISOString(),
  };

  insertMediaFile(record);
  return NextResponse.json({ file: record }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing file id" }, { status: 400 });
  }

  if (id.startsWith("builtin-")) {
    return NextResponse.json(
      { error: "Built-in repository images cannot be deleted here" },
      { status: 400 }
    );
  }

  const record = getMediaFile(id);
  if (!record) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }

  const filePath = path.join(UPLOAD_DIR, record.filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  deleteMediaFile(id);
  return NextResponse.json({ ok: true });
}
