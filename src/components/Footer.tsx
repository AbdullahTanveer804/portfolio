"use client";

import { ArrowUp, FileText, Github, Linkedin, Mail } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

const Footer = () => {
  const socialLinks = [
    { href: PROFILE.github, icon: Github, label: "GitHub" },
    { href: PROFILE.linkedin, icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${PROFILE.email}`, icon: Mail, label: "Email" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-card/40 border-t border-border">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-[1.4fr_0.8fr_1fr] gap-8 pb-10 border-b border-border/70">
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-foreground">
              {PROFILE.name}
            </h3>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {PROFILE.role} building reliable industrial data pipelines,
              automation tools, and enterprise ERP systems.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label === "Email" ? undefined : "_blank"}
                  rel={
                    link.label === "Email" ? undefined : "noopener noreferrer"
                  }
                  aria-label={link.label}
                  className="p-2 rounded-md border border-border bg-secondary/40 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <link.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Navigation
            </h4>
            <nav aria-label="Footer" className="flex flex-col space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Direct Contact
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="block text-foreground hover:text-primary transition-colors"
              >
                {PROFILE.email}
              </a>
              <p className="text-xs text-accent flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </p>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-md border border-border bg-secondary/60 text-xs font-medium text-foreground hover:border-primary/40 transition-colors"
              >
                <FileText className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
