"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_ADMIN_DATA, mergeAdminData, type AdminData } from "@/lib/admin";

interface AdminContextValue {
  isAuthenticated: boolean;
  authLoading: boolean;
  data: AdminData;
  dataLoading: boolean;
  hasUnsavedChanges: boolean;
  lastSavedAt: string | null;
  lastPublishedAt: string | null;
  saving: boolean;
  publishing: boolean;
  login: (password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateData: (patch: Partial<AdminData>) => void;
  setField: <K extends keyof AdminData>(key: K, value: AdminData[K]) => void;
  saveDraft: () => Promise<boolean>;
  publishChanges: () => Promise<boolean>;
  resetData: () => Promise<boolean>;
  refreshData: (mode?: "published" | "draft" | "preview") => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AdminData>(DEFAULT_ADMIN_DATA);
  const [auth, setAuth] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [dataLoading, setDataLoading] = useState<boolean>(true);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [lastPublishedAt, setLastPublishedAt] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [publishing, setPublishing] = useState<boolean>(false);

  const refreshData = useCallback(
    async (mode: "published" | "draft" | "preview" = "published") => {
      setDataLoading(true);
      try {
        const res = await fetch(`/api/cms?mode=${mode}`, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          setData(mergeAdminData(json.data));
          if (mode === "draft" || mode === "preview") {
            setLastSavedAt(json.updatedAt ?? null);
            setLastPublishedAt(json.publishedUpdatedAt ?? null);
          } else {
            setLastPublishedAt(json.updatedAt ?? null);
          }
          setHasUnsavedChanges(false);
        }
      } catch {
        // Fallback to default data if offline
      } finally {
        setDataLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    async function init() {
      let isAuthed = false;
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          isAuthed = Boolean(json.authenticated);
        }
      } catch {
        isAuthed = false;
      }

      if (!active) return;
      setAuth(isAuthed);
      setAuthLoading(false);

      const isCmsRoute =
        typeof window !== "undefined" && window.location.pathname.startsWith("/cms");
      const isPreview =
        typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).get("preview") === "1";

      const mode: "published" | "draft" | "preview" =
        isAuthed && isCmsRoute
          ? "draft"
          : isAuthed && isPreview
            ? "preview"
            : "published";

      await refreshData(mode);
    }
    init();
    return () => {
      active = false;
    };
  }, [refreshData]);

  const login = useCallback(
    async (password: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });
        const json = await res.json();
        if (!res.ok) {
          return { ok: false, error: json.error || "Invalid password" };
        }
        setAuth(true);
        await refreshData("draft");
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error. Please try again." };
      }
    },
    [refreshData]
  );

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setAuth(false);
    }
  }, []);

  const updateData = useCallback((patch: Partial<AdminData>) => {
    setData((prev) => ({ ...prev, ...patch }));
    setHasUnsavedChanges(true);
  }, []);

  const setField = useCallback(
    <K extends keyof AdminData>(key: K, value: AdminData[K]) => {
      setData((prev) => ({ ...prev, [key]: value }));
      setHasUnsavedChanges(true);
    },
    []
  );

  const saveDraft = useCallback(async (): Promise<boolean> => {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "save", data }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      setLastSavedAt(json.updatedAt ?? new Date().toISOString());
      setHasUnsavedChanges(false);
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }, [data]);

  const publishChanges = useCallback(async (): Promise<boolean> => {
    setPublishing(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "publish", data }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      const now = json.updatedAt ?? new Date().toISOString();
      setLastSavedAt(now);
      setLastPublishedAt(now);
      setHasUnsavedChanges(false);
      return true;
    } catch {
      return false;
    } finally {
      setPublishing(false);
    }
  }, [data]);

  const resetData = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      setData(mergeAdminData(json.data));
      setLastSavedAt(json.updatedAt ?? null);
      setHasUnsavedChanges(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  const value: AdminContextValue = {
    isAuthenticated: auth,
    authLoading,
    data,
    dataLoading,
    hasUnsavedChanges,
    lastSavedAt,
    lastPublishedAt,
    saving,
    publishing,
    login,
    logout,
    updateData,
    setField,
    saveDraft,
    publishChanges,
    resetData,
    refreshData,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdminData() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdminData must be used within an AdminProvider");
  }
  return ctx;
}
