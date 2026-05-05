"use client";

import { useMemo, useState } from "react";
import { Copy, Link2 } from "lucide-react";
import { useLandContext } from "@/context/LandContext";
import { generateSaleToken } from "@/lib/token";
import type { LandPlot } from "@/types/land";
import SaleShareCard from "@/components/share/SaleShareCard";

export default function GenerateTokenButton({ plot }: { plot: LandPlot }) {
  const { markPlotForSale } = useLandContext();
  const [modalOpen, setModalOpen] = useState(false);
  const [lastToken, setLastToken] = useState<string | null>(plot.token);

  const token = plot.token ?? lastToken;
  const verifyUrl = useMemo(() => {
    if (!token) return "";
    if (typeof window === "undefined") return `/verify/${token}`;
    return `${window.location.origin}/verify/${token}`;
  }, [token]);

  const handleGenerate = () => {
    const nextToken = generateSaleToken();
    setLastToken(nextToken);
    markPlotForSale(plot.id, nextToken);
    setModalOpen(true);
  };

  return (
    <>
      <button
        onClick={handleGenerate}
        className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
      >
        <Link2 size={16} /> Generate Sale Token
      </button>

      {token && (
        <button
          onClick={() => {
            navigator.clipboard.writeText(verifyUrl);
          }}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm"
        >
          <Copy size={16} /> Copy Verify URL
        </button>
      )}

      {modalOpen && token && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md space-y-4 rounded-xl bg-slate-900 p-5">
            <div>
              <h3 className="text-lg font-semibold text-white">Ready for Facebook</h3>
              <p className="text-sm text-slate-300">Share this verification link in your pitch.</p>
              <p className="mt-2 rounded bg-black/30 p-2 text-xs text-emerald-300">{verifyUrl}</p>
            </div>
            <SaleShareCard plot={{ ...plot, token }} verifyUrl={verifyUrl} />
            <button
              onClick={() => setModalOpen(false)}
              className="w-full rounded-md border border-slate-500 px-3 py-2 text-sm text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
