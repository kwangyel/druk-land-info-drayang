import dynamic from "next/dynamic";
import type { LandPlot } from "@/types/land";
import PriceHistoryChart from "@/components/verify/PriceHistoryChart";
import ProximityPanel from "@/components/verify/ProximityPanel";
import TransactionLogPanel from "@/components/verify/TransactionLogPanel";

const PlotMap = dynamic(() => import("@/components/map/PlotMap"), { ssr: false });

function maskOwnerName(name: string) {
  if (name.length < 4) return `${name[0]}***`;
  return `${name[0]}. ${name.slice(2, 6)}***`;
}

export default function TrustCertificate({ plot }: { plot: LandPlot }) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-slate-900">Trust Certificate</h2>
        <span className="animate-pulse rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          On-Chain Verified
        </span>
      </div>

      <div className="grid gap-2 text-sm text-slate-700">
        <p>Plot: {plot.plotId}</p>
        <p>Location: {plot.location}</p>
        <p>Owner: {maskOwnerName(plot.ownerName)}</p>
        <p>Status: {plot.status}</p>
      </div>

      <div className="relative z-0 h-64 overflow-hidden rounded-xl">
        <PlotMap coordinates={plot.coordinates} className="h-full w-full" tilt />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PriceHistoryChart data={plot.priceHistory} />
        <ProximityPanel amenities={plot.amenities} />
      </div>

      <TransactionLogPanel plot={plot} />
    </section>
  );
}
