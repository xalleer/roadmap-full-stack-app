import { ProjectsClient, type ProjectItem } from "@/app/components/ProjectsClient";
import { requireUser } from "@/lib/auth-utils";
import { prisma } from "@/lib/prisma";

export default async function ProjectsPage() {
  const { userId } = await requireUser();
  const projects = await prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });

  const initialProjects: ProjectItem[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    status: project.status,
    githubUrl: project.githubUrl ?? "",
    deployUrl: project.deployUrl ?? "",
    description: project.description ?? "",
  }));

  return <ProjectsClient initialProjects={initialProjects} />;
}
