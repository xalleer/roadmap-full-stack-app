const technologies = [
  { label: "Next", name: "Next.js", className: "bg-neutral-950 text-white" },
  { label: "TS", name: "TypeScript", className: "bg-[#3178c6] text-white" },
  { label: "TW", name: "Tailwind", className: "bg-[#06b6d4] text-slate-950" },
  { label: "PG", name: "PostgreSQL", className: "bg-[#336791] text-white" },
  { label: "PR", name: "Prisma", className: "bg-[#2d3748] text-white" },
  { label: "AU", name: "NextAuth", className: "bg-[#7c3aed] text-white" },
  { label: "VC", name: "Vercel", className: "bg-black text-white" },
  { label: "DB", name: "Neon/Supabase", className: "bg-[#00e599] text-slate-950" },
] as const;

export function TechStack({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "flex flex-wrap gap-2" : "grid grid-cols-2 gap-3 sm:grid-cols-4"}>
      {technologies.map((tech) => (
        <div
          key={tech.name}
          className={
            compact
              ? "inline-flex min-w-0 items-center gap-2 rounded-full border border-white/10 bg-white/70 px-2.5 py-1 text-xs text-slate-700 shadow-sm backdrop-blur"
              : "min-w-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
          }
        >
          <span
            className={`grid shrink-0 ${compact ? "h-6 w-6 text-[10px]" : "h-9 w-9 text-xs"} place-items-center rounded-lg font-black ${tech.className}`}
          >
            {tech.label}
          </span>
          <span className={compact ? "min-w-0 break-words font-medium" : "mt-2 block min-w-0 break-words text-xs font-semibold leading-snug text-slate-800 sm:text-sm"}>
            {tech.name}
          </span>
        </div>
      ))}
    </div>
  );
}
