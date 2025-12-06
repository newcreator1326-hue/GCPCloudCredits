import { CtaButton } from "./CtaButton";
import { AnimateIn } from "./AnimateIn";

export function UrgencyBanner() {
  const whatsappLink = "https://wa.me/917276011304?text=GCP-CLOUD199, I want to buy now!";
  return (
    <section className="bg-warning py-12">
      <div className="container mx-auto px-4">
        <AnimateIn>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <h2 className="text-center text-2xl font-bold text-black sm:text-3xl">
              <span className="text-urgency">OFFER EXPIRES TODAY</span> — LIMITED STOCK LEFT ⚠️
            </h2>
            <CtaButton href={whatsappLink} className="shrink-0">
              Message on WhatsApp Now
            </CtaButton>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
