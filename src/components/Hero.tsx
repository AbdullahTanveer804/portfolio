"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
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

  return (
    <section id="home" className="pt-20 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16">
        <div className="grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none overflow-hidden bg-[#DCE8E6] border border-[#C5D0C8]">
            <Image
              src="/profile-pic.jpg"
              alt={PROFILE.name}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
              className="object-cover object-top"
            />
          </div>

          <div className="lg:col-span-7 bg-sage rounded-b-2xl lg:rounded-r-2xl lg:rounded-bl-none border border-[#B0CECC] border-t-0 lg:border-t lg:border-l-0 p-7 sm:p-11 lg:p-14 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ocean">
                {PROFILE.role} · Faisalabad, Pakistan
              </p>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-medium tracking-[-0.045em] leading-[0.96] text-ink mt-5 mb-6">
                {PROFILE.name}
              </h1>

              <p className="text-base sm:text-[17px] text-ink/85 leading-[1.7] max-w-[48ch]">
                {PROFILE.tagline}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-ink/15 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#work"
                className="inline-flex items-center gap-6 hover:gap-10 transition-all duration-300 border-b border-ink pb-1.5 text-sm font-medium text-ink"
              >
                <span>Selected work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ocean hover:text-cta transition-colors"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-ink/75 hover:text-ink transition-colors"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-ocean"
                      aria-hidden="true"
                    />
                    <span className="text-ocean font-medium">
                      Email copied
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface border-y border-[#DCE4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DCE4DF]">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 px-3 sm:px-6 first:pl-0">
                <p className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-ink whitespace-nowrap">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
