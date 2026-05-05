"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import TrustCertificate from "@/components/verify/TrustCertificate";
import { useLandContext } from "@/context/LandContext";

const MATRIX_LOG_LINES = [
  "Validating Block...",
  "Verifying Merkle Proof...",
  "Resolving Parcel Token...",
  "Ownership Confirmed.",
];

export default function VerifyTokenPage() {
  const params = useParams<{ token: string }>();
  const { isReady, plots } = useLandContext();
  const token = params.token;
  const plot = plots.find((entry) => entry.token === token && entry.status === "For Sale");

  if (!isReady) {
    return <main className="p-8 text-slate-600">Loading verification...</main>;
  }

  if (!plot) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Token not found</h1>
        <p className="text-slate-600">
          This verification link is invalid or not marked for sale in this browser session.
        </p>
        <Link href="/" className="rounded-md bg-slate-900 px-4 py-2 text-white">
          Return Home
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-4 p-6">
      <TrustCertificate plot={plot} />
      <div className="rounded-xl border border-emerald-900 bg-slate-950 p-4 text-xs text-emerald-400">
        <p className="mb-2 font-semibold text-emerald-300">Verification Stream</p>
        <div className="space-y-1 font-mono">
          {MATRIX_LOG_LINES.map((line) => (
            <p key={line} className="animate-pulse">
              {line}
            </p>
          ))}
        </div>
      </div>
    </main>
  );
}
