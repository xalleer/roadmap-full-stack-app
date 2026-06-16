import { ProjectStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { logActivity } from "@/lib/stats";

function isStatus(value: unknown): value is ProjectStatus {
  return value === "not_started" || value === "in_progress" || value === "done";
}

export async function POST(request: Request) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return NextResponse.json({ error: "Потрібен вхід в акаунт." }, { status: 401 });
  }

  const body = (await request.json()) as {
    id?: string;
    title?: string;
    status?: ProjectStatus;
    githubUrl?: string;
    deployUrl?: string;
    description?: string;
  };

  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Потрібна назва проєкту." }, { status: 400 });
  }

  const data = {
    title: body.title.trim(),
    status: isStatus(body.status) ? body.status : ProjectStatus.not_started,
    githubUrl: body.githubUrl?.trim() || null,
    deployUrl: body.deployUrl?.trim() || null,
    description: body.description?.trim() || null,
  };

  let project = null;

  if (body.id) {
    const result = await prisma.project.updateMany({ where: { id: body.id, userId }, data });
    if (result.count > 0) {
      project = await prisma.project.findFirst({ where: { id: body.id, userId } });
    }
  } else {
    project = await prisma.project.create({
      data: {
        ...data,
        userId,
        key: `custom-${Date.now()}`,
      },
    });
  }

  if (!project) {
    return NextResponse.json({ error: "Проєкт не знайдено." }, { status: 404 });
  }

  await logActivity(userId);
  return NextResponse.json({ project });
}
