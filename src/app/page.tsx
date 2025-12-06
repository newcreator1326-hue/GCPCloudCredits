import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Benefits } from "@/components/landing/Benefits";
import { UrgencyBanner } from "@/components/landing/UrgencyBanner";
import { UseCases } from "@/components/landing/UseCases";
import { Guarantee } from "@/components/landing/Guarantee";
import { FloatingCta } from "@/components/landing/FloatingCta";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Benefits />
        <UrgencyBanner />
        <UseCases />
        <Guarantee />
      </main>
      <FloatingCta />
    </div>
  );
}
