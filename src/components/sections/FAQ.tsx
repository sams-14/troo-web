"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplitLines from "@/components/motion/SplitLines";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Is Troo only for restaurants?",
    a: "Troo is built for restaurants but also works for cafés, food trucks, fast-food chains, lounges, and hotels — anywhere food is served and operations need to run smoothly.",
  },
  {
    q: "Can I have all my employees on Troo?",
    a: "Yes. Every plan supports multiple staff accounts with role-based permissions, so cashiers, kitchen staff, managers, and owners each get exactly the access they need.",
  },
  {
    q: "How does the QR code system work on Troo?",
    a: "Guests scan a QR code on the table, browse your menu in their browser, place an order, and pay — all without downloading anything. Orders flow straight into your kitchen and POS.",
  },
  {
    q: "Do I have to Purchase Every Product in the Troo Ecosystem to Onboard on Troo?",
    a: "No. Start with what you need today — Register or QR Ordering — and add modules like KDS, Kiosk, or Admin Portal as your business grows.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-[#F9FAFB] px-5 md:px-6 lg:px-[120px] py-[40px] md:py-20">
      <div className="flex flex-col items-center text-center md:max-w-[900px] mx-auto">
        <SplitLines
          as="h2"
          className="font-display font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.1] text-text-headings tracking-[-0.02em] md:max-w-[592px]"
          lines={[<>Frequently Asked</>, <>Questions</>]}
          stagger={0.1}
        />
      </div>

      <div className="mt-10 md:mt-20 max-w-[800px] mx-auto flex flex-col gap-3">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className={cn(
                "rounded-[20px] border border-border-divider bg-white overflow-hidden transition-all duration-200 hover:border-border-default hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:-translate-y-0.5",
                isOpen && "border-border-default"
              )}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-start gap-2 p-5 text-left"
              >
                <p className="flex-1 text-[14px] md:text-base font-medium leading-[1.5] text-text-headings">
                  {item.q}
                </p>
                <span
                  className={cn(
                    "shrink-0 w-6 h-6 flex items-center justify-center transition-transform duration-500",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden
                >
                  <svg width="14" height="9" viewBox="0 0 14 9" fill="none">
                    <path
                      d="M1 1L7 7L13 1"
                      stroke="#101828"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-[14px] md:text-base font-normal leading-[1.5] text-[#475467]">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
