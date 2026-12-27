import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import activity from "@/data/github-activity.json";

export function GithubActivityStrip() {
  const repos = (activity.recentRepos ?? []).slice(0, 4);
  return (
    <div className="surface-card border border-[var(--glass-border)] rounded-[var(--card-radius)] bg-[var(--glass-bg)] backdrop-blur-md px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 min-w-0">
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold uppercase tracking-wider text-[var(--teal)] shrink-0">
          <GitCommitHorizontal className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Recent Shipping</span>
        </span>
        <span className="font-mono-tech text-xs text-[var(--muted)] shrink-0">
          {activity.pushCount} recent pushes
        </span>
        <div className="flex flex-wrap gap-1.5">
          {repos.map((repo) => {
            const short = repo.replace(/^holy-script\//, "");
            return (
              <a
                key={repo}
                href={`https://github.com/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech text-xs px-2 py-0.5 border border-[var(--grid)] bg-[var(--inset)] hover:border-[var(--flame)] text-[var(--ink)] transition-colors"
              >
                {short}
              </a>
            );
          })}
        </div>
      </div>

      <a
        href="https://github.com/holy-script"
        target="_blank"
        rel="noopener noreferrer"
        className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--flame)] hover:underline inline-flex items-center gap-1 shrink-0"
      >
        <span>@holy-script</span>
        <ArrowUpRight className="w-3 h-3" strokeWidth={1.75} aria-hidden="true" />
      </a>
    </div>
  );
}
