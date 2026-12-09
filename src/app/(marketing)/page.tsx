import { Navbar } from "@/components/marketing/navbar";
import { HeroSection } from "@/components/marketing/hero-section";
import { WhyYaxoraSection } from "@/components/marketing/why-yaxora-section";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FFF9F6]">
      <div className="bg-yaxora-grid">
        <Navbar />
        <HeroSection />
      </div>
      <main className="flex flex-1 flex-col">
        <WhyYaxoraSection />
      </main>
    </div>
  );
}
