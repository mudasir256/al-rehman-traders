import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, products } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { AddToQuote } from "@/components/quote";
import { ProductCard, ProductPrice } from "@/components/product-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((entry) => entry.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.summary} ${product.price ? formatPrice(product.price) : "Price on quote"} at Al-Rehman Traders, Lahore.`,
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = products.find((entry) => entry.slug === slug);
  if (!product) notFound();

  const related = products.filter((entry) => entry.slug !== product.slug).slice(0, 4);
  const message = `Hello Al-Rehman Traders, I want to order: ${product.name}${
    product.price ? ` (${formatPrice(product.price)})` : ""
  }.`;

  return (
    <main>
      <div className="wrap pt-8 md:pt-12">
        <nav aria-label="Breadcrumb" className="flex items-center font-mono text-xs uppercase tracking-[0.16em] text-muted">
          <Link href="/shop" className="inline-flex min-h-10 items-center hover:text-ink">
            Shop
          </Link>
          <span className="px-2">/</span>
          <span>{product.category}</span>
        </nav>
      </div>

      <section className="wrap grid gap-10 py-8 md:py-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-2 md:aspect-[4/5]">
            <Image
              src={product.image}
              alt={product.alt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay-deep">
            {product.category}
          </p>
          <h1 className="mt-3 font-sans text-[clamp(2.4rem,4.5vw,3.8rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            {product.name}
          </h1>
          <div className="mt-6">
            <ProductPrice product={product} large />
          </div>
          <p className="mt-6 max-w-[44ch] font-serif text-xl leading-relaxed text-ink/80">
            {product.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {product.price !== null ? (
              <AddToQuote
                variant="default"
                size="default"
                label="Add to quote"
                line={{
                  key: `shop:${product.slug}`,
                  name: product.name,
                  unitPrice: product.price,
                  qty: 1,
                  unit: "per order",
                }}
              />
            ) : null}
            <Button asChild variant="clay">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {product.price === null ? "Ask for a price" : "Order on WhatsApp"}
              </a>
            </Button>
          </div>

          <dl className="mt-10 border-t border-ink/15">
            {product.specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-ink/10 py-3">
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{label}</dt>
                <dd className="font-serif text-base leading-snug md:text-lg">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-serif text-sm leading-relaxed text-muted">
            Free design help · a proof before printing · bulk and custom sizes on request.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper-2 py-16 md:py-20">
        <div className="wrap">
          <h2 className="mb-10 font-sans text-3xl tracking-tight md:text-4xl">More to order</h2>
          <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((entry) => (
              <ProductCard key={entry.slug} product={entry} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
