import { BarChart3, Code2, Cpu, Database, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/profile";

const iconMap: Record<SkillCategory["iconName"], typeof Database> = {
  database: Database,
  cpu: Cpu,
  barChart: BarChart3,
  code: Code2,
  wrench: Wrench,
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 bg-card/30 border-b border-border/60"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            Technical Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Skills &amp; Technologies
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Core tools and engineering practices used across production factory
            pipelines, relational database modeling, BI reporting, and web apps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = iconMap[category.iconName];
            return (
              <div
                key={category.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md border border-border/80 bg-secondary/60 text-xs font-mono text-foreground/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
