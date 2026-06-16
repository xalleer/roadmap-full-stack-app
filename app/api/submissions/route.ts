import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { parseSubmissionBody } from "@/lib/review-service";

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: "Потрібен вхід в акаунт." }, { status: 401 });
  }

  const input = parseSubmissionBody(await request.json());
  if (!input.moduleId) {
    return NextResponse.json({ error: "Потрібен ідентифікатор модуля." }, { status: 400 });
  }

  const module = await prisma.roadmapModule.findUnique({ where: { id: input.moduleId } });
  if (!module) {
    return NextResponse.json({ error: "Модуль не знайдено." }, { status: 404 });
  }

  const submission = await prisma.moduleSubmission.upsert({
    where: { userId_moduleId: { userId, moduleId: input.moduleId } },
    update: {
      explanation: input.explanation,
      code: input.code,
      linksJson: input.links,
    },
    create: {
      userId,
      moduleId: input.moduleId,
      explanation: input.explanation,
      code: input.code,
      linksJson: input.links,
    },
  });

  return NextResponse.json({ submission });
}
