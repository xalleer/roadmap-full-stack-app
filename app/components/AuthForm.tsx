"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { TechStack } from "@/app/components/TechStack";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");

    if (mode === "register") {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name: form.get("name") }),
      });

      if (!response.ok) {
        const payload = (await response.json()) as { error?: string };
        setError(payload.error ?? "Не вдалося зареєструватися.");
        setLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);
    if (result?.error) {
      setError("Неправильний email або пароль.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
      <section className="surface rounded-3xl p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
          Особистий трекер
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          {mode === "login" ? "Повертайся до свого роадмапу." : "Створи акаунт власника."}
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          {mode === "login"
            ? "Продовжуй навчання, оновлюй нотатки й рухай проєкти по канбан-дошці."
            : "Реєстрація навмисно доступна тільки для першого користувача, бо це твій особистий інструмент."}
        </p>
        <div className="mt-6">
          <TechStack />
        </div>
      </section>

      <form onSubmit={onSubmit} className="surface grid gap-4 rounded-3xl p-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">{mode === "login" ? "Вхід" : "Реєстрація"}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {mode === "login" ? "Використай дані власника." : "Можна створити тільки перший акаунт."}
          </p>
        </div>
        {mode === "register" ? (
          <label className="grid gap-1.5 text-sm font-medium text-slate-700">
            Ім'я
            <input className="focus-ring rounded-2xl border border-slate-200 bg-white px-3 py-2.5" name="name" />
          </label>
        ) : null}
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Email
          <input className="focus-ring rounded-2xl border border-slate-200 bg-white px-3 py-2.5" name="email" type="email" required />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Пароль
          <input
            className="focus-ring rounded-2xl border border-slate-200 bg-white px-3 py-2.5"
            name="password"
            type="password"
            minLength={8}
            required
          />
        </label>
        {error ? <p className="rounded-2xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
        <button
          disabled={loading}
          className="focus-ring rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Зачекай..." : mode === "login" ? "Увійти" : "Зареєструватися"}
        </button>
      </form>
    </div>
  );
}
