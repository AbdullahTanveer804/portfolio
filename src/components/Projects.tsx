import { ArrowUpRight, Github, Lock } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 bg-background border-b border-border/60"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Production Systems & Engineering
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Industrial automation tools, ETL pipelines, and full-stack software
            built to replace manual spreadsheets with reliable data
            infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="group rounded-xl border border-border bg-card p-6 flex flex-col justify-between transition-colors hover:border-primary/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.context}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                      project.github
                        ? "bg-accent/10 text-accent border-accent/25"
                        : "bg-secondary text-muted-foreground border-border"
                    }`}
                  >
                    {!project.github && (
                      <Lock className="h-3 w-3" aria-hidden="true" />
                    )}
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <div className="mb-4 px-3 py-2 rounded-md bg-primary/5 border border-primary/20">
                  <p className="font-mono text-xs text-primary">
                    {project.impact}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-secondary/70 border border-border/80 text-xs font-mono text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <div className="pt-2 border-t border-border/60">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      View Repository
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Open-source repositories and academic codebases are hosted on
            GitHub.
          </p>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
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

export default Projects;
