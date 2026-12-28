"use client";

import { useId, useState } from "react";
import { URGENT_FEE, formatPrice, rateCategories, unitLabel } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useQuote } from "@/components/quote";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const selectClass =
  "h-12 w-full appearance-none rounded-none border-b border-ink/25 bg-transparent pr-8 font-serif text-lg text-ink outline-none focus:border-espresso";

const quickQty = [1, 2, 5, 10];

export function PriceCalculator() {
  const id = useId();
  const { add } = useQuote();
  const [categoryId, setCategoryId] = useState(rateCategories[0].id);
  const [itemIndex, setItemIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [urgent, setUrgent] = useState(false);

  const category = rateCategories.find((entry) => entry.id === categoryId) ?? rateCategories[0];
  const item = category.items[itemIndex] ?? category.items[0];
  const safeQty = Math.max(1, Number.isFinite(qty) ? qty : 1);
  const fee = urgent ? URGENT_FEE : 0;
  const total = item.price * safeQty + fee;

  const message = [
    "Hello Al-Rehman Traders, price calculator quote:",
    `Item: ${item.name}`,
    `Rate: ${formatPrice(item.price)} ${unitLabel(item.unit)}`,
    `Quantity: ${safeQty}`,
    `Speed: ${urgent ? `Urgent same-day (+${formatPrice(URGENT_FEE)})` : "Standard (3–5 days)"}`,
    `Total: ${formatPrice(total)}`,
  ].join("\n");

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="space-y-8 lg:col-span-7">
        <div className="space-y-2">
          <label htmlFor={`${id}-cat`} className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Category
          </label>
          <select
            id={`${id}-cat`}
            value={categoryId}
            onChange={(event) => {
              setCategoryId(event.target.value);
              setItemIndex(0);
            }}
            className={selectClass}
          >
            {rateCategories.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor={`${id}-item`} className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Item
          </label>
          <select
            id={`${id}-item`}
            value={itemIndex}
            onChange={(event) => setItemIndex(Number(event.target.value))}
            className={selectClass}
          >
            {category.items.map((entry, index) => (
              <option key={entry.name} value={index}>
                {entry.name} — {formatPrice(entry.price)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-3">
          <label htmlFor={`${id}-qty`} className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Quantity ({item.unit === "pack" ? "packs" : "pieces"})
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id={`${id}-qty`}
              type="number"
              inputMode="numeric"
              min={1}
              value={qty}
              onChange={(event) => setQty(Number.parseInt(event.target.value, 10) || 1)}
              className="h-12 w-28 border-b border-ink/25 bg-transparent font-sans text-2xl tabular-nums outline-none focus:border-espresso"
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label="Quick quantity">
              {quickQty.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setQty(value)}
                  aria-pressed={safeQty === value}
                  className={cn(
                    "h-10 min-w-11 rounded-md border px-3 font-mono text-sm tabular-nums transition-colors",
                    safeQty === value
                      ? "border-espresso bg-espresso text-paper"
                      : "border-ink/20 hover:border-ink",
                  )}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        </div>

        <fieldset className="space-y-3">
          <legend className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Production speed
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: false, title: "Standard", sub: "3–5 days · no charge" },
              { value: true, title: "Urgent same-day", sub: `Lahore · + ${formatPrice(URGENT_FEE)}` },
            ].map((option) => (
              <label
                key={option.title}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                  urgent === option.value ? "border-espresso bg-paper" : "border-ink/15 hover:border-ink/40",
                )}
              >
                <input
                  type="radio"
                  name={`${id}-speed`}
                  checked={urgent === option.value}
                  onChange={() => setUrgent(option.value)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#8a6516]"
                />
                <span>
                  <span className="block font-sans text-lg tracking-tight">{option.title}</span>
                  <span className="block font-serif text-sm text-muted">{option.sub}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="lg:col-span-5" aria-live="polite">
        <div className="rounded-lg bg-espresso p-6 text-paper md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-clay">Your estimate</p>
          <p className="mt-4 font-serif text-lg leading-snug text-paper/90">{item.name}</p>
          <dl className="mt-6 space-y-3 border-t border-paper/15 pt-5 font-mono text-[12px] uppercase tracking-[0.12em]">
            <div className="flex justify-between gap-4">
              <dt className="text-paper/60">Rate</dt>
              <dd className="tabular-nums">
                {formatPrice(item.price)} {unitLabel(item.unit)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-paper/60">Quantity</dt>
              <dd className="tabular-nums">× {safeQty}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-paper/60">Urgent charge</dt>
              <dd className="tabular-nums">{formatPrice(fee)}</dd>
            </div>
          </dl>
          <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-paper/15 pt-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-paper/60">Total</span>
            <span className="font-sans text-[clamp(2rem,4vw,2.8rem)] font-semibold tabular-nums leading-none tracking-tight">
              {formatPrice(total)}
            </span>
          </div>
          <div className="mt-8 grid gap-3">
            <Button
              type="button"
              variant="paper"
              onClick={() =>
                add({
                  key: `calc:${item.name}:${urgent ? "urgent" : "standard"}`,
                  name: urgent ? `${item.name} (urgent)` : item.name,
                  unitPrice: item.price,
                  qty: safeQty,
                  unit: unitLabel(item.unit),
                  extra: fee || undefined,
                  extraLabel: "urgent",
                })
              }
            >
              Add to quote
            </Button>
            <Button asChild variant="clay">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Order on WhatsApp
              </a>
            </Button>
          </div>
          <p className="mt-5 font-serif text-sm leading-relaxed text-paper/65">
            Free design help and a proof before printing. The final rate is
            confirmed by the desk.
          </p>
        </div>
      </aside>
    </div>
  );
}
