import { MOCK_PLOTS } from "@/data/mockLand";
import type { DemoUser, LandPlot } from "@/types/land";

const PLOTS_STORAGE_KEY = "druk-land-demo/plots-v2";
const USER_STORAGE_KEY = "druk-land-demo/user";

export function readPlotsFromStorage(): LandPlot[] {
  if (typeof window === "undefined") {
    return MOCK_PLOTS;
  }

  const raw = window.localStorage.getItem(PLOTS_STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(PLOTS_STORAGE_KEY, JSON.stringify(MOCK_PLOTS));
    return MOCK_PLOTS;
  }

  try {
    return JSON.parse(raw) as LandPlot[];
  } catch {
    window.localStorage.setItem(PLOTS_STORAGE_KEY, JSON.stringify(MOCK_PLOTS));
    return MOCK_PLOTS;
  }
}

export function writePlotsToStorage(plots: LandPlot[]) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(PLOTS_STORAGE_KEY, JSON.stringify(plots));
}

export function readUserFromStorage(): DemoUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
}

export function writeUserToStorage(user: DemoUser) {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

export function clearUserFromStorage() {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(USER_STORAGE_KEY);
}
