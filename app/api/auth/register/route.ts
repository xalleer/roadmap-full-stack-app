import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string; name?: string };
  const email = body.email?.toLowerCase().trim();
  const password = body.password ?? "";

  if (!email || password.length < 8) {
    return NextResponse.json({ error: "Потрібні email і пароль від 8 символів." }, { status: 400 });
  }

  const existingUsers = await prisma.user.count();
  if (existingUsers > 0) {
    return NextResponse.json({ error: "У цього особистого трекера вже є власник." }, { status: 403 });
  }

  const user = await prisma.user.create({
    data: {
      email,
      name: body.name?.trim() || null,
      passwordHash: await hash(password, 12),
    },
  });

  const templates = [
    ["html-css-portfolio", "Портфоліо HTML/CSS", "Семантична адаптивна сторінка з фокусом на accessibility."],
    ["js-algorithms", "Нотатник JavaScript алгоритмів", "Колекція задач, нотаток і benchmark-порівнянь."],
    ["vue-nuxt-app", "Vue/Nuxt навчальний застосунок", "Невеликий app для практики Composition API, Pinia і Nuxt."],
    ["next-dashboard", "Next.js дашборд", "App Router, Server Components, actions і data fetching."],
    ["node-api", "Node/Nest API", "REST API з auth, валідацією, чергами і OpenAPI."],
    ["postgres-prisma", "PostgreSQL + Prisma лабораторія", "Схеми, міграції, індекси, транзакції та seed."],
    ["docker-ci", "Docker + CI пайплайн", "Dockerfile, compose і GitHub Actions pipeline."],
    ["system-design-capstone", "Фінальний system design проєкт", "Фінальний проєкт із monitoring, performance і deployment."],
  ] as const;

  await prisma.project.createMany({
    data: templates.map(([key, title, description]) => ({ userId: user.id, key, title, description })),
  });

  return NextResponse.json({ ok: true });
}
