import { CtaButton } from "./CtaButton";
import { Flame } from "lucide-react";
import { AnimateIn } from "./AnimateIn";

export function Guarantee() {
  const whatsappLink = "https://wa.me/917276011304?text=GCP-CLOUD199, I'm ready to buy with the guarantee!";
  return (
    <section className="bg-foreground py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <AnimateIn>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-warning sm:text-4xl">
              10 MINUTE DELIVERY + 24 HOURS REPLACEMENT GUARANTEE
            </h2>
            <div className="mt-10">
              <CtaButton href={whatsappLink}>
                <Flame size={24} />
                Click to message on WhatsApp
              </CtaButton>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
