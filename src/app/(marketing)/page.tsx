import { Navbar } from "@/components/marketing/navbar";
import { HeroSection } from "@/components/marketing/hero-section";
import { WhyYaxoraSection } from "@/components/marketing/why-yaxora-section";
import { InternshipFieldsSection } from "@/components/marketing/internship-fields-section";
import { AcademyPreviewSection } from "@/components/marketing/academy-preview-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { ContactSection } from "@/components/marketing/contact-section";
import { Footer } from "@/components/marketing/footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <div className="bg-yaxora-grid relative">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-32 bg-gradient-to-b from-transparent via-[#FFF9F6]/65 to-[#FFF9F6] sm:h-44"
          aria-hidden="true"
        />
        <div className="relative z-10">
          <Navbar />
          <HeroSection />
        </div>
      </div>
      <main className="flex flex-1 flex-col">
        <WhyYaxoraSection />
        <InternshipFieldsSection />
        <AcademyPreviewSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
