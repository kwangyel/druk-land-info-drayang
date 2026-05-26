"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { DemoUser, LandPlot } from "@/types/land";
import {
  clearUserFromStorage,
  readPlotsFromStorage,
  readUserFromStorage,
  writePlotsToStorage,
  writeUserToStorage,
} from "@/lib/storage";

interface LandContextValue {
  isReady: boolean;
  plots: LandPlot[];
  user: DemoUser | null;
  login: (email: string) => void;
  logout: () => void;
  markPlotForSale: (plotId: string, token: string) => void;
}

const LandContext = createContext<LandContextValue | undefined>(undefined);

export function LandProvider({ children }: { children: React.ReactNode }) {
  const [plots, setPlots] = useState<LandPlot[]>([]);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setPlots(readPlotsFromStorage());
    setUser(readUserFromStorage());
    setIsReady(true);
  }, []);

  const value = useMemo<LandContextValue>(() => {
    return {
      isReady,
      plots,
      user,
      login: (email) => {
        const nextUser: DemoUser = { email, role: "owner" };
        setUser(nextUser);
        writeUserToStorage(nextUser);
      },
      logout: () => {
        setUser(null);
        clearUserFromStorage();
      },
      markPlotForSale: (plotId, token) => {
        setPlots((prev) => {
          const next = prev.map((plot) =>
            plot.id === plotId ? { ...plot, status: "For Sale" as const, token } : plot,
          );
          writePlotsToStorage(next);
          return next;
        });
      },
    };
  }, [isReady, plots, user]);

  return <LandContext.Provider value={value}>{children}</LandContext.Provider>;
}

export function useLandContext() {
  const ctx = useContext(LandContext);
  if (!ctx) {
    throw new Error("useLandContext must be used inside LandProvider");
  }
  return ctx;
}
