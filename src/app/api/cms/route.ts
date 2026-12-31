import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsContent, setCmsContent } from "@/lib/db";
import { DEFAULT_ADMIN_DATA, mergeAdminData, type AdminData } from "@/lib/admin";

async function ensureSeeded() {
  let published = await getCmsContent("published");
  let draft = await getCmsContent("draft");
  const defaultJson = JSON.stringify(DEFAULT_ADMIN_DATA);

  if (!published) {
    await setCmsContent("published", defaultJson);
    published = await getCmsContent("published");
  }
  if (!draft) {
    await setCmsContent("draft", published ? published.data : defaultJson);
    draft = await getCmsContent("draft");
  }
  return { published: published!, draft: draft! };
}

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get("mode") || "published";
  const { published, draft } = await ensureSeeded();

  if (mode === "draft" || mode === "preview") {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const parsed = mergeAdminData(JSON.parse(draft.data) as Partial<AdminData>);
    return NextResponse.json({
      data: parsed,
      updatedAt: draft.updated_at,
      publishedUpdatedAt: published.updated_at,
      mode,
    });
  }

  const parsed = mergeAdminData(JSON.parse(published.data) as Partial<AdminData>);
  return NextResponse.json({
    data: parsed,
    updatedAt: published.updated_at,
    mode: "published",
  });
}

export async function PUT(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { data?: Partial<AdminData>; action?: "save" | "publish" | "reset" } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const action = body.action || "save";
  const { draft } = await ensureSeeded();

  if (action === "reset") {
    const defaultJson = JSON.stringify(DEFAULT_ADMIN_DATA);
    const updatedAt = await setCmsContent("draft", defaultJson);
    return NextResponse.json({
      ok: true,
      action: "reset",
      data: DEFAULT_ADMIN_DATA,
      updatedAt,
    });
  }

  const merged = body.data
    ? mergeAdminData(body.data)
    : mergeAdminData(JSON.parse(draft.data) as Partial<AdminData>);
  const json = JSON.stringify(merged);

  if (action === "publish") {
    await setCmsContent("draft", json);
    const updatedAt = await setCmsContent("published", json);
    return NextResponse.json({
      ok: true,
      action: "publish",
      data: merged,
      updatedAt,
    });
  }

  const updatedAt = await setCmsContent("draft", json);
  return NextResponse.json({
    ok: true,
    action: "save",
    data: merged,
    updatedAt,
  });
}
