import Image from "next/image";
import { formatPrice, rateCategories, unitLabel } from "@/lib/catalog";
import { AddToQuote } from "@/components/quote";

export function RateList() {
  return (
    <div>
      <nav
        aria-label="Rate categories"
        className="sticky top-16 z-30 border-y border-ink/10 bg-paper md:top-[4.5rem]"
      >
        <ul className="wrap flex gap-2 overflow-x-auto py-2.5 font-mono text-xs uppercase tracking-[0.1em] [scrollbar-width:none]">
          {rateCategories.map((category) => (
            <li key={category.id} className="shrink-0">
              <a href={`#${category.id}`} className="inline-flex h-10 items-center whitespace-nowrap rounded-full border border-ink/15 px-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {rateCategories.map((category, index) => (
        <article
          key={category.id}
          id={category.id}
          className={index % 2 === 1 ? "bg-paper-2" : "bg-paper"}
        >
          <div className="wrap grid gap-8 border-b border-ink/10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay-deep">
                {String(index + 1).padStart(2, "0")} / {String(rateCategories.length).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-sans text-3xl tracking-tight md:text-4xl">{category.title}</h2>
              <p className="mt-3 max-w-[34ch] font-serif text-lg leading-relaxed text-ink/75">
                {category.note}
              </p>
              <div className="relative mt-6 hidden aspect-[4/3] overflow-hidden rounded-lg lg:block">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 0px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">{category.title} rates</caption>
                <thead>
                  <tr className="border-b border-ink/20 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    <th scope="col" className="py-3 pr-3 font-normal">Item</th>
                    <th scope="col" className="py-3 pr-3 text-right font-normal">Rate</th>
                    <th scope="col" className="w-[1%] py-3 font-normal">
                      <span className="sr-only">Add to quote</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {category.items.map((item) => (
                    <tr key={item.name} className="border-b border-ink/10 align-middle">
                      <th scope="row" className="py-3.5 pr-3 font-serif text-base font-normal leading-snug md:text-lg">
                        {item.name}
                      </th>
                      <td className="py-3.5 pr-3 text-right">
                        <span className="block whitespace-nowrap font-sans text-lg tabular-nums tracking-tight">
                          {formatPrice(item.price)}
                        </span>
                        <span className="block font-mono text-xs uppercase tracking-[0.14em] text-muted">
                          {unitLabel(item.unit)}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <AddToQuote
                          line={{
                            key: `${category.id}:${item.name}`,
                            name: item.name,
                            unitPrice: item.price,
                            qty: 1,
                            unit: unitLabel(item.unit),
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
