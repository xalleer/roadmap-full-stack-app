import { prisma } from "@/lib/prisma";

export type DashboardStats = Awaited<ReturnType<typeof getDashboardStats>>;

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export async function logActivity(userId: string) {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  await prisma.activityLog.upsert({
    where: { userId_date: { userId, date: today } },
    update: {},
    create: { userId, date: today },
  });
}

export async function getDashboardStats(userId: string) {
  const [phases, totalModules, completedModules, recentProgress, activityLogs] = await Promise.all([
    prisma.phase.findMany({
      orderBy: { order: "asc" },
      include: {
        modules: {
          orderBy: { order: "asc" },
          include: { progress: { where: { userId } } },
        },
      },
    }),
    prisma.roadmapModule.count(),
    prisma.moduleProgress.count({ where: { userId, status: "passed" } }),
    prisma.moduleProgress.findMany({
      where: { userId, status: "passed", completedAt: { not: null } },
      orderBy: { completedAt: "desc" },
      take: 6,
      include: {
        module: { include: { phase: true } },
      },
    }),
    prisma.activityLog.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 90,
    }),
  ]);

  const phaseStats = phases.map((phase) => {
    const completed = phase.modules.filter((module) => module.progress[0]?.status === "passed").length;

    return {
      id: phase.id,
      order: phase.order,
      title: phase.title,
      total: phase.modules.length,
      completed,
      percent: phase.modules.length ? Math.round((completed / phase.modules.length) * 100) : 0,
    };
  });

  const activePhase = phaseStats.find((phase) => phase.percent < 100) ?? phaseStats.at(-1) ?? null;
  const activityKeys = new Set(activityLogs.map((log) => toDateKey(log.date)));
  let streak = 0;
  const cursor = new Date();
  cursor.setUTCHours(0, 0, 0, 0);

  while (activityKeys.has(toDateKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return {
    totalTopics: totalModules,
    completedTopics: completedModules,
    totalModules,
    completedModules,
    overallPercent: totalModules ? Math.round((completedModules / totalModules) * 100) : 0,
    activePhase,
    phaseStats,
    recentProgress,
    streak,
  };
}
