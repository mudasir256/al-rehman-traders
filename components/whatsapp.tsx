"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

/** Round WhatsApp button pinned to a bottom corner on phones and tablets. */
export function WhatsAppFloat() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  // On the rate list the Add buttons sit on the right, so the button moves left there.
  const left = pathname === "/rates" || pathname.startsWith("/rates/");
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Al-Rehman Traders on WhatsApp"
      initial={reduce ? false : { opacity: 0, scale: 0.6, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(0,0,0,0.35)] ring-4 ring-white/70 transition-transform active:scale-95 xl:hidden",
        left ? "left-4 sm:left-6" : "right-4 sm:right-6",
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
