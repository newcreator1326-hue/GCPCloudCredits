"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { CtaButton } from "./CtaButton";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function FloatingCta() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
  
  const whatsappLink = "https://wa.me/917276011304?text=GCP-CLOUD199, I want to activate my credit.";

  if (!hasMounted || !isMobile) {
    return null;
  }

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 bg-background/80 p-4 backdrop-blur-sm transition-transform duration-300 md:hidden ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}>
      <CtaButton href={whatsappLink} className="w-full text-base">
        <MessageCircle size={20} />
        Activate for ₹199
      </CtaButton>
    </div>
  );
}
