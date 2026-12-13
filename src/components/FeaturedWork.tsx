import { ArrowUpRight, Github, Lock, Plus } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";

const FeaturedWork = () => {
  return (
    <section id="work" className="bg-paper py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ocean mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-ink leading-[1.08]">
            Production systems &amp;{" "}
            <em className="font-serif italic font-normal text-ocean">
              engineering.
            </em>
          </h2>
          <p className="text-base text-ink-muted max-w-2xl mt-4 leading-relaxed">
            Industrial automation engines, relational ETL pipelines, and
            full-stack applications built to replace manual spreadsheets with
            dependable infrastructure.
          </p>
        </div>

        <div className="space-y-4">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="relative bg-surface border border-[#DCE4DF] p-6 sm:p-8 pl-7 sm:pl-9"
            >
              <div
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-[3px] ${
                  project.accentVariant === "orange" ? "bg-cta" : "bg-ocean"
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  {project.context}
                </span>

                <div className="flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ocean hover:text-cta transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      View Repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                      project.accentVariant === "orange"
                        ? "bg-cta/10 text-[#B94218] border-cta/30"
                        : "bg-card-muted text-ink-muted border-[#C5D0C8]"
                    }`}
                  >
                    {!project.github && (
                      <Lock className="h-3 w-3" aria-hidden="true" />
                    )}
                    {project.status}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-ink mb-3">
                {project.title}
              </h3>

              <div className="inline-block mb-4 px-3 py-1.5 bg-[#E8F3F1] border border-[#C4E0DE] rounded-[4px]">
                <p className="font-mono text-xs text-ocean">{project.impact}</p>
              </div>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-card-muted border border-[#DCE4DF] font-mono text-xs text-ink/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <details className="group mt-6 pt-4 border-t border-[#DCE4DF]">
                <summary className="cursor-pointer list-none inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-medium text-ocean hover:text-cta transition-colors select-none">
                  <Plus
                    className="h-4 w-4 transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                  <span>Architecture &amp; impact breakdown</span>
                </summary>

                <div className="mt-5 grid sm:grid-cols-[160px_1fr] gap-y-3 gap-x-6 text-sm bg-paper border border-[#DCE4DF] p-5">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Challenge
                  </span>
                  <p className="text-ink/85 leading-relaxed">
                    {project.challenge}
                  </p>

                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Architecture
                  </span>
                  <p className="text-ink/85 leading-relaxed">
                    {project.architecture}
                  </p>

                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Measured Impact
                  </span>
                  <p className="text-ocean font-medium leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
              </details>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[#DCE4DF] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">
            Public codebases and academic software work are available on GitHub.
          </p>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-cta transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            github.com/{PROFILE.githubHandle}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;
