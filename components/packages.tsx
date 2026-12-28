import { bundles, startupPackage, type Bundle } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

function orderLink(bundle: Bundle) {
  return whatsappLink(`Hello Al-Rehman Traders, I want to order the ${bundle.name} (${bundle.price}).`);
}

export function PackageCard({ bundle, className }: { bundle: Bundle; className?: string }) {
  const dark = bundle.featured;
  return (
    <article
      className={cn(
        "flex flex-col rounded-lg border p-6 md:p-8",
        dark ? "border-espresso bg-espresso text-paper" : "border-ink/15 bg-paper",
        className,
      )}
    >
      <p className={cn("font-mono text-xs uppercase tracking-[0.18em]", dark ? "text-clay" : "text-clay-deep")}>
        {bundle.tag}
      </p>
      <h3 className="mt-3 font-sans text-2xl tracking-tight md:text-3xl">{bundle.name}</h3>
      <p className="mt-4 font-sans text-[1.7rem] font-medium tabular-nums leading-none tracking-tight">
        {bundle.price}
      </p>
      <p className={cn("mt-4 font-serif text-lg leading-relaxed", dark ? "text-paper/80" : "text-ink/75")}>
        {bundle.summary}
      </p>
      <ul className={cn("mt-6 flex-1 space-y-2.5 border-t pt-5", dark ? "border-paper/15" : "border-ink/10")}>
        {bundle.includes.map((line) => (
          <li key={line} className="flex gap-3 font-serif text-base leading-snug">
            <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-clay" aria-hidden />
            {line}
          </li>
        ))}
      </ul>
      <p className={cn("mt-6 font-serif text-sm leading-relaxed", dark ? "text-paper/65" : "text-muted")}>
        <span className="font-mono text-xs uppercase tracking-[0.16em]">Ideal for · </span>
        {bundle.idealFor}
      </p>
      <Button asChild variant={dark ? "clay" : "default"} className="mt-6">
        <a href={orderLink(bundle)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          Order this kit
        </a>
      </Button>
    </article>
  );
}

export function StartupOffer() {
  const bundle = startupPackage;
  return (
    <div className="grid gap-8 overflow-hidden rounded-lg bg-espresso p-6 text-paper md:p-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay">{bundle.tag}</p>
        <h3 className="mt-3 max-w-[16ch] font-sans text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
          {bundle.name}
        </h3>
        <p className="mt-4 max-w-[40ch] font-serif text-lg leading-relaxed text-paper/80">{bundle.summary}</p>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-paper/60">Package price</p>
        <p className="mt-2 font-sans text-[clamp(2.4rem,5vw,3.8rem)] font-semibold tabular-nums leading-none tracking-tight">
          {bundle.price}
        </p>
      </div>
      <div className="flex flex-col lg:col-span-6">
        <ul className="flex-1 space-y-3 border-t border-paper/15 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          {bundle.includes.map((line) => (
            <li key={line} className="flex gap-3 font-serif text-lg leading-snug">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-clay" aria-hidden />
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-8 lg:pl-10">
          <Button asChild variant="clay">
            <a href={orderLink(bundle)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Order the package
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function PackageGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {bundles.map((bundle) => (
        <PackageCard key={bundle.id} bundle={bundle} />
      ))}
    </div>
  );
}
