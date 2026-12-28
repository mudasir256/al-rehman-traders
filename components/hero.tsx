"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { phones, services, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const ease = [0.22, 1, 0.36, 1] as const;

const facts = [
  {
    k: "On the bench",
    v: String(services.length).padStart(2, "0"),
    d: "services we run every week",
  },
  {
    k: "Workshops",
    v: "02",
    d: "Lakshmi Chowk and Scheme Mor",
  },
  {
    k: "The desk",
    v: phones.desk.display,
    d: phones.desk.label,
    href: `tel:${phones.desk.tel}`,
  },
  {
    k: "CEO",
    v: phones.ceo.display,
    d: "When the job needs an owner",
    href: `tel:${phones.ceo.tel}`,
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso text-paper">
      <Image
        src="/photos/hero-press.jpg"
        alt="A row of offset printing presses with coloured ink rollers in a print works"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[65%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,17,16,0.97)_0%,rgba(18,17,16,0.88)_38%,rgba(18,17,16,0.35)_72%,rgba(18,17,16,0.55)_100%)]"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-espresso to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-espresso/55 md:hidden" />

      <div className="wrap pb-16 pt-20 md:pb-24 md:pt-28 lg:pt-36">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="flex items-center gap-3 font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-clay">
            <span aria-hidden className="h-px w-10 bg-clay" />
            Lahore · Printing & advertisement
          </p>
          <h1 className="mt-7 max-w-[12ch] text-balance font-sans text-[clamp(3rem,7vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            Printing and signage, cut for the <span className="mark">street</span>.
          </h1>
          <p className="mt-8 max-w-[44ch] font-serif text-lg leading-relaxed text-paper/75 md:text-xl">
            Flex, backlight boards, neon, 3D letters, screen and offset. Mugs,
            flags, and signs made from your own idea. Two workshops in Lahore.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild variant="clay" size="lg">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp the desk
              </a>
            </Button>
            <Button asChild variant="light" size="lg">
              <Link href="/rates">See the rate list</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="border-t border-white/10 bg-espresso/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease }}
      >
        <dl className="wrap grid grid-cols-2 md:grid-cols-4">
          {facts.map((fact, index) => {
            const body = (
              <>
                <dt className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                  {fact.k}
                </dt>
                <dd className="mt-2 font-sans text-xl font-semibold tracking-tight md:text-[1.6rem]">
                  {fact.v}
                </dd>
                <dd className="mt-1 font-serif text-sm text-paper/60">{fact.d}</dd>
              </>
            );
            return (
              <div
                key={fact.k}
                className={`min-w-0 py-6 md:px-6 ${index % 2 === 1 ? "pl-4 md:pl-6" : "pr-4"} ${
                  index > 0 ? "md:border-l md:border-white/10" : "md:pl-0"
                } ${index % 2 === 1 ? "border-l border-white/10" : ""} ${
                  index >= 2 ? "border-t border-white/10 md:border-t-0" : ""
                }`}
              >
                {"href" in fact && fact.href ? (
                  <a href={fact.href} className="block transition-colors hover:text-clay">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </div>
            );
          })}
        </dl>
      </motion.div>
    </section>
  );
}
