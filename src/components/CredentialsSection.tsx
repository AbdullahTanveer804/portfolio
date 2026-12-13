import {
  ArrowUpRight,
  Award,
  BarChart3,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Wrench,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  SKILL_CATEGORIES,
  SkillCategory,
} from "@/data/profile";

const iconMap: Record<SkillCategory["iconName"], typeof Database> = {
  database: Database,
  cpu: Cpu,
  barChart: BarChart3,
  code: Code2,
  wrench: Wrench,
};

const CredentialsSection = () => {
  return (
    <section
      id="credentials"
      className="bg-surface py-20 sm:py-24 border-t border-[#DCE4DF]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ocean mb-3">
            Education &amp; Stack
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
            Academic foundation, certifications &amp; tools
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.45fr] gap-6 items-start">
          <div className="bg-card-muted border border-[#C5D0C8] p-7">
            <div className="flex items-center gap-2 text-ocean mb-3">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Degree
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-ink">
              {EDUCATION.degree}
            </h3>
            <p className="text-sm font-medium text-ocean mt-1">
              <a
                href={EDUCATION.institutionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-cta transition-colors"
              >
                {EDUCATION.institution}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
            <p className="font-mono text-xs text-ink-muted mt-1 mb-4">
              {EDUCATION.period}
            </p>
            <p className="text-sm text-ink/85 leading-relaxed">
              {EDUCATION.details}
            </p>
          </div>

          <div className="bg-paper border border-[#DCE4DF] p-6">
            <div className="flex items-center gap-2 text-ocean mb-4">
              <Award className="h-5 w-5" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-wider">
                Verified Certifications
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="bg-surface border border-[#DCE4DF] p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-ink leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-ink-muted mt-1">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono text-xs text-ink-muted">
                      {cert.date}
                    </span>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-ocean hover:text-cta transition-colors"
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

        <div className="mt-14 pt-12 border-t border-[#DCE4DF]">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-6">
            Core Technical Matrix
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = iconMap[category.iconName];
              return (
                <div
                  key={category.title}
                  className="bg-paper border border-[#DCE4DF] p-5"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <Icon className="h-4 w-4 text-ocean" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-ink">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 bg-surface border border-[#DCE4DF] font-mono text-xs text-ink/85"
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
      </div>
    </section>
  );
};

export default CredentialsSection;
