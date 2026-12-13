import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/profile";

const statusBadgeMap: Record<string, string> = {
  Current: "bg-[#E8F3F1] text-ocean border-[#B0CECC]",
  Leadership: "bg-cta/10 text-[#B94218] border-cta/30",
  "Star Performer": "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
  Completed: "bg-card-muted text-ink-muted border-[#C5D0C8]",
};

const ExperienceTimeline = () => {
  return (
    <section className="bg-surface py-20 sm:py-24 border-b border-[#DCE4DF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ocean mb-3">
            Experience Timeline
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
            Verified roles &amp; impact
          </h2>
        </div>

        <div className="divide-y divide-[#DCE4DF] border-t border-b border-[#DCE4DF]">
          {EXPERIENCES.map((exp) => (
            <div
              key={`${exp.title}-${exp.organization}`}
              className="py-8 grid md:grid-cols-[220px_1fr] gap-4 md:gap-10"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs font-medium text-ink">
                  {exp.period}
                </p>
                <p className="text-xs text-ink-muted">{exp.location}</p>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                    statusBadgeMap[exp.status] ?? statusBadgeMap.Completed
                  }`}
                >
                  {exp.status}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {exp.title}
                </h3>
                <p className="text-sm font-medium text-ocean mt-0.5 mb-3">
                  {exp.organizationUrl ? (
                    <a
                      href={exp.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-cta transition-colors"
                    >
                      {exp.organization}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    exp.organization
                  )}
                </p>

                <p className="text-sm text-ink/85 leading-relaxed mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-ink-muted leading-relaxed flex items-start gap-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-cta mt-2 shrink-0"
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
      </div>
    </section>
  );
};

export default ExperienceTimeline;
