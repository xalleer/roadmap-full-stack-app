import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { parseSubmissionBody, runModuleReview } from "@/lib/review-service";

export async function POST(request: Request, { params }: { params: Promise<{ conversationId: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: "Потрібен вхід в акаунт." }, { status: 401 });
  }

  const { conversationId } = await params;
  const conversation = await prisma.reviewConversation.findFirst({
    where: { id: conversationId, userId },
  });

  if (!conversation) {
    return NextResponse.json({ error: "Рев'ю не знайдено." }, { status: 404 });
  }

  try {
    const input = parseSubmissionBody({ ...(await request.json()), moduleId: conversation.moduleId });
    const review = await runModuleReview(userId, input, "answer");
    return NextResponse.json(review);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Не вдалося продовжити рев'ю.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
