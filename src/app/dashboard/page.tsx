"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LandCard from "@/components/land/LandCard";
import { useLandContext } from "@/context/LandContext";

export default function DashboardPage() {
  const router = useRouter();
  const { isReady, user, plots, logout } = useLandContext();

  useEffect(() => {
    if (isReady && !user) {
      router.replace("/login");
    }
  }, [isReady, router, user]);

  if (!isReady || !user) {
    return <main className="p-8 text-sm text-slate-600">Loading dashboard...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">My Lagthrams</h1>
          <p className="text-sm text-slate-600">Signed in as {user.email}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="rounded-md border border-slate-300 px-3 py-2 text-sm">
            Home
          </Link>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white"
          >
            Logout
          </button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {plots.map((plot) => (
          <LandCard key={plot.id} plot={plot} />
        ))}
      </section>
    </main>
  );
}
