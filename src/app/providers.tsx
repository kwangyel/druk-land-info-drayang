"use client";

import { LandProvider } from "@/context/LandContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <LandProvider>{children}</LandProvider>;
}
