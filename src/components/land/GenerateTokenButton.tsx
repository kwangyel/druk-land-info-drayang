"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Copy, Link2 } from "lucide-react";
import { useLandContext } from "@/context/LandContext";
import { generateSaleToken } from "@/lib/token";
import type { LandPlot } from "@/types/land";
import SaleShareCard from "@/components/share/SaleShareCard";

function CopyLinkButton({
  verifyUrl,
  variant = "outline",
}: {
  verifyUrl: string;
  variant?: "outline" | "solid";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(verifyUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const base =
    variant === "solid"
      ? "bg-emerald-600 text-white hover:bg-emerald-500"
      : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${base}`}
    >
      <Copy size={16} />
      {copied ? "Copied!" : "Copy to Clipboard"}
    </button>
  );
}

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

      {token && <CopyLinkButton verifyUrl={verifyUrl} variant="outline" />}

      {modalOpen &&
        token &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[1100] flex items-center justify-center overflow-y-auto bg-black/50 p-4 sm:p-6">
            <div className="relative z-[1101] my-auto w-full max-w-2xl space-y-5 rounded-xl bg-slate-900 p-6 shadow-2xl sm:max-w-3xl sm:p-8">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white">Ready for Facebook</h3>
                <p className="text-sm text-slate-300">Share this verification link in your pitch.</p>

                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Verification link
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                    <p className="min-w-0 flex-1 break-all rounded-lg border border-slate-700 bg-black/30 p-3 font-mono text-sm leading-relaxed text-emerald-300">
                      {verifyUrl}
                    </p>
                    <CopyLinkButton verifyUrl={verifyUrl} variant="solid" />
                  </div>
                </div>
              </div>
              <SaleShareCard plot={{ ...plot, token }} verifyUrl={verifyUrl} />
              <button
                onClick={() => setModalOpen(false)}
                className="w-full rounded-md border border-slate-500 px-3 py-2 text-sm text-white hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
