"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, Copy, FileText } from "lucide-react";
import { IMPACT_METRICS, PROFILE } from "@/data/profile";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const focusBadges = [
    "Industrial Automation",
    "ETL & Data Pipelines",
    "ERP & BI Systems",
  ];

  return (
    <section
      id="home"
      className="hero-ambient pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-border/60"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-14 items-center">
          <div className="motion-fade max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/80 text-xs font-mono text-muted-foreground mb-6">
              <span
                className="w-2 h-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{PROFILE.role} · Faisalabad, Pakistan</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-5">
              {PROFILE.name}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6 max-w-xl">
              {PROFILE.tagline}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {focusBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-3 py-1 rounded-md border border-border bg-secondary/70 text-foreground/90 text-xs font-mono"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Explore Selected Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:border-primary/50 hover:bg-secondary/60 transition-colors"
              >
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                Download CV
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-border/70 bg-transparent text-muted-foreground text-sm hover:text-foreground hover:border-border transition-colors"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-accent">Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="justify-self-start lg:justify-self-end">
            <div className="relative w-44 h-44 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-2xl overflow-hidden border border-border bg-card shadow-lg">
              <Image
                src="/profile-pic.jpg"
                alt={PROFILE.name}
                width={320}
                height={320}
                priority
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border/70 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-[15px] sm:text-xl font-semibold text-foreground tracking-tight whitespace-nowrap">
                {metric.value}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
