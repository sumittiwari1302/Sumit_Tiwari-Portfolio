"use client";

import React, { useState } from "react";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { useAdminData } from "@/context/AdminContext";

export function AdminLogin() {
  const { isAuthenticated, authLoading, login } = useAdminData();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0e11] text-zinc-400">
        <div className="flex items-center gap-3 text-sm">
          <div className="w-4 h-4 rounded-full border-2 border-zinc-600 border-t-white animate-spin" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim() || submitting) return;

    setSubmitting(true);
    setError(null);
    const result = await login(password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error || "Invalid password");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0e11] text-zinc-100 px-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#14161b] p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#ff5a36]/15 border border-[#ff5a36]/30 flex items-center justify-center text-[#ff5a36]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">
              Portfolio CMS
            </h1>
            <p className="text-xs text-zinc-400">
              Protected Admin Portal · Sumit Tiwari
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="cms-password"
              className="block text-xs font-medium text-zinc-400 mb-1.5"
            >
              Admin Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="cms-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                required
                className="w-full rounded-xl border border-zinc-800 bg-[#0d0e11] pl-10 pr-10 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5a36] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || !password.trim()}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#ff5a36] hover:bg-[#ff6d4d] disabled:opacity-50 text-white font-medium py-2.5 text-sm transition-colors cursor-pointer"
          >
            {submitting ? (
              <span>Signing in...</span>
            ) : (
              <>
                <span>Unlock CMS</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500">
          <span>HttpOnly Session · Rate Limited</span>
          <a href="/" className="text-zinc-400 hover:text-white transition-colors">
            ← Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}
