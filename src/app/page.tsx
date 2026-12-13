import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedWork from "@/components/FeaturedWork";
import DomainsMarquee from "@/components/DomainsMarquee";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import AboutSpread from "@/components/AboutSpread";
import CredentialsSection from "@/components/CredentialsSection";
import FooterContact from "@/components/FooterContact";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main id="main-content">
        <Hero />
        <FeaturedWork />
        <DomainsMarquee />
        <ExperienceTimeline />
        <AboutSpread />
        <CredentialsSection />
      </main>
      <FooterContact />
    </div>
  );
}
