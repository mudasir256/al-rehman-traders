import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionIntro({
  index,
  label,
  title,
  children,
  tone = "ink",
}: {
  index: string;
  label: string;
  title: string;
  children?: ReactNode;
  tone?: "ink" | "paper";
}) {
  return (
    <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12">
      <p
        data-index={index || undefined}
        className={cn(
          "flex items-center gap-3 self-start font-mono text-[12px] font-semibold uppercase tracking-[0.18em] lg:col-span-3 lg:pt-3",
          tone === "paper" ? "text-clay" : "text-clay-deep",
        )}
      >
        <span aria-hidden className="h-px w-8 bg-current" />
        {label}
      </p>
      <div className="lg:col-span-8">
        <h2
          className={cn(
            "max-w-[16ch] font-sans text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.03em]",
            tone === "paper" ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {children ? (
          <p
            className={cn(
              "mt-5 max-w-[46ch] font-serif text-lg leading-relaxed md:text-xl",
              tone === "paper" ? "text-paper/75" : "text-ink/75",
            )}
          >
            {children}
          </p>
        ) : null}
      </div>
    </div>
  );
}
