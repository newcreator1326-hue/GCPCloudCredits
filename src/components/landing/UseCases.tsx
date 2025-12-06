import { Card, CardContent } from "@/components/ui/card";
import { Bot, Gamepad2, Send, MessageCircle, Terminal, Code } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimateIn } from "./AnimateIn";

const useCases: { text: string; icon: LucideIcon }[] = [
  { text: "Hosting bots", icon: Bot },
  { text: "Minecraft / FiveM servers", icon: Gamepad2 },
  { text: "Telegram automation", icon: Send },
  { text: "WhatsApp marketing", icon: MessageCircle },
  { text: "Linux development", icon: Terminal },
  { text: "Python and Node testing", icon: Code },
];

export function UseCases() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <AnimateIn>
          <h2 className="font-headline text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Perfect for:
          </h2>
        </AnimateIn>
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <AnimateIn key={index} delay={index * 100}>
              <Card className="h-full bg-white shadow-sm transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <useCase.icon className="h-8 w-8 text-primary" />
                    <p className="font-semibold text-lg">{useCase.text}</p>
                  </div>
                </CardContent>
              </Card>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
