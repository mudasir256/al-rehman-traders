import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { RateList } from "@/components/rate-list";
import { PriceCalculator } from "@/components/price-calculator";
import { SectionIntro } from "@/components/section-intro";

export const metadata: Metadata = {
  title: "Rates & Price Calculator",
  description:
    "Full printing rate list from Al-Rehman Traders, Lahore: visiting cards, flyers, apparel, acrylic boards, neon, stickers, stationery, stamps, flags and gifts — with an instant price calculator.",
};

export default function RatesPage() {
  return (
    <main>
      <PageHeader kicker="Rate list · 2026" title="Every rate, out in the open.">
        Visiting cards to neon boards, priced per pack or per piece. Design
        help is free. Add items to a quote and send it on WhatsApp.
      </PageHeader>

      <RateList />

      <section id="calculator" className="border-t border-ink/15 bg-paper-2 py-20 md:py-28">
        <div className="wrap">
          <SectionIntro index="" label="Price calculator" title="Work out the total.">
            Pick a category, an item and a quantity. Urgent same-day work in
            Lahore adds a flat charge.
          </SectionIntro>
          <PriceCalculator />
        </div>
      </section>
    </main>
  );
}
