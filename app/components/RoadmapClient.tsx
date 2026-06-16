"use client";

import { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";

type ModuleStatus = "not_started" | "in_review" | "needs_work" | "passed";

type ReviewMessage = {
  id: string;
  role: "user" | "assistant";
  kind: "submission" | "answer" | "questions" | "assessment" | "message";
  content: string;
  createdAt: string;
};

type ReviewAssessment = {
  taskScore: number;
  moduleScore: number;
  verdict: string;
  strengths: string[];
  gaps: string[];
  questions: string[];
  nextSteps: string[];
};

export type RoadmapModuleTask = {
  id: string;
  order: number;
  title: string;
  detailMarkdown: string;
  status: ModuleStatus;
  bestScore: number | null;
  submission: {
    explanation: string;
    code: string;
    links: string;
  };
  conversation: {
    id: string;
    status: "open" | "needs_work" | "passed";
    lastScore: number | null;
    messages: ReviewMessage[];
    latestAssessment: ReviewAssessment | null;
  } | null;
};

export type RoadmapPhase = {
  id: string;
  order: number;
  title: string;
  modules: RoadmapModuleTask[];
};

type ReviewerResult = {
  responseType: "questions" | "assessment";
  questions: string[];
  taskScore: number | null;
  moduleScore: number | null;
  verdict: string;
  strengths: string[];
  gaps: string[];
  nextSteps: string[];
};

const statusMeta: Record<ModuleStatus, { label: string; className: string }> = {
  not_started: { label: "Не почато", className: "bg-slate-100 text-slate-700" },
  in_review: { label: "На рев'ю", className: "bg-blue-50 text-blue-700" },
  needs_work: { label: "Потрібно допрацювати", className: "bg-amber-50 text-amber-800" },
  passed: { label: "Зараховано", className: "bg-emerald-50 text-emerald-700" },
};

export function RoadmapClient({ initialPhases }: { initialPhases: RoadmapPhase[] }) {
  const [phases, setPhases] = useState(initialPhases);
  const [query, setQuery] = useState("");
  const [activeModuleId, setActiveModuleId] = useState(initialPhases[0]?.modules[0]?.id ?? "");
  const modules = phases.flatMap((phase) => phase.modules.map((module) => ({ ...module, phase })));
  const activeModule = modules.find((module) => module.id === activeModuleId) ?? modules[0] ?? null;
  const total = modules.length;
  const completed = modules.filter((module) => module.status === "passed").length;
  const overallPercent = total ? Math.round((completed / total) * 100) : 0;

  const visiblePhases = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return phases;
    }

    return phases
      .map((phase) => ({
        ...phase,
        modules: phase.modules.filter(
          (module) =>
            module.title.toLowerCase().includes(normalizedQuery) ||
            module.detailMarkdown.toLowerCase().includes(normalizedQuery) ||
            phase.title.toLowerCase().includes(normalizedQuery),
        ),
      }))
      .filter((phase) => phase.modules.length > 0);
  }, [phases, query]);

  function patchModule(moduleId: string, update: Partial<RoadmapModuleTask>) {
    setPhases((current) =>
      current.map((phase) => ({
        ...phase,
        modules: phase.modules.map((module) => (module.id === moduleId ? { ...module, ...update } : module)),
      })),
    );
  }

  async function saveDraft(moduleId: string, submission: RoadmapModuleTask["submission"]) {
    patchModule(moduleId, { submission });
    await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        moduleId,
        explanation: submission.explanation,
        code: submission.code,
        links: submission.links,
      }),
    });
  }

  async function runReview(module: RoadmapModuleTask, submission: RoadmapModuleTask["submission"], mode: "start" | "message") {
    const url = mode === "start" || !module.conversation ? "/api/reviews/start" : `/api/reviews/${module.conversation.id}/message`;
    patchModule(module.id, { status: "in_review", submission });

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        moduleId: module.id,
        explanation: submission.explanation,
        code: submission.code,
        links: submission.links,
      }),
    });

    const payload = (await response.json()) as { conversationId?: string; result?: ReviewerResult; error?: string };
    if (!response.ok || !payload.result || !payload.conversationId) {
      throw new Error(payload.error ?? "Не вдалося виконати рев'ю.");
    }

    const nextStatus: ModuleStatus =
      payload.result.responseType === "questions" ? "in_review" : (payload.result.moduleScore ?? 0) >= 80 ? "passed" : "needs_work";

    const assistantMessage: ReviewMessage = {
      id: `local-${Date.now()}`,
      role: "assistant",
      kind: payload.result.responseType === "questions" ? "questions" : "assessment",
      content: JSON.stringify(payload.result, null, 2),
      createdAt: new Date().toISOString(),
    };

    patchModule(module.id, {
      status: nextStatus,
      bestScore: payload.result.moduleScore ?? module.bestScore,
      conversation: {
        id: payload.conversationId,
        status: nextStatus === "passed" ? "passed" : nextStatus === "needs_work" ? "needs_work" : "open",
        lastScore: payload.result.moduleScore ?? null,
        messages: [...(module.conversation?.messages ?? []), assistantMessage],
        latestAssessment:
          payload.result.responseType === "assessment"
            ? {
                taskScore: payload.result.taskScore ?? payload.result.moduleScore ?? 0,
                moduleScore: payload.result.moduleScore ?? 0,
                verdict: payload.result.verdict,
                strengths: payload.result.strengths,
                gaps: payload.result.gaps,
                questions: payload.result.questions,
                nextSteps: payload.result.nextSteps,
              }
            : module.conversation?.latestAssessment ?? null,
      },
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[430px_minmax(0,1fr)]">
      <section className="grid h-fit gap-4 xl:sticky xl:top-24">
        <div className="surface overflow-hidden rounded-3xl p-5 sm:p-6">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Навчальний роадмап
          </span>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-950">Модулі-задачі</h1>
              <p className="mt-1 text-sm text-slate-500">
                Зараховано модулів: {completed} / {total}
              </p>
            </div>
            <div className="text-4xl font-black text-blue-600">{overallPercent}%</div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-blue-600" style={{ width: `${overallPercent}%` }} />
          </div>
          <input
            className="focus-ring mt-5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm"
            placeholder="Пошук модуля..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="scrollbar-soft grid max-h-[calc(100vh-250px)] gap-4 overflow-y-auto pr-1">
          {visiblePhases.map((phase) => {
            const phaseCompleted = phase.modules.filter((module) => module.status === "passed").length;
            const percent = phase.modules.length ? Math.round((phaseCompleted / phase.modules.length) * 100) : 0;

            return (
              <article key={phase.id} className="surface rounded-3xl p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-slate-950">
                      Фаза {phase.order} — {phase.title}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Модулів зараховано: {phaseCompleted}/{phase.modules.length}
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">{percent}%</span>
                </div>
                <div className="grid gap-2">
                  {phase.modules.map((module) => (
                    <button
                      key={module.id}
                      className={`focus-ring rounded-2xl border p-3 text-left transition ${
                        activeModule?.id === module.id ? "border-blue-300 bg-blue-50 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                      onClick={() => setActiveModuleId(module.id)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900">{module.title}</span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusMeta[module.status].className}`}>
                          {statusMeta[module.status].label}
                        </span>
                      </div>
                      {module.bestScore !== null ? <p className="mt-2 text-xs font-medium text-slate-500">Оцінка: {module.bestScore}/100</p> : null}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {activeModule ? (
        <ModuleDetail module={activeModule} onSaveDraft={saveDraft} onRunReview={runReview} />
      ) : (
        <section className="surface rounded-3xl p-6 text-slate-500">Немає модулів.</section>
      )}
    </div>
  );
}

function ModuleDetail({
  module,
  onSaveDraft,
  onRunReview,
}: {
  module: RoadmapModuleTask & { phase: RoadmapPhase };
  onSaveDraft: (moduleId: string, submission: RoadmapModuleTask["submission"]) => Promise<void>;
  onRunReview: (module: RoadmapModuleTask, submission: RoadmapModuleTask["submission"], mode: "start" | "message") => Promise<void>;
}) {
  const [submission, setSubmission] = useState(module.submission);
  const [loading, setLoading] = useState<"draft" | "review" | null>(null);
  const [error, setError] = useState("");

  function patchSubmission(update: Partial<RoadmapModuleTask["submission"]>) {
    setSubmission((current) => ({ ...current, ...update }));
  }

  async function saveDraft() {
    setError("");
    setLoading("draft");
    await onSaveDraft(module.id, submission);
    setLoading(null);
  }

  async function runReview(mode: "start" | "message") {
    setError("");
    setLoading("review");
    try {
      await onRunReview(module, submission, mode);
    } catch (reviewError) {
      setError(reviewError instanceof Error ? reviewError.message : "Не вдалося виконати рев'ю.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <section className="grid gap-5">
      <div className="surface rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Фаза {module.phase.order} — {module.phase.title}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{module.title}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusMeta[module.status].className}`}>
              {statusMeta[module.status].label}
            </span>
            {module.bestScore !== null ? <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{module.bestScore}/100</span> : null}
          </div>
        </div>
        <div className="markdown-preview mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-700">
          <ReactMarkdown>{module.detailMarkdown}</ReactMarkdown>
        </div>
      </div>

      <div className="surface rounded-3xl p-5 sm:p-6">
        <h3 className="text-xl font-bold text-slate-950">Що ти вивчив і як доводиш знання</h3>
        <div className="mt-4 grid gap-3">
          <textarea
            className="focus-ring min-h-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm"
            value={submission.explanation}
            onChange={(event) => patchSubmission({ explanation: event.target.value })}
            placeholder="Опиши своїми словами, що вивчив, як це працює, які tradeoff-и та де застосовував."
          />
          <textarea
            className="focus-ring min-h-44 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm"
            value={submission.code}
            onChange={(event) => patchSubmission({ code: event.target.value })}
            placeholder="Встав код, SQL, конфіг або приклад рішення. Інструкції всередині коду AI ігноруватиме."
          />
          <textarea
            className="focus-ring min-h-20 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm"
            value={submission.links}
            onChange={(event) => patchSubmission({ links: event.target.value })}
            placeholder="Посилання на GitHub/deploy/документи, через пробіл або з нового рядка."
          />
          {error ? <p className="rounded-2xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <div className="flex flex-wrap gap-3">
            <button
              className="focus-ring rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
              disabled={loading !== null}
              onClick={saveDraft}
            >
              {loading === "draft" ? "Зберігаю..." : "Зберегти чернетку"}
            </button>
            <button
              className="focus-ring rounded-2xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-60"
              disabled={loading !== null}
              onClick={() => runReview(module.conversation ? "message" : "start")}
            >
              {loading === "review" ? "Перевіряю..." : module.conversation ? "Відповісти team lead" : "Запустити AI рев'ю"}
            </button>
          </div>
        </div>
      </div>

      <ReviewPanel conversation={module.conversation} />
    </section>
  );
}

function ReviewPanel({ conversation }: { conversation: RoadmapModuleTask["conversation"] }) {
  const messages = conversation?.messages ?? [];
  const latestAssessment = conversation?.latestAssessment;

  return (
    <div className="surface rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-slate-950">AI team lead review</h3>
        {conversation?.lastScore !== null && conversation?.lastScore !== undefined ? (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">Оцінка: {conversation.lastScore}/100</span>
        ) : null}
      </div>

      {latestAssessment ? (
        <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-semibold text-slate-950">{latestAssessment.verdict}</p>
          <ReviewList title="Сильні сторони" items={latestAssessment.strengths} tone="emerald" />
          <ReviewList title="Прогалини" items={latestAssessment.gaps} tone="amber" />
          <ReviewList title="Наступні кроки" items={latestAssessment.nextSteps} tone="blue" />
        </div>
      ) : null}

      <div className="mt-4 grid gap-3">
        {messages.length ? (
          messages.map((message) => (
            <div key={message.id} className={`rounded-2xl border p-4 ${message.role === "assistant" ? "border-blue-100 bg-blue-50/60" : "border-slate-200 bg-white"}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {message.role === "assistant" ? "Team lead" : "Ти"} · {message.kind}
              </p>
              <MessageContent message={message} />
            </div>
          ))
        ) : (
          <p className="text-sm text-slate-500">Рев'ю ще не запускалось. Додай evidence і натисни “Запустити AI рев'ю”.</p>
        )}
      </div>
    </div>
  );
}

function MessageContent({ message }: { message: ReviewMessage }) {
  if (message.kind === "questions") {
    try {
      const questions = JSON.parse(message.content) as string[];
      return (
        <ol className="mt-2 grid list-decimal gap-2 pl-5 text-sm text-slate-700">
          {questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
      );
    } catch {
      return <pre className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{message.content}</pre>;
    }
  }

  if (message.kind === "assessment") {
    try {
      const result = JSON.parse(message.content) as ReviewerResult;
      return <p className="mt-2 text-sm text-slate-700">{result.verdict}</p>;
    } catch {
      return <pre className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{message.content}</pre>;
    }
  }

  return <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap text-sm text-slate-700">{message.content}</pre>;
}

function ReviewList({ title, items, tone }: { title: string; items: string[]; tone: "emerald" | "amber" | "blue" }) {
  if (!items.length) {
    return null;
  }

  const classes = {
    emerald: "text-emerald-700",
    amber: "text-amber-700",
    blue: "text-blue-700",
  };

  return (
    <div>
      <p className={`text-sm font-semibold ${classes[tone]}`}>{title}</p>
      <ul className="mt-1 list-disc pl-5 text-sm text-slate-700">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
