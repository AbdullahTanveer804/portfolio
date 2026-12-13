import { Cpu, Database, Layers, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";

const About = () => {
  const pillars = [
    {
      icon: Cpu,
      title: "Industrial Automation & Optimization",
      description:
        "Translating factory floor workflows, SAM constraints, and BOM demand into Python heuristic engines and FastAPI/Streamlit tools.",
    },
    {
      icon: Database,
      title: "Data Engineering & ETL",
      description:
        "Designing normalized relational schemas (PostgreSQL, MariaDB) and automated Python deduplication, validation, and seeding pipelines.",
    },
    {
      icon: Layers,
      title: "BI, ERP & Full-Stack Systems",
      description:
        "Co-leading ERPNext deployments, Power BI DAX modeling, and Next.js + TypeScript web interfaces backed by structured data.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-background border-b border-border/60"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            Background
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            From Full-Stack Apps to Industrial Data Engineering
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-start">
          <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
            <p>
              I graduated with a BS in Computer Science from Government College
              University Faisalabad (GCUF). During my final semester, working out
              of the National Incubation Center Faisalabad (NICF) while building
              Wed-Connect taught me that AI applications are only as reliable as
              the schemas and ingestion pipelines underneath them.
            </p>
            <p>
              After completing intensive SQL data engineering coursework and
              leading remote international analytics cohorts across 40,000+
              records, I joined Huqas Apparel Pvt Ltd as the organization&apos;s
              first and sole Data &amp; Automation Engineer.
            </p>
            <p>
              Today, I build optimization engines, automated Tech Pack BOM
              parsers, and ERPNext/MariaDB migration pipelines used daily by
              factory management and industrial engineers, while serving as
              Technology Adviser at Afkare Khalq Foundation (AKF).
            </p>

            <div className="pt-4 grid sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3.5 rounded-lg border border-border bg-card">
                <MapPin
                  className="h-4 w-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm text-foreground">
                  {PROFILE.location}
                </span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-lg border border-border bg-card">
                <Phone
                  className="h-4 w-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm text-foreground font-mono">
                  {PROFILE.phone}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-card p-5 flex items-start gap-4"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                  <pillar.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
