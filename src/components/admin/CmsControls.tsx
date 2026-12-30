"use client";

import React, { useRef, useState } from "react";
import { Upload, ArrowUp, ArrowDown, Trash2, Plus, Loader2 } from "lucide-react";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label className="block text-xs font-medium text-zinc-300">{label}</label>
        {hint && <span className="text-[11px] text-zinc-500">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full rounded-lg border border-zinc-800 bg-[#0d0e11] px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#ff5a36] transition-colors";

export const textareaClass =
  "w-full rounded-lg border border-zinc-800 bg-[#0d0e11] px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-[#ff5a36] transition-colors min-h-[84px] resize-y";

export function Card({
  title,
  description,
  action,
  children,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-zinc-800/90 bg-[#14161b] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-zinc-800/80">
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          {description && (
            <p className="text-xs text-zinc-400 mt-0.5">{description}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function ItemToolbar({
  index,
  total,
  onMoveUp,
  onMoveDown,
  onDelete,
  label,
}: {
  index: number;
  total: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
  label?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-zinc-800/70">
      <span className="text-xs font-mono text-zinc-400">
        {label || `#${index + 1}`}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onMoveUp}
          disabled={index === 0}
          title="Move up"
          className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={index === total - 1}
          title="Move down"
          className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          title="Delete item"
          className="p-1.5 rounded-md text-red-400/80 hover:text-red-300 hover:bg-red-500/10 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function AddButton({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/70 hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors cursor-pointer"
    >
      <Plus className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

export function MediaUploadInput({
  label,
  value,
  onChange,
  accept = "image/*",
  category = "general",
  placeholder = "/uploads/...",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  category?: string;
  placeholder?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", category);
      const res = await fetch("/api/media", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Upload failed");
      } else if (json.file?.url) {
        onChange(json.file.url);
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 px-3 py-2 text-xs font-medium text-zinc-100 transition-colors cursor-pointer disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Upload className="w-3.5 h-3.5" />
          )}
          <span>{uploading ? "Uploading" : "Upload"}</span>
        </button>
      </div>
      {error && <p className="text-[11px] text-red-400">{error}</p>}
      {value && accept.startsWith("image") && (
        <div className="mt-2 flex items-center gap-3">
          <img
            src={value}
            alt="Preview"
            className="h-12 w-16 rounded-md object-cover border border-zinc-800 bg-zinc-900"
          />
          <span className="text-[11px] text-zinc-500 truncate">{value}</span>
        </div>
      )}
    </Field>
  );
}

export function reorderList<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}
