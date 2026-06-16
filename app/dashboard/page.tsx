import Link from "next/link";
import { TechStack } from "@/app/components/TechStack";
import { requireUser } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";
import { getDashboardStats } from "@/lib/stats";

export default async function DashboardPage() {
  const { userId } = await requireUser();
  const [stats, projects] = await Promise.all([
    getDashboardStats(userId),
    prisma.project.findMany({ where: { userId }, select: { status: true } }),
  ]);
  const projectCounts = {
    done: projects.filter((project) => project.status === "done").length,
    inProgress: projects.filter((project) => project.status === "in_progress").length,
    total: projects.length,
  };

  return (
    <div className="grid gap-6">
      <section className="surface overflow-hidden rounded-3xl p-5 sm:p-7">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
              Особистий fullstack простір
            </span>
            <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Тримай роадмап, нотатки і проєкти в одному робочому просторі.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Фокус на прогресі: закривай теми, веди markdown-нотатки, рухай проєкти по канбану і бач активну фазу без зайвого шуму.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="focus-ring rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700" href="/roadmap">
                Продовжити роадмап
              </Link>
              <Link className="focus-ring rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50" href="/projects">
                Відкрити канбан
              </Link>
            </div>
          </div>
          <TechStack />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <Stat label="Загальний прогрес" value={`${stats.overallPercent}%`} tone="blue" />
        <Stat label="Зараховані модулі" value={`${stats.completedModules}/${stats.totalModules}`} tone="emerald" />
        <Stat label="Активна фаза" value={stats.activePhase ? `Фаза ${stats.activePhase.order}` : "-"} tone="violet" />
        <Stat label="Серія днів" value={`${stats.streak} дн.`} tone="amber" />
        <Stat label="Готові проєкти" value={`${projectCounts.done}/${projectCounts.total}`} tone="rose" />
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="surface grid gap-4 rounded-3xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950">Прогрес по фазах</h2>
              <p className="text-sm text-slate-500">Усі фази роадмапу: від CS основ до співбесід.</p>
            </div>
            <Link className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800" href="/roadmap">
              Відкрити роадмап
            </Link>
          </div>
          <div className="grid gap-3">
            {stats.phaseStats.map((phase) => (
              <div key={phase.id} className="rounded-2xl border border-slate-200 bg-white p-3">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-800">
                    Фаза {phase.order} — {phase.title}
                  </span>
                  <span className="text-slate-500">{phase.percent}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${phase.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <section className="surface rounded-3xl p-5">
            <h2 className="text-xl font-semibold text-slate-950">Пульс проєктів</h2>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <MiniStat label="План" value={String(projectCounts.total - projectCounts.inProgress - projectCounts.done)} />
              <MiniStat label="У роботі" value={String(projectCounts.inProgress)} />
              <MiniStat label="Готово" value={String(projectCounts.done)} />
            </div>
            <Link className="mt-4 block rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50" href="/projects">
              Керувати канбаном
            </Link>
          </section>

          <section className="surface rounded-3xl p-5">
            <h2 className="text-xl font-semibold text-slate-950">Останні закриті теми</h2>
            <div className="mt-4 grid gap-3">
              {stats.recentProgress.length ? (
                stats.recentProgress.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-3">
                    <p className="font-medium text-slate-900">{item.module.title}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Фаза {item.module.phase.order} — оцінка {item.bestScore ?? 80}/100
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500">Поки що немає зарахованих модулів.</p>
              )}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "blue" | "emerald" | "violet" | "amber" | "rose" }) {
  const tones = {
    blue: "from-blue-50 text-blue-700",
    emerald: "from-emerald-50 text-emerald-700",
    violet: "from-violet-50 text-violet-700",
    amber: "from-amber-50 text-amber-700",
    rose: "from-rose-50 text-rose-700",
  };

  return (
    <div className={`metric-card rounded-3xl bg-gradient-to-br ${tones[tone]} p-5`}>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-950">{value}</p>
    </div>
  );
}
