import { PrismaClient, ProjectStatus } from "@prisma/client";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const prisma = new PrismaClient();

const projectTemplates = [
  ["html-css-portfolio", "Портфоліо HTML/CSS", "Семантична адаптивна сторінка з фокусом на accessibility."],
  ["js-algorithms", "Нотатник JavaScript алгоритмів", "Колекція задач, нотаток і benchmark-порівнянь."],
  ["vue-nuxt-app", "Vue/Nuxt навчальний застосунок", "Невеликий app для практики Composition API, Pinia і Nuxt."],
  ["next-dashboard", "Next.js дашборд", "App Router, Server Components, actions і data fetching."],
  ["node-api", "Node/Nest API", "REST API з auth, валідацією, чергами і OpenAPI."],
  ["postgres-prisma", "PostgreSQL + Prisma лабораторія", "Схеми, міграції, індекси, транзакції та seed."],
  ["docker-ci", "Docker + CI пайплайн", "Dockerfile, compose і GitHub Actions pipeline."],
  ["system-design-capstone", "Фінальний system design проєкт", "Фінальний проєкт із monitoring, performance і deployment."],
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanMarkdown(value: string) {
  return value
    .replace(/^\*\s+/u, "")
    .replace(/;$/u, "")
    .replace(/\.$/u, "")
    .replace(/\*\*/gu, "")
    .trim();
}

function topicId(phaseOrder: number, moduleOrder: number, topicOrder: number, title: string) {
  return `phase-${phaseOrder}-module-${moduleOrder}-topic-${topicOrder}-${slugify(title).slice(0, 80)}`;
}

function labelForSection(section: string | null) {
  if (!section) {
    return null;
  }

  const normalized = section.toLowerCase();
  if (normalized.includes("вивчити")) return "Вивчити";
  if (normalized.includes("розуміти")) return "Розуміти";
  if (normalized.includes("практи")) return "Практика";
  if (normalized.includes("розв'язати")) return "Розв'язати";
  if (normalized.includes("результат")) return "Результат";
  if (normalized.includes("після завершення")) return "Мета фази";
  return section;
}

function parseDetailedRoadmap(source: string) {
  const phaseBlocks = source
    .trim()
    .split(/\n(?=# Фаза\s+\d+\s+—)/gu)
    .filter((block) => block.trim().startsWith("# Фаза"));

  return phaseBlocks.map((phaseBlock) => {
    const header = phaseBlock.match(/^# Фаза\s+(\d+)\s+—\s+(.+)$/mu);
    if (!header) {
      throw new Error(`Cannot parse phase header in block: ${phaseBlock.slice(0, 80)}`);
    }

    const order = Number(header[1]);
    const title = header[2].trim();
    const moduleBlocks = phaseBlock
      .split(/\n(?=### Модуль\s+\d+\.\d+\s+—)/gu)
      .slice(1);

    const modules = moduleBlocks.map((moduleBlock, moduleIndex) => {
      const moduleHeader = moduleBlock.match(/^### Модуль\s+\d+\.\d+\s+—\s+(.+)$/mu);
      if (!moduleHeader) {
        throw new Error(`Cannot parse module header in phase ${order}`);
      }

      const moduleTitle = moduleHeader[1].trim();
      const detailMarkdown = moduleBlock
        .replace(/^### Модуль\s+\d+\.\d+\s+—\s+.+$/mu, "")
        .trim();

      return {
        id: `phase-${order}-module-${moduleIndex + 1}-${slugify(moduleTitle)}`,
        order: moduleIndex + 1,
        title: moduleTitle,
        detailMarkdown,
        topics: [],
      };
    });

    return {
      id: `phase-${order}`,
      order,
      title,
      modules,
    };
  });
}

function parseRoadmap() {
  const detailedPath = join(process.cwd(), "new-road.md");
  if (existsSync(detailedPath)) {
    return parseDetailedRoadmap(readFileSync(detailedPath, "utf8"));
  }

  const source = readFileSync(join(process.cwd(), "docs/roadmap-source.md"), "utf8");
  const start = source.indexOf("Фаза 0");
  const endMarker = source.indexOf("## Що треба зробити");
  const end = endMarker === -1 ? source.length : endMarker;
  const roadmap = source.slice(start, end).trim();
  const phaseBlocks = roadmap.split(/\n(?=Фаза \d+)/gu);

  return phaseBlocks.map((block) => {
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    const header = lines[0].match(/^Фаза\s+(\d+)\s+—\s+(.+):$/u);
    if (!header) {
      throw new Error(`Cannot parse phase header: ${lines[0]}`);
    }

    const order = Number(header[1]);
    const title = header[2];
    const modules = lines.slice(1).map((line, moduleIndex) => {
      const match = line.match(/^Модуль\s+"(.+?)":\s+(.+)$/u);
      if (!match) {
        throw new Error(`Cannot parse module line: ${line}`);
      }

      return {
        id: `phase-${order}-module-${moduleIndex + 1}-${slugify(match[1])}`,
        order: moduleIndex + 1,
        title: match[1],
        detailMarkdown: match[2],
        topics: match[2].split(", ").map((titlePart, topicIndex) => {
          const title = titlePart.trim();

          return {
            id: topicId(order, moduleIndex + 1, topicIndex + 1, title),
            order: topicIndex + 1,
            title,
          };
        }),
      };
    });

    return {
      id: `phase-${order}`,
      order,
      title,
      modules,
    };
  });
}

async function main() {
  const phases = parseRoadmap();
  const phaseIds = phases.map((phase) => phase.id);
  const moduleIds = phases.flatMap((phase) => phase.modules.map((module) => module.id));
  const topicIds = phases.flatMap((phase) => phase.modules.flatMap((module) => module.topics.map((topic) => topic.id)));

  await prisma.progress.deleteMany({});
  await prisma.note.deleteMany({});
  if (topicIds.length) {
    await prisma.topic.deleteMany({ where: { id: { notIn: topicIds } } });
  } else {
    await prisma.topic.deleteMany({});
  }
  await prisma.roadmapModule.deleteMany({ where: { id: { notIn: moduleIds } } });
  await prisma.phase.deleteMany({ where: { id: { notIn: phaseIds } } });

  for (const phase of phases) {
    await prisma.phase.upsert({
      where: { id: phase.id },
      update: { order: phase.order, title: phase.title },
      create: { id: phase.id, order: phase.order, title: phase.title },
    });

    for (const module of phase.modules) {
      await prisma.roadmapModule.upsert({
        where: { id: module.id },
        update: { order: module.order, title: module.title, detailMarkdown: module.detailMarkdown, phaseId: phase.id },
        create: { id: module.id, order: module.order, title: module.title, detailMarkdown: module.detailMarkdown, phaseId: phase.id },
      });

      for (const topic of module.topics) {
        await prisma.topic.upsert({
          where: { id: topic.id },
          update: { order: topic.order, title: topic.title, moduleId: module.id },
          create: { id: topic.id, order: topic.order, title: topic.title, moduleId: module.id },
        });
      }
    }
  }

  const ownerEmail = process.env.SEED_USER_EMAIL;
  if (ownerEmail) {
    const user = await prisma.user.findUnique({ where: { email: ownerEmail } });
    if (user) {
      for (const [key, title, description] of projectTemplates) {
        await prisma.project.upsert({
          where: { userId_key: { userId: user.id, key } },
          update: { title, description },
          create: { userId: user.id, key, title, description, status: ProjectStatus.not_started },
        });
      }
    }
  }

  console.log(`Seeded ${phases.length} phases, ${moduleIds.length} modules, ${topicIds.length} topics.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
