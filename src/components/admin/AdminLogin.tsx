"use client";

import React, { useState } from "react";
import { useAdminData } from "@/context/AdminContext";
import { useRouter, usePathname } from "next/navigation";

export function AdminLogin() {
  const { login, isAuthenticated } = useAdminData();
  const router = useRouter();
  const pathname = usePathname();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    login(password);
    if (isAuthenticated || password === "Sumit@1302") {
      router.push(pathname.replace("/login", "") || "/cms");
    } else {
      setError("Incorrect password. Try Sumit@1302");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-paper)] text-[var(--color-ink)] px-6">
      <div className="w-full max-w-md rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] p-8 shadow-[0_24px_60px_rgba(36,38,32,0.18)]">
        <div className="mb-6 flex flex-col items-center gap-2">
          <span className="w-10 h-10 rounded-full border border-[var(--color-line)] flex items-center justify-center bg-[var(--color-accent-ink)] text-white">
            ADMIN
          </span>
          <h2 className="font-serif-editorial text-2xl font-semibold tracking-tight">
            Portfolio CMS
          </h2>
          <p className="text-sm text-[var(--color-ink-dim)]">
            Sign in to edit portfolio content live.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-md border border-red/50 bg-red/10 text-red text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[var(--color-ink)]">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="px-4 py-3 rounded-md border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[#e25531]"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-[#e25531] text-white font-medium hover:bg-[#b53c1f] transition-colors"
          >
            Unlock CMS
          </button>
        </form>

        <p className="mt-6 text-[11px] text-[var(--color-ink-dim)] text-center">
          Default password: <span className="font-mono">Sumit@1302</span>
        </p>
      </div>
    </div>
  );
}
