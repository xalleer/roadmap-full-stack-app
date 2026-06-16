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

  const body = (await request.json()) as { topicId?: string; content?: string };
  if (!body.topicId) {
    return NextResponse.json({ error: "Потрібен ідентифікатор теми." }, { status: 400 });
  }

  const note = await prisma.note.upsert({
    where: { userId_topicId: { userId, topicId: body.topicId } },
    update: { content: body.content ?? "" },
    create: { userId, topicId: body.topicId, content: body.content ?? "" },
  });

  await logActivity(userId);
  return NextResponse.json({ note });
}
