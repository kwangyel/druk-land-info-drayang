import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 px-6">
      <h1 className="text-center text-3xl font-bold">Druk Land Registry Demo</h1>
      <p className="text-center text-slate-600">
        Use the owner dashboard to generate a sale token, then verify the plot publicly.
      </p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-md bg-slate-900 px-4 py-2 text-white">
          Owner Login
        </Link>
        <Link href="/verify/BH-TRUST-2026" className="rounded-md border border-slate-300 px-4 py-2">
          Buyer Demo (Seeded)
        </Link>
      </div>
    </main>
  );
}
