import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PackageGrid, StartupOffer } from "@/components/packages";

export const metadata: Metadata = {
  title: "Branding Packages",
  description:
    "Startup and corporate branding packages from Al-Rehman Traders, Lahore: Business Launch Kit Rs. 8,500, Business Growth Kit, Corporate Branding Bundle, Product Brand Starter Kit and Retail & Event Visibility Kit.",
};

export default function PackagesPage() {
  return (
    <main>
      <PageHeader kicker="Packages · Lahore" title="One order, the whole set.">
        Cards, letterheads, envelopes, stamps, labels and display pieces,
        bundled at a single price. Pick the kit that fits the stage your
        business is at.
      </PageHeader>

      <section className="pb-14 md:pb-20">
        <div className="wrap">
          <StartupOffer />
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper-2 py-16 md:py-24">
        <div className="wrap">
          <PackageGrid />
          <p className="mt-10 max-w-[56ch] font-serif text-lg leading-relaxed text-ink/75">
            Need a different mix? Send the list on WhatsApp and the desk will
            price it as one package.
          </p>
        </div>
      </section>
    </main>
  );
}
