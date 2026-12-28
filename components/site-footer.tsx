import Image from "next/image";
import Link from "next/link";
import { branches, footerNav, phones } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-espresso text-paper">
      <div className="wrap grid gap-12 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Image
            src="/logo.png"
            alt="Al-Rehman Traders"
            width={930}
            height={214}
            className="h-12 w-auto invert"
          />
          <p className="mt-6 max-w-sm font-serif text-lg leading-relaxed text-paper/70">
            Printing and advertisement products. Flex, light, letters, paper, and
            the giveaways that leave with a name on them.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:col-span-7">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-clay">
              The desk
            </p>
            <a href={`tel:${phones.desk.tel}`} className="mt-3 block py-1 font-sans text-2xl font-semibold tracking-tight transition-colors hover:text-clay">
              {phones.desk.display}
            </a>
            <p className="mt-1 font-serif text-sm text-paper/55">{phones.desk.label}</p>
            <a href={`tel:${phones.ceo.tel}`} className="mt-4 block py-1 font-sans text-2xl font-semibold tracking-tight transition-colors hover:text-clay">
              {phones.ceo.display}
            </a>
            <p className="mt-1 font-serif text-sm text-paper/55">{phones.ceo.label}</p>
          </div>
          <div className="space-y-6">
            {branches.map((branch) => (
              <div key={branch.index}>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                  {branch.name} · {branch.area}
                </p>
                <p className="mt-2 font-serif leading-relaxed text-paper/85">
                  {branch.lines.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 pb-24 pt-5 font-mono xl:pb-5 text-xs uppercase tracking-[0.14em] text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© Al-Rehman Traders · Lahore</p>
          <div className="flex flex-wrap gap-x-5">
            {footerNav.map((item) => (
              <Link key={item.href} href={item.href} className="inline-flex min-h-10 items-center transition-colors hover:text-clay">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
