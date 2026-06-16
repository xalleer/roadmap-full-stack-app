import { RoadmapClient, type RoadmapPhase } from "@/app/components/RoadmapClient";
import { requireUser } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.map(String) : [];
}

export default async function RoadmapPage() {
  const { userId } = await requireUser();
  const phases = await prisma.phase.findMany({
    orderBy: { order: "asc" },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          progress: { where: { userId } },
          submissions: { where: { userId } },
          conversations: {
            where: { userId },
            include: {
              messages: { orderBy: { createdAt: "asc" }, take: 30 },
              assessments: { orderBy: { createdAt: "desc" }, take: 1 },
            },
          },
        },
      },
    },
  });

  const initialPhases: RoadmapPhase[] = phases.map((phase) => ({
    id: phase.id,
    order: phase.order,
    title: phase.title,
    modules: phase.modules.map((module) => ({
      id: module.id,
      order: module.order,
      title: module.title,
      detailMarkdown: module.detailMarkdown,
      status: module.progress[0]?.status ?? "not_started",
      bestScore: module.progress[0]?.bestScore ?? null,
      submission: {
        explanation: module.submissions[0]?.explanation ?? "",
        code: module.submissions[0]?.code ?? "",
        links: stringArray(module.submissions[0]?.linksJson).join("\n"),
      },
      conversation: module.conversations[0]
        ? {
            id: module.conversations[0].id,
            status: module.conversations[0].status,
            lastScore: module.conversations[0].lastScore,
            messages: module.conversations[0].messages.map((message) => ({
              id: message.id,
              role: message.role,
              kind: message.kind,
              content: message.content,
              createdAt: message.createdAt.toISOString(),
            })),
            latestAssessment: module.conversations[0].assessments[0]
              ? {
                  taskScore: module.conversations[0].assessments[0].taskScore,
                  moduleScore: module.conversations[0].assessments[0].moduleScore,
                  verdict: module.conversations[0].assessments[0].verdict,
                  strengths: stringArray(module.conversations[0].assessments[0].strengthsJson),
                  gaps: stringArray(module.conversations[0].assessments[0].gapsJson),
                  questions: stringArray(module.conversations[0].assessments[0].questionsJson),
                  nextSteps: stringArray(module.conversations[0].assessments[0].nextStepsJson),
                }
              : null,
          }
        : null,
    })),
  }));

  return <RoadmapClient initialPhases={initialPhases} />;
}
