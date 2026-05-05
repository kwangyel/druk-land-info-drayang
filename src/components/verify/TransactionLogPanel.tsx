import type { LandPlot } from "@/types/land";

export default function TransactionLogPanel({ plot }: { plot: LandPlot }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs text-emerald-300">
      <p className="font-semibold text-emerald-200">Transaction Log</p>
      <pre className="mt-2 overflow-x-auto whitespace-pre-wrap">
{`{
  "plotId": "${plot.plotId}",
  "thramNo": "${plot.thramNo}",
  "minted": "2024-05-10",
  "state": "Marked For Sale",
  "network": "Bhutan-L2-Demo",
  "token": "${plot.token ?? "N/A"}"
}`}
      </pre>
    </div>
  );
}
