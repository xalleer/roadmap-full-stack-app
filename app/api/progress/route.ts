import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/stats";

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: "Потрібен вхід в акаунт." }, { status: 401 });
  }

  const body = (await request.json()) as { topicId?: string; completed?: boolean };
  if (!body.topicId) {
    return NextResponse.json({ error: "Потрібен ідентифікатор теми." }, { status: 400 });
  }

  if (body.completed) {
    const progress = await prisma.progress.upsert({
      where: { userId_topicId: { userId, topicId: body.topicId } },
      update: { completedAt: new Date() },
      create: { userId, topicId: body.topicId },
    });
    await logActivity(userId);
    return NextResponse.json({ progress });
  }

  await prisma.progress.deleteMany({ where: { userId, topicId: body.topicId } });
  await logActivity(userId);
  return NextResponse.json({ progress: null });
}
