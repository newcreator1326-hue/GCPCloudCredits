import { CtaButton } from "./CtaButton";
import { CloudVisuals } from "./CloudVisuals";
import { MessageCircle } from "lucide-react";
import { AnimateIn } from "./AnimateIn";

export function Hero() {
  const whatsappLink = "https://wa.me/917276011304?text=GCP-CLOUD199, How i can get this....";
  return (
    <section className="relative w-full overflow-hidden bg-blue-100 dark:bg-blue-900/20">
      <CloudVisuals />
      <div className="container relative mx-auto px-4 py-24 text-center sm:py-32">
        <AnimateIn>
          <div className="inline-block rounded-lg bg-background/80 p-6 shadow-lg backdrop-blur-sm">
            <h1 className="font-headline text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              ₹30,000 GCP CREDIT — ONLY <span className="text-primary">₹199</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              Cloud account activated with billing enabled — 10 minute delivery
            </p>
          </div>
          <div className="mt-10">
            <CtaButton href={whatsappLink}>
              <MessageCircle size={24} />
              Activate on WhatsApp
            </CtaButton>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
