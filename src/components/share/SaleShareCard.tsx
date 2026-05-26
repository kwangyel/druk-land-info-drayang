"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import type { LandPlot } from "@/types/land";

interface SaleShareCardProps {
  plot: LandPlot;
  verifyUrl: string;
}

export default function SaleShareCard({ plot, verifyUrl }: SaleShareCardProps) {
  const shareRef = useRef<HTMLDivElement>(null);
  const [downloadState, setDownloadState] = useState<"idle" | "working" | "done">("idle");

  const handleExport = async () => {
    if (!shareRef.current) return;
    setDownloadState("working");
    try {
      const dataUrl = await toPng(shareRef.current, { cacheBust: true });
      const anchor = document.createElement("a");
      anchor.download = `${plot.plotId}-share-card.png`;
      anchor.href = dataUrl;
      anchor.click();
      setDownloadState("done");
    } catch {
      setDownloadState("idle");
    }
  };

  return (
    <div className="space-y-3 rounded-lg border border-white/20 bg-white/10 p-4 text-white">
      <div ref={shareRef} className="rounded-lg bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 p-4">
        <p className="text-sm">Druk Land Trust Certificate</p>
        <p className="mt-2 text-xl font-semibold">{plot.plotId}</p>
        <p className="text-sm opacity-90">{plot.location}</p>
        <div className="mt-3 rounded bg-black/20 p-3 text-sm">
          <p>Verification Link</p>
          <p className="break-all leading-relaxed">{verifyUrl}</p>
        </div>
      </div>
      <button
        onClick={handleExport}
        className="w-full rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900"
      >
        {downloadState === "working"
          ? "Exporting..."
          : downloadState === "done"
            ? "Exported"
            : "Export Share Image"}
      </button>
    </div>
  );
}
