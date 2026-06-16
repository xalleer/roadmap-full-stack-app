import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { parseSubmissionBody, runModuleReview } from "@/lib/review-service";

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: "Потрібен вхід в акаунт." }, { status: 401 });
  }

  try {
    const input = parseSubmissionBody(await request.json());
    const review = await runModuleReview(userId, input, "submission");
    return NextResponse.json(review);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Не вдалося запустити рев'ю.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
