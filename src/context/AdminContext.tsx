"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  loadAdminData,
  saveAdminData,
  setAuthenticated,
  isAuthenticated,
  resetAdminData,
  ADMIN_STORAGE_KEY,
  ADMIN_AUTH_KEY,
  ADMIN_PASSWORD,
  type AdminData,
} from "@/lib/admin";

interface AdminContextValue {
  isAuthenticated: boolean;
  data: AdminData;
  login: (password: string) => void;
  logout: () => void;
  updateData: (patch: Partial<AdminData>) => void;
  setField: <K extends keyof AdminData>(key: K, value: AdminData[K]) => void;
  resetData: () => void;
}

const AdminContext = createContext<AdminContextValue | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AdminData>(() => loadAdminData());
  const [auth, setAuth] = useState<boolean>(isAuthenticated());

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === ADMIN_STORAGE_KEY) {
        try {
          const parsed = JSON.parse(e.newValue ?? "{}") as Partial<AdminData>;
          setData((prev) => ({ ...prev, ...parsed }));
        } catch {
          // Ignore malformed storage events
        }
      }
      if (e.key === ADMIN_AUTH_KEY) {
        setAuth(e.newValue === "true");
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = useCallback(
    (password: string) => {
      if (password === ADMIN_PASSWORD) {
        setAuthenticated(true);
        setAuth(true);
      }
    },
    [],
  );

  const logout = useCallback(() => {
    setAuthenticated(false);
    setAuth(false);
  }, []);

  const updateData = useCallback(
    (patch: Partial<AdminData>) => {
      setData((prev) => {
        const next = { ...prev, ...patch };
        saveAdminData(next);
        return next;
      });
    },
    [],
  );

  const setField = useCallback(
    <K extends keyof AdminData>(key: K, value: AdminData[K]) => {
      setData((prev) => {
        const next = { ...prev, [key]: value };
        saveAdminData(next);
        return next;
      });
    },
    [],
  );

  const resetData = useCallback(() => {
    const next = resetAdminData();
    setData(next);
  }, []);

  const value: AdminContextValue = {
    isAuthenticated: auth,
    data,
    login,
    logout,
    updateData,
    setField,
    resetData,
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
