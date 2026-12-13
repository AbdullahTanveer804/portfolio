"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { MARQUEE_DOMAINS, MARQUEE_TOOLS } from "@/data/profile";

const DomainsMarquee = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const revealClass = isVisible ? "reveal visible" : "reveal";

  return (
    <section
      id="domains"
      className="bg-band text-paper py-20 sm:py-24 overflow-hidden"
    >
      <div
        ref={headerRef}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
      >
        <div>
          <p
            className={`${revealClass} font-mono text-[11px] uppercase tracking-[0.16em] text-[#5DCAA5]`}
          >
            Where I&apos;ve worked
          </p>
          <h2
            className={`${revealClass} reveal-delay-1 font-serif text-3xl sm:text-5xl text-white leading-[1.14] max-w-2xl mt-3`}
          >
            Domains I have engineered for,{" "}
            <em className="italic text-[#5DCAA5]">
              and the stack behind them.
            </em>
          </h2>
          <p
            className={`${revealClass} reveal-delay-2 text-sm sm:text-base text-[#C8DDD7]/75 max-w-xl mt-3 leading-relaxed`}
          >
            From textile manufacturing shop floors in Faisalabad to remote
            multi-country analytics cohorts and nonprofit IT advisory.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-mono text-[#C8DDD7] hover:border-[#5DCAA5] hover:text-white transition-colors shrink-0"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Play ticker
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              Pause ticker
            </>
          )}
        </button>
      </div>

      <div
        className={isPaused ? "ticker-paused space-y-3" : "ticker-playing space-y-3"}
        aria-label="Work domains and technical stack"
      >
        <div className="ticker-wrap">
          <div className="ticker-track">
            {MARQUEE_DOMAINS.map((domain) => (
              <span
                key={domain}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full whitespace-nowrap text-sm bg-white/[0.06] border border-white/10 text-white/80 hover:bg-emerald-dot/20 hover:border-emerald-dot/40 hover:text-[#5DCAA5] transition-colors"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-dot shrink-0"
                  aria-hidden="true"
                />
                {domain}
              </span>
            ))}
            {MARQUEE_DOMAINS.map((domain) => (
              <span
                key={`${domain}-dup`}
                aria-hidden="true"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full whitespace-nowrap text-sm bg-white/[0.06] border border-white/10 text-white/80 hover:bg-emerald-dot/20 hover:border-emerald-dot/40 hover:text-[#5DCAA5] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-dot shrink-0" />
                {domain}
              </span>
            ))}
          </div>
        </div>

        <div className="ticker-wrap">
          <div className="ticker-track ticker-track-reverse">
            {MARQUEE_TOOLS.map((tool) => (
              <span
                key={tool}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full whitespace-nowrap text-sm font-mono bg-white/[0.06] border border-white/10 text-white/80 hover:bg-emerald-dot/20 hover:border-emerald-dot/40 hover:text-[#5DCAA5] transition-colors"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] shrink-0"
                  aria-hidden="true"
                />
                {tool}
              </span>
            ))}
            {MARQUEE_TOOLS.map((tool) => (
              <span
                key={`${tool}-dup`}
                aria-hidden="true"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-full whitespace-nowrap text-sm font-mono bg-white/[0.06] border border-white/10 text-white/80 hover:bg-emerald-dot/20 hover:border-emerald-dot/40 hover:text-[#5DCAA5] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5] shrink-0" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DomainsMarquee;
