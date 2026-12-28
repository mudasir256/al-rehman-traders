import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  kicker,
  title,
  children,
  className,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("wrap pb-10 pt-14 md:pb-14 md:pt-20", className)}>
      <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-clay-deep">{kicker}</p>
      <h1 className="mt-4 max-w-[14ch] font-sans text-[clamp(3rem,6vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
        {title}
      </h1>
      {children ? (
        <p className="mt-6 max-w-[46ch] font-serif text-xl leading-relaxed text-ink/75">{children}</p>
      ) : null}
    </header>
  );
}
