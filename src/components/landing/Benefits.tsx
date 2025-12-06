import { CheckCircle } from "lucide-react";
import { AnimateIn } from "./AnimateIn";

const benefits = [
  "Fresh single-use Gmail",
  "GCP billing enabled",
  "1 server setup free",
  "24-hour replacement support",
];

export function Benefits() {
  return (
    <section className="bg-secondary py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <AnimateIn key={index} delay={index * 100}>
              <div className="flex items-center justify-center gap-3">
                <CheckCircle className="h-6 w-6 shrink-0 text-primary" />
                <h3 className="text-lg font-semibold">{benefit}</h3>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
