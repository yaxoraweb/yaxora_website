import { Navbar } from "@/components/marketing/navbar";
import { HeroSection } from "@/components/marketing/hero-section";

export default function HomePage() {
  return (
    <div className="bg-yaxora-grid relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <HeroSection />
      </main>
    </div>
  );
}
