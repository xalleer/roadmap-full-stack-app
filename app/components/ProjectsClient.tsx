"use client";

import { FormEvent, useMemo, useState } from "react";

type Status = "not_started" | "in_progress" | "done";

export type ProjectItem = {
  id: string;
  title: string;
  status: Status;
  githubUrl: string;
  deployUrl: string;
  description: string;
};

const statuses: Status[] = ["not_started", "in_progress", "done"];
const statusMeta = {
  not_started: { title: "Не почато", accent: "bg-slate-500", badge: "bg-slate-100 text-slate-700" },
  in_progress: { title: "У роботі", accent: "bg-amber-500", badge: "bg-amber-100 text-amber-800" },
  done: { title: "Готово", accent: "bg-emerald-500", badge: "bg-emerald-100 text-emerald-800" },
} satisfies Record<Status, { title: string; accent: string; badge: string }>;

export function ProjectsClient({ initialProjects }: { initialProjects: ProjectItem[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const groupedProjects = useMemo(
    () =>
      statuses.map((status) => ({
        status,
        projects: projects.filter((project) => project.status === status),
      })),
    [projects],
  );

  async function saveProject(project: ProjectItem) {
    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });

    if (response.ok) {
      const payload = (await response.json()) as { project: ProjectItem };
      setProjects((current) => current.map((item) => (item.id === project.id ? normalizeProject(payload.project) : item)));
    }
  }

  async function addProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();

    if (!title) {
      return;
    }

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        status: "not_started",
        description: form.get("description"),
      }),
    });

    if (response.ok) {
      const payload = (await response.json()) as { project: ProjectItem };
      setProjects((current) => [...current, normalizeProject(payload.project)]);
      event.currentTarget.reset();
    }
  }

  function patchProject(id: string, update: Partial<ProjectItem>) {
    setProjects((current) => current.map((project) => (project.id === id ? { ...project, ...update } : project)));
  }

  return (
    <div className="grid gap-6">
      <section className="surface rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-700">
              Канбан
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">Проєкти</h1>
            <p className="mt-1 text-sm text-slate-500">8 проєктів із роадмапу та твої власні доповнення.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {statuses.map((status) => (
              <div key={status} className="rounded-2xl border border-slate-200 bg-white px-3 py-2">
                <p className="text-xs font-medium text-slate-500">{statusMeta[status].title}</p>
                <p className="text-xl font-bold text-slate-950">{projects.filter((project) => project.status === status).length}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {groupedProjects.map((column) => (
          <div key={column.status} className="surface rounded-3xl p-3 sm:p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${statusMeta[column.status].accent}`} />
                <h2 className="font-bold text-slate-950">{statusMeta[column.status].title}</h2>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusMeta[column.status].badge}`}>
                {column.projects.length}
              </span>
            </div>
            <div className="grid gap-3">
              {column.projects.length ? (
                column.projects.map((project) => (
                  <article key={project.id} className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="grid gap-2">
                      <input
                        className="focus-ring rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-900"
                        value={project.title}
                        onChange={(event) => patchProject(project.id, { title: event.target.value })}
                      />
                      <select
                        className="focus-ring rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                        value={project.status}
                        onChange={(event) => patchProject(project.id, { status: event.target.value as Status })}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {statusMeta[status].title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      className="focus-ring min-h-24 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      placeholder="Опис"
                      value={project.description}
                      onChange={(event) => patchProject(project.id, { description: event.target.value })}
                    />
                    <div className="grid gap-2">
                      <input
                        className="focus-ring rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        placeholder="Посилання на GitHub"
                        value={project.githubUrl}
                        onChange={(event) => patchProject(project.id, { githubUrl: event.target.value })}
                      />
                      <input
                        className="focus-ring rounded-xl border border-slate-200 px-3 py-2 text-sm"
                        placeholder="Посилання на деплой"
                        value={project.deployUrl}
                        onChange={(event) => patchProject(project.id, { deployUrl: event.target.value })}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.githubUrl ? (
                        <a
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub
                        </a>
                      ) : null}
                      {project.deployUrl ? (
                        <a
                          className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                          href={project.deployUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Деплой
                        </a>
                      ) : null}
                      <button
                        className="focus-ring ml-auto rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                        onClick={() => saveProject(project)}
                      >
                        Зберегти
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500">
                  Тут поки немає карток.
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      <form onSubmit={addProject} className="surface grid gap-3 rounded-3xl p-5">
        <h2 className="text-lg font-bold text-slate-950">Додати власний проєкт</h2>
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_2fr_auto]">
          <input className="focus-ring rounded-2xl border border-slate-200 px-3 py-2.5" name="title" placeholder="Назва проєкту" required />
          <textarea className="focus-ring min-h-11 rounded-2xl border border-slate-200 px-3 py-2.5" name="description" placeholder="Опис" />
          <button className="focus-ring rounded-2xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">
            Додати проєкт
          </button>
        </div>
      </form>
    </div>
  );
}

function normalizeProject(project: ProjectItem): ProjectItem {
  return {
    id: project.id,
    title: project.title,
    status: project.status,
    githubUrl: project.githubUrl ?? "",
    deployUrl: project.deployUrl ?? "",
    description: project.description ?? "",
  };
}
