import { prisma } from "@/lib/prisma";
import { runReviewer, type ReviewerResult } from "@/lib/reviewer";
import { logActivity } from "@/lib/stats";

type SubmissionInput = {
  moduleId: string;
  explanation: string;
  code: string;
  links: string[];
};

function normalizeLinks(value: unknown) {
  if (Array.isArray(value)) {
    return value.map(String).map((item) => item.trim()).filter(Boolean);
  }

  return String(value ?? "")
    .split(/\s+/gu)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseSubmissionBody(body: unknown): SubmissionInput {
  const payload = body as { moduleId?: string; explanation?: string; code?: string; links?: unknown };

  return {
    moduleId: String(payload.moduleId ?? ""),
    explanation: String(payload.explanation ?? "").trim(),
    code: String(payload.code ?? "").trim(),
    links: normalizeLinks(payload.links),
  };
}

export async function runModuleReview(userId: string, input: SubmissionInput, messageKind: "submission" | "answer") {
  if (!input.moduleId) {
    throw new Error("moduleId is required.");
  }

  const module = await prisma.roadmapModule.findUnique({
    where: { id: input.moduleId },
    include: { phase: true },
  });

  if (!module) {
    throw new Error("Module not found.");
  }

  const submission = await prisma.moduleSubmission.upsert({
    where: { userId_moduleId: { userId, moduleId: module.id } },
    update: {
      explanation: input.explanation,
      code: input.code,
      linksJson: input.links,
    },
    create: {
      userId,
      moduleId: module.id,
      explanation: input.explanation,
      code: input.code,
      linksJson: input.links,
    },
  });

  const conversation = await prisma.reviewConversation.upsert({
    where: { userId_moduleId: { userId, moduleId: module.id } },
    update: { status: "open" },
    create: { userId, moduleId: module.id, status: "open" },
  });

  const userContent = JSON.stringify(
    {
      explanation: submission.explanation,
      code: submission.code,
      links: input.links,
    },
    null,
    2,
  );

  await prisma.reviewMessage.create({
    data: {
      conversationId: conversation.id,
      role: "user",
      kind: messageKind,
      content: userContent,
    },
  });

  const history = await prisma.reviewMessage.findMany({
    where: { conversationId: conversation.id },
    orderBy: { createdAt: "asc" },
    take: 20,
  });

  const result = await runReviewer({
    phaseTitle: module.phase.title,
    moduleTitle: module.title,
    moduleDetailMarkdown: module.detailMarkdown,
    explanation: submission.explanation,
    code: submission.code,
    links: input.links,
    history: history.map((item) => ({ role: item.role, kind: item.kind, content: item.content })),
  });

  await persistReviewResult(userId, module.id, conversation.id, result);

  return {
    conversationId: conversation.id,
    result,
  };
}

async function persistReviewResult(userId: string, moduleId: string, conversationId: string, result: ReviewerResult) {
  if (result.responseType === "questions") {
    await prisma.reviewMessage.create({
      data: {
        conversationId,
        role: "assistant",
        kind: "questions",
        content: JSON.stringify(result.questions, null, 2),
      },
    });

    await prisma.reviewConversation.update({
      where: { id: conversationId },
      data: { status: "open", lastScore: null },
    });

    await prisma.moduleProgress.upsert({
      where: { userId_moduleId: { userId, moduleId } },
      update: { status: "in_review" },
      create: { userId, moduleId, status: "in_review" },
    });
    return;
  }

  const moduleScore = result.moduleScore ?? 0;
  const status = moduleScore >= 80 ? "passed" : "needs_work";
  const completedAt = status === "passed" ? new Date() : null;

  await prisma.reviewAssessment.create({
    data: {
      conversationId,
      taskScore: result.taskScore ?? moduleScore,
      moduleScore,
      verdict: result.verdict,
      strengthsJson: result.strengths,
      gapsJson: result.gaps,
      questionsJson: result.questions,
      nextStepsJson: result.nextSteps,
      rawJson: result,
    },
  });

  await prisma.reviewMessage.create({
    data: {
      conversationId,
      role: "assistant",
      kind: "assessment",
      content: JSON.stringify(result, null, 2),
    },
  });

  await prisma.reviewConversation.update({
    where: { id: conversationId },
    data: { status, lastScore: moduleScore },
  });

  await prisma.moduleProgress.upsert({
    where: { userId_moduleId: { userId, moduleId } },
    update: {
      status,
      bestScore: { set: moduleScore },
      completedAt,
    },
    create: {
      userId,
      moduleId,
      status,
      bestScore: moduleScore,
      completedAt,
    },
  });

  await logActivity(userId);
}
