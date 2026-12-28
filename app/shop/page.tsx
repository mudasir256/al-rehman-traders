import type { Metadata } from "next";
import { products } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Order printed products from Al-Rehman Traders, Lahore: business cards, brochures, serum bottle stickers, flex standees, bill books, envelopes, engraved pens, pin badges and custom wall clocks.",
};

export default function ShopPage() {
  return (
    <main>
      <PageHeader kicker="Shop · Popular picks" title="Ready to order.">
        Fixed-price products with the spec written down. Open one, add it to
        your quote, and confirm on WhatsApp.
      </PageHeader>
      <section className="pb-20 md:pb-28">
        <div className="wrap grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
