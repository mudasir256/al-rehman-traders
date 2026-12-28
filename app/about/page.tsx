import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { counterPhotos } from "@/lib/catalog";
import { phones, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "About",
  description:
    "Al-Rehman Traders is a printing and advertising house in Lahore, led by CEO Abdul Rehman. Digital and offset print, signage, acrylic, neon, apparel, packaging and corporate gifts.",
};

const promises = [
  {
    title: "A proof before print",
    body: "You approve the layout on screen first. Nothing goes on paper, acrylic or flex until you say it is right.",
  },
  {
    title: "Rates written down",
    body: "The rate list is public. What is quoted is what is paid — no machine charge added at the counter.",
  },
  {
    title: "Rates for resellers",
    body: "Advertising agencies, designers and print resellers get partner pricing on repeat work.",
  },
  {
    title: "Free design help",
    body: "Bring a logo, a sketch or a sentence. The design desk turns it into print-ready artwork.",
  },
];

const machines = [
  "Digital & offset press",
  "Silk screen printing",
  "UV flatbed printing",
  "Panaflex banner press",
  "Laser & metal engraving",
  "DTF & sublimation",
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader kicker="About · Lahore" title="The people behind the print.">
        Al-Rehman Traders is a printing and advertising house in Lahore — cards
        and flyers, signage and neon, acrylic, apparel, packaging and the
        corporate gifts that leave with a name on them.
      </PageHeader>

      <section aria-labelledby="ceo-title" className="border-t border-ink/15 bg-paper-2 py-16 md:py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[1199/1312] overflow-hidden rounded-lg bg-espresso">
              <Image
                src="/team/abdul-rehman.jpg"
                alt="Abdul Rehman, CEO of Al-Rehman Traders, at his desk in front of the company's gold logo"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay-deep">
              Chief Executive Officer
            </p>
            <h2
              id="ceo-title"
              className="mt-3 font-sans text-[clamp(2.6rem,5vw,4.4rem)] font-semibold leading-[0.92] tracking-[-0.035em]"
            >
              Abdul Rehman
            </h2>
            <p className="mt-6 max-w-[46ch] font-serif text-xl leading-relaxed text-ink/80">
              Abdul Rehman runs Al-Rehman Traders and still looks over the work
              that leaves the counter. The shop was built on a simple idea: a
              customer should know the price before the order, see a proof
              before the print, and get the job on the day it was promised.
            </p>
            <p className="mt-4 max-w-[46ch] font-serif text-xl leading-relaxed text-ink/80">
              Startups, shops, schools, clinics and corporate offices across
              Lahore come back for cards, boards, flags and gifts — and for
              a straight answer on the phone.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="clay">
                <a
                  href={`https://wa.me/${phones.ceo.wa}?text=${encodeURIComponent("Assalam o Alaikum Abdul Rehman sahab,")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  WhatsApp the CEO
                </a>
              </Button>
              <a href={`tel:${phones.ceo.tel}`} className="inline-flex min-h-11 items-center font-sans text-2xl tracking-tight">
                {phones.ceo.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-clay-deep">How we work</p>
            <h2 className="mt-4 max-w-[12ch] font-sans text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
              Speed, care, no surprises.
            </h2>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {promises.map((item, index) => (
              <div key={item.title} className="border-t border-ink/15 pt-5">
                <p className="font-mono text-xs text-clay-deep">0{index + 1}</p>
                <h3 className="mt-2 font-sans text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-2 font-serif text-lg leading-relaxed text-ink/75">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso py-16 text-paper md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay">Our mission</p>
            <p className="mt-4 font-serif text-2xl leading-snug text-paper/90 md:text-3xl">
              To give Pakistani startups, shops and companies printing that is
              fast, dependable and fairly priced.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay">Our vision</p>
            <p className="mt-4 font-serif text-2xl leading-snug text-paper/90 md:text-3xl">
              To be the print house Lahore trusts first — built on careful
              quality checks and customers who return.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-clay-deep">In-house</p>
              <h2 className="mt-4 max-w-[12ch] font-sans text-[clamp(2.2rem,4vw,3.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
                Machines and stock on site.
              </h2>
              <ul className="mt-8 space-y-2 font-serif text-lg">
                {machines.map((machine) => (
                  <li key={machine} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-clay" aria-hidden />
                    {machine}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-8">
              {counterPhotos.slice(0, 4).map((photo, index) => (
                <figure key={photo.src} className={index === 0 ? "col-span-2" : undefined}>
                  <div className={`relative overflow-hidden rounded-lg ${index === 0 ? "aspect-[16/7]" : "aspect-[4/3]"}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={index === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/15 bg-paper-2">
        <div className="wrap flex flex-col items-start gap-6 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <h2 className="max-w-[18ch] font-sans text-4xl tracking-tight md:text-5xl">
            See the rates, or talk to the desk.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/rates">Rate list</Link>
            </Button>
            <Button asChild variant="clay">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
