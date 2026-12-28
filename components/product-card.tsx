import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/lib/catalog";

export function ProductPrice({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.price === null) {
    return (
      <p className={large ? "font-sans text-3xl tracking-tight" : "font-sans text-lg tracking-tight"}>
        Price on quote
      </p>
    );
  }
  const off =
    product.regularPrice && product.regularPrice > product.price
      ? Math.round((1 - product.price / product.regularPrice) * 100)
      : 0;
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span
        className={
          large
            ? "font-sans text-[clamp(2.2rem,4vw,3rem)] font-medium tabular-nums leading-none tracking-tight"
            : "font-sans text-xl tabular-nums tracking-tight"
        }
      >
        {formatPrice(product.price)}
      </span>
      {off ? (
        <>
          <s className="font-mono text-sm tabular-nums text-muted">
            <span className="sr-only">Was </span>
            {formatPrice(product.regularPrice!)}
          </s>
          <span className="rounded-sm bg-clay px-1.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            {off}% off
          </span>
        </>
      ) : null}
    </p>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-paper-2">
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-sans text-xl leading-tight tracking-tight group-hover:text-clay-deep">
          {product.name}
        </h3>
        <div className="mt-2">
          <ProductPrice product={product} />
        </div>
      </Link>
    </article>
  );
}
