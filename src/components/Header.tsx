"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? "bg-paper/90 backdrop-blur-md border-b border-[#DCE4DF]"
          : "bg-paper/60 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={PROFILE.name}
          className="font-display text-[22px] sm:text-[25px] font-bold tracking-[-0.06em] leading-[0.82] text-ink inline-flex flex-col hover:opacity-80 transition-opacity"
        >
          <span>abdullah</span>
          <span className="pl-3">
            tanveer<span className="text-cta">.</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-ink-muted hover:text-ink hover:underline underline-offset-[6px] decoration-ink/40 transition-colors py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[5px] bg-cta text-white text-sm font-medium hover:bg-[#E85A26] transition-colors"
          >
            Contact
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2.5 rounded-[5px] border border-[#C5D0C8] bg-surface text-ink hover:border-ink transition-colors"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-surface border-b border-[#DCE4DF]"
        >
          <div className="max-w-7xl mx-auto px-4 py-5 space-y-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[5px] text-base font-medium text-ink-muted hover:text-ink hover:bg-card-muted transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#DCE4DF]">
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-[5px] bg-cta text-white text-sm font-medium hover:bg-[#E85A26] transition-colors"
              >
                Contact
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
