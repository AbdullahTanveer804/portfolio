"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

const FooterContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload?.error || "Unable to send message.");
      }

      const successText =
        "Your message has been sent successfully. I will get back to you soon.";
      setStatusMessage(successText);
      toast({
        title: "Message sent",
        description: successText,
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      const errorText =
        error instanceof Error
          ? error.message
          : "Please try again or reach out directly via email.";
      setStatusMessage(errorText);
      toast({
        title: "Error sending message",
        description: errorText,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-ink text-paper pt-20 sm:pt-24 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-12 mb-12 border-b border-white/15">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF8555] mb-4">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[76px] font-medium tracking-[-0.035em] leading-[1.0] flex flex-wrap items-center gap-4 text-white">
            <span>Let&apos;s work together.</span>
            <ArrowUpRight
              className="h-10 w-10 sm:h-14 sm:w-14 text-cta shrink-0"
              aria-hidden="true"
            />
          </h2>
          <p className="text-base text-[#C8DDD7]/80 max-w-2xl mt-5 leading-relaxed">
            {PROFILE.availability}. Send a message below via email or connect
            directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 pb-16 border-b border-white/15 items-start">
          <div className="bg-[#1D2D2D] border border-white/15 p-6 sm:p-8 rounded-lg">
            <h3 className="font-display text-xl font-semibold text-white mb-6">
              Send a direct message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#E5ECEA] mb-1.5"
                >
                  Name
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-ink border-white/15 text-white placeholder:text-white/40"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#E5ECEA] mb-1.5"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-ink border-white/15 text-white placeholder:text-white/40"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#E5ECEA] mb-1.5"
                  >
                    Phone
                  </label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="bg-ink border-white/15 text-white placeholder:text-white/40"
                    placeholder="+92 300 0000000"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#E5ECEA] mb-1.5"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-ink border-white/15 text-white placeholder:text-white/40 resize-y"
                  placeholder="Tell me about your role, project, or research inquiry..."
                />
              </div>

              <div role="status" aria-live="polite" className="min-h-5">
                {statusMessage && (
                  <p className="text-sm text-[#C8DDD7]">{statusMessage}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-[5px] bg-cta text-white text-sm font-medium hover:bg-[#E85A26] disabled:opacity-60 transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="bg-[#1D2D2D] border border-white/15 p-4 rounded-lg flex items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 min-w-0 flex-1"
              >
                <div className="p-2.5 rounded-md bg-white/10 text-[#FF8555] shrink-0">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Email
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="p-2 rounded-[5px] border border-white/15 text-white/75 hover:text-white hover:border-white/40 transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <Check
                    className="h-4 w-4 text-[#5DCAA5]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1D2D2D] border border-white/15 p-4 rounded-lg flex items-center justify-between gap-3 hover:border-[#FF8555]/60 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-md bg-white/10 text-[#5DCAA5] shrink-0">
                  <Github className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-white/50 shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1D2D2D] border border-white/15 p-4 rounded-lg flex items-center justify-between gap-3 hover:border-[#FF8555]/60 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-md bg-white/10 text-[#5DCAA5] shrink-0">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    {PROFILE.linkedinHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-white/50 shrink-0"
                aria-hidden="true"
              />
            </a>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-[#1D2D2D] border border-white/15 p-4 rounded-lg flex items-center gap-3">
                <Phone
                  className="h-4 w-4 text-[#5DCAA5] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Phone
                  </p>
                  <p className="text-xs font-mono text-white">
                    {PROFILE.phone}
                  </p>
                </div>
              </div>
              <div className="bg-[#1D2D2D] border border-white/15 p-4 rounded-lg flex items-center gap-3">
                <MapPin
                  className="h-4 w-4 text-[#5DCAA5] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                    Location
                  </p>
                  <p className="text-xs text-white">Faisalabad, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="bg-[#122E36] border border-white/15 p-6 rounded-lg">
              <h4 className="font-display text-lg font-semibold text-white mb-2">
                Curriculum Vitae
              </h4>
              <p className="text-sm text-[#C8DDD7]/80 mb-4 leading-relaxed">
                Download a single-page PDF summary of my industrial engineering
                projects, skills, and verified credentials.
              </p>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-[5px] bg-paper text-ink text-sm font-medium hover:bg-sage transition-colors"
              >
                <FileText className="h-4 w-4 text-ocean" aria-hidden="true" />
                View / Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="font-display text-xl font-bold tracking-[-0.06em] leading-[0.82] text-white inline-flex flex-col">
            <span>abdullah</span>
            <span className="pl-3">
              tanveer<span className="text-cta">.</span>
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#C8DDD7]/80"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="text-xs text-[#C8DDD7]/65">
              © 2026 {PROFILE.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[5px] border border-white/20 text-xs font-mono text-[#C8DDD7] hover:border-[#FF8555] hover:text-white transition-colors"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterContact;
