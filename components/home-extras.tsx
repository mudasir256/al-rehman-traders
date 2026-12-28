import Image from "next/image";
import Link from "next/link";
import { bundles, counterPhotos, formatPrice, headlineRates, products, rateCategories } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { SectionIntro } from "@/components/section-intro";
import { PackageCard, StartupOffer } from "@/components/packages";
import { ProductCard } from "@/components/product-card";

export function RatesPreview() {
  return (
    <section id="rates" className="border-t border-ink/15 bg-paper-2 py-20 md:py-28">
      <div className="wrap">
        <SectionIntro index="02" label="Rates" title="Prices you can see.">
          The 2026 rate list is public, and design help is included. A few of
          the most-asked rates are below; the full list has {rateCategories.reduce((n, c) => n + c.items.length, 0)} items
          across {rateCategories.length} categories.
        </SectionIntro>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {headlineRates.map((group) => (
            <div key={group.group} className="rounded-lg border border-ink/15 bg-paper p-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay-deep">{group.group}</p>
              <dl className="mt-5 space-y-4">
                {group.rows.map(([label, price]) => (
                  <div key={label} className="flex items-baseline justify-between gap-3 border-b border-ink/10 pb-3">
                    <dt className="font-serif text-base text-ink/80">{label}</dt>
                    <dd className="whitespace-nowrap font-sans text-lg tabular-nums tracking-tight">
                      {formatPrice(price)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <StartupOffer />
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/rates">Full rate list</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/rates#calculator">Price calculator</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ShopPreview() {
  return (
    <section id="shop" className="py-20 md:py-28">
      <div className="wrap">
        <SectionIntro index="05" label="Shop" title="Popular picks.">
          Fixed-price products with the spec written down. Open one and order
          it on WhatsApp.
        </SectionIntro>
        <div className="grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <div className="mt-12">
          <Button asChild>
            <Link href="/shop">All products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function PackagesPreview() {
  const picks = bundles.filter((bundle) => ["launch", "growth", "event"].includes(bundle.id));
  return (
    <section id="packages" className="border-t border-ink/15 bg-paper-2 py-20 md:py-28">
      <div className="wrap">
        <SectionIntro index="06" label="Packages" title="Branding, bundled.">
          Cards, letterheads, envelopes, stamps and display pieces at one
          price — from a launch kit to a corporate bundle.
        </SectionIntro>
        <div className="grid gap-4 md:grid-cols-3">
          {picks.map((bundle) => (
            <PackageCard key={bundle.id} bundle={bundle} />
          ))}
        </div>
        <div className="mt-10">
          <Button asChild>
            <Link href="/packages">All packages</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function CounterGallery() {
  const [first, ...rest] = counterPhotos;
  return (
    <section id="counter" className="py-20 md:py-28">
      <div className="wrap">
        <SectionIntro index="08" label="At the counter" title="Work on our shelves.">
          Mugs, boxes, bottles, shields, bags and labels printed for customers —
          photographed at the shop, not taken from a catalogue.
        </SectionIntro>
        <figure>
          <div className="relative aspect-[16/7] overflow-hidden rounded-lg md:aspect-[21/8]">
            <Image src={first.src} alt={first.alt} fill sizes="(min-width: 768px) 76rem, 100vw" className="object-cover object-[center_80%]" />
          </div>
          <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {first.caption}
          </figcaption>
        </figure>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {rest.map((photo) => (
            <figure key={photo.src}>
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 19rem, 50vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
