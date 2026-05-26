import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1580649851649-992b28f56e98?q=80&w=3131&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  // "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=1920&q=80";


export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="Bhutan monastery overlooking misty mountains"
          fill
          priority
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/55 via-stone-950/40 to-stone-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,179,8,0.12),transparent_50%)]" />

        <div className="relative mx-auto flex min-h-[88vh] w-full max-w-6xl flex-col justify-between px-6 py-10 sm:px-10">
          <header className="flex items-center justify-between">
            <p className="text-xs font-medium tracking-[0.35em] text-stone-200 uppercase">
              འབྲུག · Druk Land
            </p>
            <span className="hidden rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs text-stone-100 backdrop-blur-sm sm:inline">
              Demo Registry
            </span>
          </header>

          <div className="max-w-2xl space-y-6 pb-8">
            <h1 className="text-4xl leading-tight font-light tracking-tight text-white sm:text-5xl md:text-6xl">
              Trusted land records for{" "}
              <span className="font-semibold text-amber-200">Bhutan</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-stone-200/90 sm:text-lg">
              A minimalist demo of owner dashboards, on-chain verification, and shareable buyer
              trust certificates — inspired by the clarity of the Himalayas.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-stone-100"
              >
                Owner Login
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/verify/BH-TRUST-2026"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Buyer Demo
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Features — dark */}
      <section className="relative overflow-hidden border-t border-stone-800 bg-stone-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(180,83,9,0.08),transparent_55%)]" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3 sm:gap-6 sm:px-10 sm:py-20">
          {[
            {
              title: "Owner dashboard",
              body: "View lagthrams, plot boundaries, and generate sale tokens in one calm workspace.",
            },
            {
              title: "Buyer verification",
              body: "Share a link. Buyers see masked ownership, maps, and a trust certificate instantly.",
            },
            {
              title: "Ledger-ready demo",
              body: "Simulated on-chain checks and transaction logs — built for pitches, not paperwork.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="space-y-3 rounded-2xl border border-stone-800/80 bg-stone-900/50 p-6 backdrop-blur-sm transition hover:border-amber-900/40 hover:bg-stone-900/80"
            >
              <ShieldCheck className="text-amber-400/90" size={20} strokeWidth={1.5} />
              <h3 className="text-base font-medium text-stone-100">{item.title}</h3>
              <p className="text-sm leading-relaxed text-stone-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-stone-800 bg-stone-950 px-6 py-8 text-center text-xs text-stone-500 sm:px-10">
        Druk Land Registry · Frontend demo · No backend required
      </footer>
    </main>
  );
}
