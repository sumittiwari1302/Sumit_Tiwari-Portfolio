"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Upload, Trash2, Copy, Check, FileText, Image as ImageIcon, Loader2 } from "lucide-react";
import { Card } from "./CmsControls";

interface MediaItem {
  id: string;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  url: string;
  category: string;
  created_at: string;
}

export function MediaLibraryTab({
  onNotify,
}: {
  onNotify: (msg: string, type?: "ok" | "err") => void;
}) {
  const [files, setFiles] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/media", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setFiles(json.files || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    setUploading(true);
    try {
      for (const file of Array.from(fileList)) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("category", "library");
        const res = await fetch("/api/media", { method: "POST", body: fd });
        if (!res.ok) {
          const json = await res.json();
          onNotify(json.error || `Failed to upload ${file.name}`, "err");
        }
      }
      onNotify("Media uploaded successfully");
      await loadFiles();
    } catch {
      onNotify("Upload failed", "err");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDelete = async (item: MediaItem) => {
    if (item.id.startsWith("builtin-")) return;
    const res = await fetch(`/api/media?id=${encodeURIComponent(item.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onNotify("File deleted");
      setFiles((prev) => prev.filter((f) => f.id !== item.id));
    } else {
      const json = await res.json();
      onNotify(json.error || "Delete failed", "err");
    }
  };

  const handleCopy = (item: MediaItem) => {
    navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    onNotify("Copied URL to clipboard");
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <Card
      title="Media & File Library"
      description="Upload images, project thumbnails, certificates, or PDF resumes. Copy any URL to use it across your portfolio."
      action={
        <div>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*,application/pdf,video/*"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#ff5a36] hover:bg-[#ff6d4d] px-3.5 py-2 text-xs font-medium text-white transition-colors cursor-pointer disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5" />
            )}
            <span>{uploading ? "Uploading..." : "Upload Files"}</span>
          </button>
        </div>
      }
    >
      {loading ? (
        <div className="py-12 text-center text-xs text-zinc-500">
          Loading media library...
        </div>
      ) : files.length === 0 ? (
        <div className="py-12 text-center text-xs text-zinc-500">
          No media files found. Upload your first image or PDF above.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((item) => {
            const isImage =
              item.mime_type.startsWith("image/") ||
              /\.(png|jpe?g|webp|gif|svg)$/i.test(item.url);
            const isBuiltIn = item.id.startsWith("builtin-");
            return (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-800 bg-[#0d0e11] overflow-hidden flex flex-col"
              >
                <div className="h-36 bg-zinc-900 flex items-center justify-center overflow-hidden border-b border-zinc-800">
                  {isImage ? (
                    <img
                      src={item.url}
                      alt={item.original_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-zinc-500">
                      <FileText className="w-8 h-8" />
                      <span className="text-[11px] uppercase">{item.mime_type}</span>
                    </div>
                  )}
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      {isImage ? (
                        <ImageIcon className="w-3 h-3 text-zinc-500 shrink-0" />
                      ) : (
                        <FileText className="w-3 h-3 text-zinc-500 shrink-0" />
                      )}
                      <p className="text-xs font-medium text-zinc-200 truncate">
                        {item.original_name}
                      </p>
                    </div>
                    <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                      {item.url}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/70">
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1 text-[11px] text-zinc-300 hover:text-white cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedId === item.id ? "Copied" : "Copy URL"}</span>
                    </button>
                    {isBuiltIn ? (
                      <span className="text-[10px] text-zinc-600 uppercase">
                        Built-in
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="inline-flex items-center gap-1 text-[11px] text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
