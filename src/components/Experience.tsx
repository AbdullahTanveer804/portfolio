import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from "@/data/profile";

const statusStyleMap: Record<string, string> = {
  Current: "bg-accent/10 text-accent border-accent/30",
  Leadership: "bg-primary/10 text-primary border-primary/30",
  "Star Performer": "bg-amber-500/10 text-amber-300 border-amber-500/30",
  Completed: "bg-secondary text-muted-foreground border-border",
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-card/30 border-b border-border/60"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            Career & Credentials
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Experience & Education
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Verified timeline spanning industrial data engineering, non-profit
            IT governance, analytics internships, and computer science training.
          </p>
        </div>

        <div className="divide-y divide-border/70 border-t border-b border-border/70">
          {EXPERIENCES.map((exp) => (
            <div
              key={`${exp.title}-${exp.organization}`}
              className="py-8 grid md:grid-cols-[220px_1fr] gap-4 md:gap-10"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs text-foreground">
                  {exp.period}
                </p>
                <p className="text-xs text-muted-foreground">{exp.location}</p>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                    statusStyleMap[exp.status] ?? statusStyleMap.Completed
                  }`}
                >
                  {exp.status}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {exp.title}
                </h3>
                <p className="text-sm font-medium text-primary mt-0.5 mb-3">
                  {exp.organizationUrl ? (
                    <a
                      href={exp.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      {exp.organization}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    exp.organization
                  )}
                </p>

                <p className="text-sm text-foreground/90 leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-primary/80 mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-[1fr_1.4fr] gap-8 items-start">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2.5 text-primary mb-3">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Academic Degree
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground">
              {EDUCATION.degree}
            </h3>
            <p className="text-sm font-medium text-primary mt-1">
              <a
                href={EDUCATION.institutionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {EDUCATION.institution}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-1 mb-4">
              {EDUCATION.period}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {EDUCATION.details}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-2.5 text-primary mb-4">
              <Award className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Verified Certifications
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-3.5 rounded-lg border border-border/70 bg-secondary/30 flex flex-col justify-between gap-2"
                >
                  <div>
                    <h4 className="text-sm font-medium text-foreground leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-xs text-muted-foreground">
                      {cert.date}
                    </span>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline"
                      >
                        Verify
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
