"use client";

import React, { useState } from "react";
import { useAdminData } from "@/context/AdminContext";
import { ADMIN_PASSWORD } from "@/lib/admin";
import { useRouter, usePathname } from "next/navigation";

export function AdminLogin() {
  const { login, isAuthenticated } = useAdminData();
  const router = useRouter();
  const pathname = usePathname();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);

  // Already unlocked — hide the login card
  if (isAuthenticated) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsUnlocking(true);
    login(password);
    if (password === ADMIN_PASSWORD) {
      setTimeout(() => {
        router.push(pathname.replace("/login", "") || "/cms");
      }, 500);
    } else {
      setIsUnlocking(false);
      setError("Incorrect password. Try the default hint below.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-paper)] text-[var(--color-ink)] px-6">
      <div className="w-full max-w-md rounded-[24px] border border-[var(--color-line)] bg-[var(--color-paper)] p-10 shadow-[0_24px_60px_rgba(36,38,32,0.16)]">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl border border-[var(--color-line)] bg-[#e25531] text-white flex items-center justify-center font-bold text-xl shadow-[0_0_0_8px_rgba(226,85,49,0.25)]">
            ADMIN
          </div>
          <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight">
            Portfolio CMS
          </h2>
          <p className="text-sm text-[var(--color-ink-dim)]">
            Sign in to edit portfolio content live.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl border border-red/50 bg-red/10 text-red text-sm flex items-center gap-2">
            <span className="w-1 h-4 rounded-full bg-red" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-dim)]">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              disabled={isUnlocking}
              className="w-full px-5 py-4 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] text-base placeholder-[var(--color-ink-dim)] focus:outline-none focus:ring-2 focus:ring-[#e25531] focus:border-[#e25531] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isUnlocking}
            className="w-full flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-[#e25531] text-white font-semibold tracking-wider uppercase text-xs hover:bg-[#b53c1f] focus:outline-none focus:ring-2 focus:ring-[#e25531] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_8px_24px_rgba(226,85,49,0.3)]"
          >
            {isUnlocking ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="21" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="6" x2="15.134" y2="1.378" />
                  <line x1="21" y1="18" x2="8.866" y2="22.622" />
                  <line x1="11" y1="21" x2="3" y2="3" />
                  <line x1="3" y1="21" x2="21" y2="3" />
                  <line x1="13" y1="3" x2="11" y2="21" />
                  <line x1="19" y1="9" x2="5" y2="15" />
                  <line x1="19" y1="15" x2="5" y2="9" />
                </svg>
                Unlocking…
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Unlock CMS
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </svg>
              </span>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[var(--color-line)] rounded-[20px] bg-[var(--color-paper-soft)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink-dim)] mb-1">
            Access hint
          </p>
          <p className="text-sm font-mono text-[var(--color-ink)] break-all">
            {ADMIN_PASSWORD}
          </p>
          <p className="text-[10px] text-[var(--color-ink-dim)] mt-1 uppercase tracking-[0.12em]">
            Enter the code above to unlock the CMS editor.
          </p>
        </div>
      </div>
    </div>
  );
}
