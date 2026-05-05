"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLandContext } from "@/context/LandContext";

export default function LoginPage() {
  const router = useRouter();
  const { isReady, user, login } = useLandContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && user) {
      router.replace("/dashboard");
    }
  }, [isReady, router, user]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== "123456") {
      setError("Use the demo password: 123456");
      return;
    }
    login(email || "owner@druk.bt");
    router.push("/dashboard");
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6">
      <form onSubmit={handleSubmit} className="w-full space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-semibold">Owner Login</h1>
        <p className="text-sm text-slate-600">Use any email and demo password 123456.</p>

        <label className="block space-y-1 text-sm">
          <span>Email</span>
          <input
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>

        <label className="block space-y-1 text-sm">
          <span>Password</span>
          <input
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button type="submit" className="w-full rounded-md bg-slate-900 px-4 py-2 text-white">
          Continue to Dashboard
        </button>
      </form>
    </main>
  );
}
