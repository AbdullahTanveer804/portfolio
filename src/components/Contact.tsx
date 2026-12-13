"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { PROFILE } from "@/data/profile";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const contactLinks = [
    {
      icon: Mail,
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: Github,
      label: "GitHub",
      value: `github.com/${PROFILE.githubHandle}`,
      href: PROFILE.github,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: PROFILE.linkedinHandle,
      href: PROFILE.linkedin,
    },
  ];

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

  return (
    <section id="contact" className="py-20 sm:py-24 bg-background">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
            Get In Touch
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Open to Data Engineering roles, industrial automation projects, and
            research collaborations. Send a message below or connect directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-foreground mb-6">
              Send a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-secondary/50 border-border"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-secondary/50 border-border"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="bg-secondary/50 border-border"
                    placeholder="+92 300 0000000"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="bg-secondary/50 border-border resize-y"
                  placeholder="Tell me about your role, project, or inquiry..."
                />
              </div>

              <div role="status" aria-live="polite" className="min-h-5">
                {statusMessage && (
                  <p className="text-sm text-muted-foreground">
                    {statusMessage}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </span>
                )}
              </Button>
            </form>
          </div>

          <div className="space-y-4">
            {contactLinks.map((info) => (
              <div
                key={info.label}
                className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-3 hover:border-primary/40 transition-colors"
              >
                <a
                  href={info.href}
                  target={info.label === "Email" ? undefined : "_blank"}
                  rel={
                    info.label === "Email" ? undefined : "noopener noreferrer"
                  }
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                    <info.icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {info.value}
                    </p>
                  </div>
                </a>

                {info.label === "Email" && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <Check
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            ))}

            <div className="rounded-xl border border-border bg-card p-4 flex items-center gap-3.5">
              <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground">
                  Location
                </p>
                <p className="text-sm font-medium text-foreground">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                Curriculum Vitae
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Download a concise PDF summary of my industrial engineering
                projects, credentials, and academic background.
              </p>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-md border border-border bg-secondary/70 text-foreground text-sm font-medium hover:border-primary/50 hover:bg-secondary transition-colors"
              >
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                View / Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
