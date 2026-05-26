import dynamic from "next/dynamic";
import type { LandPlot } from "@/types/land";
import GenerateTokenButton from "@/components/land/GenerateTokenButton";

const PlotMap = dynamic(() => import("@/components/map/PlotMap"), {
  ssr: false,
});

export default function LandCard({ plot }: { plot: LandPlot }) {
  return (
    <article className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{plot.plotId}</h3>
          <p className="text-sm text-slate-600">Thram #{plot.thramNo}</p>
        </div>
        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
          Verified on Ledger
        </span>
      </div>

      <div className="relative z-0 h-44 overflow-hidden rounded-lg">
        <PlotMap coordinates={plot.coordinates} className="h-full w-full" />
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <p className="text-slate-600">Owner: {plot.ownerName}</p>
        <p className="text-slate-600">Area: {plot.area}</p>
        <p className="text-slate-600">Location: {plot.location}</p>
        <p className="font-medium text-slate-800">Status: {plot.status}</p>
      </div>

      <div className="rounded-md bg-slate-100 p-2 text-xs text-slate-600">
        Security Protocol: This registry is secured via an Ethereum-compatible Layer 2 (not NDI-dependent).
      </div>

      <div className="flex flex-wrap gap-2">
        <GenerateTokenButton plot={plot} />
      </div>
    </article>
  );
}
