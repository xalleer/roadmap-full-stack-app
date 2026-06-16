import type { Metadata } from "next";
import Link from "next/link";
import { signOut, auth } from "@/auth";
import { TechStack } from "@/app/components/TechStack";
import "./globals.css";

export const metadata: Metadata = {
  title: "Трекер навчання",
  description: "Особистий трекер прогресу fullstack навчання",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();

  return (
    <html lang="uk">
      <body>
        <div className="app-shell">
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/82 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <Link href="/dashboard" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-slate-950/15">
                RT
              </span>
              <span>
                <span className="block text-base font-semibold tracking-tight text-slate-950">Трекер навчання</span>
                <span className="hidden text-xs text-slate-500 sm:block">Особистий fullstack простір</span>
              </span>
            </Link>
            <nav className="flex w-full items-center gap-2 overflow-x-auto text-sm sm:w-auto sm:overflow-visible">
              {session?.user ? (
                <>
                  <Link className="rounded-full px-3 py-2 text-slate-700 hover:bg-slate-100" href="/dashboard">
                    Дашборд
                  </Link>
                  <Link className="rounded-full px-3 py-2 text-slate-700 hover:bg-slate-100" href="/roadmap">
                    Роадмап
                  </Link>
                  <Link className="rounded-full px-3 py-2 text-slate-700 hover:bg-slate-100" href="/projects">
                    Проєкти
                  </Link>
                  <form
                    action={async () => {
                      "use server";
                      await signOut({ redirectTo: "/login" });
                    }}
                  >
                    <button className="focus-ring rounded-full bg-slate-950 px-4 py-2 font-medium text-white shadow-sm hover:bg-slate-800">
                      Вийти
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link className="rounded-full px-3 py-2 text-slate-700 hover:bg-slate-100" href="/login">
                    Увійти
                  </Link>
                  <Link className="rounded-full bg-slate-950 px-4 py-2 font-medium text-white hover:bg-slate-800" href="/register">
                    Реєстрація
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">{children}</main>
        <footer className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white/50 p-4">
            <TechStack compact />
          </div>
        </footer>
        </div>
      </body>
    </html>
  );
}
