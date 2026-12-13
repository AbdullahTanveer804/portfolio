import { Cpu, Database, Layers, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";

const AboutSpread = () => {
  const pillars = [
    {
      icon: Cpu,
      title: "Industrial Optimization",
      description:
        "Turning factory floor SAM and cycle-time constraints into Python RPW heuristics and FastAPI/Streamlit tools.",
    },
    {
      icon: Database,
      title: "Relational ETL",
      description:
        "Architecting normalized PostgreSQL and MariaDB schemas with automated Python cleaning, validation, and seeding.",
    },
    {
      icon: Layers,
      title: "ERP & BI Systems",
      description:
        "Co-leading ERPNext implementation, Power BI DAX modeling, and TypeScript/Next.js interfaces backed by clean data.",
    },
  ];

  return (
    <section id="about" className="bg-paper py-20 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-start">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ocean mb-3">
              The Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink leading-[1.12] mb-8">
              Why I moved from UI wrappers to{" "}
              <em className="font-serif italic font-normal text-ocean">
                data infrastructure.
              </em>
            </h2>

            <div className="space-y-5 text-[16px] sm:text-[17px] text-ink/85 leading-[1.75] max-w-[50ch]">
              <p>
                During my final semester of Computer Science at Government
                College University Faisalabad (GCUF), I took a co-working desk
                at the National Incubation Center Faisalabad (NICF) to build my
                capstone marketplace, Wed-Connect. Seeing startup teams work up
                close taught me to solve real operational bottlenecks rather
                than chase generic software templates.
              </p>
              <p>
                When seeding thousands of messy vendor records into MongoDB
                broke our early recommendation pipeline, it forced a clear
                realization: AI features are only as dependable as the schemas
                and data pipelines underneath them. I pivoted into SQL data
                engineering, completed DataCamp&apos;s SQL track, and led remote
                analytics cohorts across 40,000+ records.
              </p>
              <p>
                Today, as Huqas Apparel&apos;s first and sole Data &amp;
                Automation Engineer, I build factory-floor optimization software,
                Tech Pack BOM parsers, and MariaDB ETL pipelines for ERPNext,
                while advising Afkare Khalq Foundation (AKF) on IT systems and
                data security.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <blockquote className="bg-card-muted border-l-[3px] border-cta p-7">
              <p className="font-serif italic text-xl sm:text-2xl text-ink leading-snug">
                &ldquo;AI wrappers fail when the data layer is fragile. Fix the
                schema, automate the pipeline, and the product follows.&rdquo;
              </p>
            </blockquote>

            <div className="space-y-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-surface border border-[#DCE4DF] p-5 flex items-start gap-4"
                >
                  <div className="p-2.5 bg-[#E8F3F1] text-ocean shrink-0">
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 bg-surface border border-[#DCE4DF] p-3.5 text-xs text-ink">
                <MapPin
                  className="h-4 w-4 text-ocean shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-surface border border-[#DCE4DF] p-3.5 text-xs font-mono text-ink">
                <Phone
                  className="h-4 w-4 text-ocean shrink-0"
                  aria-hidden="true"
                />
                <span>{PROFILE.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSpread;
