"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useLenis } from "@/components/smooth-scroll";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export type QuoteLine = {
  key: string;
  name: string;
  unitPrice: number;
  qty: number;
  unit: string;
  extra?: number;
  extraLabel?: string;
};

type QuoteContextValue = {
  lines: QuoteLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (line: QuoteLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);
const STORAGE_KEY = "art-quote-v1";

export function lineTotal(line: QuoteLine) {
  return line.unitPrice * line.qty + (line.extra ?? 0);
}

const EMPTY: QuoteLine[] = [];
const listeners = new Set<() => void>();
let cache: QuoteLine[] | null = null;

function readLines(): QuoteLine[] {
  if (cache) return cache;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    cache = saved ? (JSON.parse(saved) as QuoteLine[]) : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function writeLines(update: (current: QuoteLine[]) => QuoteLine[]) {
  cache = update(readLines());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Private mode: the quote lives for this visit only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const lines = useSyncExternalStore(subscribe, readLines, () => EMPTY);
  const [open, setOpen] = useState(false);

  const add = useCallback((line: QuoteLine) => {
    writeLines((current) => {
      const existing = current.find((item) => item.key === line.key);
      if (!existing) return [...current, line];
      return current.map((item) =>
        item.key === line.key ? { ...item, qty: item.qty + line.qty } : item,
      );
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    writeLines((current) =>
      current.map((item) => (item.key === key ? { ...item, qty: Math.max(1, qty) } : item)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    writeLines((current) => current.filter((item) => item.key !== key));
  }, []);

  const clear = useCallback(() => writeLines(() => EMPTY), []);

  const value = useMemo(
    () => ({
      lines,
      count: lines.length,
      total: lines.reduce((sum, line) => sum + lineTotal(line), 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, open, add, setQty, remove, clear],
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDrawer />
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote must be used inside QuoteProvider");
  return context;
}

export function quoteMessage(lines: QuoteLine[], total: number) {
  const rows = lines.map((line, index) => {
    const extra = line.extra ? ` + ${line.extraLabel ?? "extra"} ${formatPrice(line.extra)}` : "";
    return `${index + 1}. ${line.name} — ${line.qty} × ${formatPrice(line.unitPrice)} (${line.unit})${extra} = ${formatPrice(lineTotal(line))}`;
  });
  return [
    "Hello Al-Rehman Traders, I would like a quote for:",
    "",
    ...rows,
    "",
    `Estimated total: ${formatPrice(total)}`,
  ].join("\n");
}

export function QuoteButton({ className }: { className?: string }) {
  const { count, setOpen } = useQuote();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={`Open quote list, ${count} ${count === 1 ? "item" : "items"}`}
      className={cn(
        "relative flex h-11 min-w-11 items-center justify-center gap-2 px-1 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-paper/80 transition-colors hover:text-clay",
        className,
      )}
    >
      <span className="hidden sm:inline">Quote</span>
      <span
        aria-hidden
        className={cn(
          "flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs tracking-normal",
          count ? "bg-clay text-ink" : "border border-white/30 text-paper/75",
        )}
      >
        {count}
      </span>
    </button>
  );
}

export function AddToQuote({
  line,
  label = "Add",
  variant = "outline",
  size = "sm",
  className,
}: {
  line: QuoteLine;
  label?: string;
  variant?: "outline" | "clay" | "default";
  size?: "sm" | "default";
  className?: string;
}) {
  const { add } = useQuote();
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => add(line)}
      aria-label={`${label}: ${line.name}`}
    >
      {label}
    </Button>
  );
}

function QuoteDrawer() {
  const { lines, total, open, setOpen, setQty, remove, clear } = useQuote();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="drawer-scrim fixed inset-0 z-50 bg-espresso/45" />
        <Dialog.Content
          data-lenis-prevent
          className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-[min(26rem,92vw)] flex-col border-l border-clay/40 bg-paper shadow-[-28px_0_70px_rgba(42,28,22,0.22)] outline-none"
        >
          <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-4">
            <div>
              <Dialog.Title className="font-sans text-2xl tracking-tight">Your quote</Dialog.Title>
              <Dialog.Description className="font-serif text-sm text-muted">
                Rates from the list. The desk confirms on WhatsApp.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close quote"
              className="flex h-11 w-11 items-center justify-center text-ink"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5">
            {lines.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-sans text-xl tracking-tight">Nothing added yet.</p>
                <p className="mx-auto mt-2 max-w-[28ch] font-serif text-base text-muted">
                  Use “Add” on the rate list, the shop, or the price calculator.
                </p>
              </div>
            ) : (
              <ul>
                {lines.map((line) => (
                  <li key={line.key} className="border-b border-ink/10 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-serif text-base leading-snug">{line.name}</p>
                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        aria-label={`Remove ${line.name}`}
                        className="-mr-2 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center text-muted hover:text-clay-deep"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center border border-ink/20">
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty - 1)}
                          aria-label={`One fewer ${line.name}`}
                          className="flex h-9 w-9 items-center justify-center hover:bg-ink/5"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center font-mono text-sm tabular-nums">
                          {line.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty + 1)}
                          aria-label={`One more ${line.name}`}
                          className="flex h-9 w-9 items-center justify-center hover:bg-ink/5"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                          {formatPrice(line.unitPrice)} {line.unit}
                          {line.extra ? ` + ${formatPrice(line.extra)}` : ""}
                        </p>
                        <p className="font-sans text-lg tabular-nums tracking-tight">
                          {formatPrice(lineTotal(line))}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4 border-t border-ink/10 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Estimated total
              </span>
              <span className="font-sans text-3xl tabular-nums tracking-tight">{formatPrice(total)}</span>
            </div>
            <Button asChild variant="clay" className={cn("w-full", !lines.length && "pointer-events-none opacity-40")}>
              <a
                href={whatsappLink(quoteMessage(lines, total))}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!lines.length}
                tabIndex={lines.length ? undefined : -1}
              >
                <WhatsAppIcon />
                Send quote on WhatsApp
              </a>
            </Button>
            {lines.length ? (
              <button
                type="button"
                onClick={clear}
                className="w-full font-mono text-xs uppercase tracking-[0.16em] text-muted hover:text-ink"
              >
                Clear the list
              </button>
            ) : null}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
