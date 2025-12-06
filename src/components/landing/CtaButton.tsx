import { cn } from "@/lib/utils";
import React from 'react';

interface CtaButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

export function CtaButton({ children, className, ...props }: CtaButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-[0_4px_20px_rgba(37,211,102,0.3),_inset_0_2px_0_rgba(255,255,255,0.2),_0_0_0_1px_rgba(37,211,102,0.8)] transition-all duration-300 ease-in-out",
        "hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(37,211,102,0.4),_inset_0_2px_0_rgba(255,255,255,0.2),_0_0_0_1px_rgba(37,211,102,1)]",
        "active:translate-y-0 active:shadow-[0_2px_10px_rgba(37,211,102,0.3),_inset_0_2px_0_rgba(255,255,255,0.2),_0_0_0_1px_rgba(37,211,102,0.8)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}
