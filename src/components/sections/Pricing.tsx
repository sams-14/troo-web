"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CheckCircle from "@/components/ui/CheckCircle";
import Reveal from "@/components/motion/Reveal";
import SplitLines from "@/components/motion/SplitLines";
import { cn } from "@/lib/utils";

type Cycle = "Quarterly" | "Yearly";

const PLANS = [
  {
    name: "Basic",
    quarterly: 18000,
    yearly: 57600,
    blurb: "Ideal for 1–2 locations getting started.",
    features: ["Up to 2 business locations", "5 staff accounts", "QR Ordering"],
    popular: false,
  },
  {
    name: "Essential",
    quarterly: 30000,
    yearly: 96000,
    blurb: "Ideal for 1–5 locations ready to scale operations.",
    features: ["Up to 5 business locations", "20 staff accounts", "QR Ordering"],
    popular: true,
  },
  {
    name: "Premium",
    quarterly: 90000,
    yearly: 288000,
    blurb: "For multi-location groups (6+) with custom needs.",
    features: ["Over 6+ business locations", "Unlimited staff accounts", "QR Ordering"],
    popular: false,
  },
];

const fmt = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });

const DIGIT_H = 46; // matches leading-[46px] on the price element

function RollingChar({ ch }: { ch: string }) {
  if (!/[0-9]/.test(ch)) {
    return (
      <span style={{ display: "inline-block", height: DIGIT_H, lineHeight: `${DIGIT_H}px` }}>
        {ch}
      </span>
    );
  }
  const idx = parseInt(ch, 10);
  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        height: DIGIT_H,
        verticalAlign: "top",
      }}
    >
      <motion.span
        style={{ display: "flex", flexDirection: "column" }}
        animate={{ y: -idx * DIGIT_H }}
        initial={false}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
          <span
            key={d}
            style={{ display: "block", height: DIGIT_H, lineHeight: `${DIGIT_H}px`, textAlign: "center" }}
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function AnimatedPrice({ value }: { value: number }) {
  const str = fmt(value);
  return (
    <span style={{ display: "inline-flex", alignItems: "flex-start" }}>
      {str.split("").map((ch, i) => (
        <RollingChar key={i} ch={ch} />
      ))}
    </span>
  );
}

export default function Pricing() {
  const [cycle, setCycle] = useState<Cycle>("Quarterly");

  return (
    <section className="bg-white px-5 md:px-6 lg:px-[200px] py-[40px] md:py-[80px]">
      {/* Header */}
      <div className="flex flex-col items-center gap-5 text-center md:max-w-[900px] mx-auto">
        <SplitLines
          as="h2"
          className="font-display font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.05] text-text-headings"
          lines={[<>Pricing</>]}
        />
        <Reveal delay={0.1} y={24}>
          <p className="max-w-[720px] text-base leading-[1.5] text-text-headings">
            Choose the plan that best suits your business needs.
          </p>
        </Reveal>

        {/* Billing toggle */}
        <div className="flex items-center bg-[#f2f4f7] border border-border-divider rounded-[24px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.08)] p-1">
          {/* Quarterly */}
          <button
            onClick={() => setCycle("Quarterly")}
            className="relative px-5 py-1.5 text-sm font-medium leading-5 whitespace-nowrap"
          >
            {cycle === "Quarterly" && (
              <motion.div
                layoutId="toggle-pill"
                className="absolute inset-0 bg-white rounded-[20px]"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <span className={cn(
              "relative z-10 transition-colors duration-200",
              cycle === "Quarterly" ? "text-text-headings" : "text-text-tertiary"
            )}>
              Quarterly
            </span>
          </button>

          {/* Yearly + Save 20% badge */}
          <button
            onClick={() => setCycle("Yearly")}
            className="relative flex items-center gap-2 pl-5 pr-2 py-1.5 text-sm font-medium leading-5 whitespace-nowrap"
          >
            {cycle === "Yearly" && (
              <motion.div
                layoutId="toggle-pill"
                className="absolute inset-0 bg-white rounded-[20px]"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <span className={cn(
              "relative z-10 transition-colors duration-200",
              cycle === "Yearly" ? "text-text-headings" : "text-text-tertiary"
            )}>
              Yearly
            </span>
            <span className="relative z-10 bg-white rounded-bl-[2px] rounded-br-[24px] rounded-tl-[2px] rounded-tr-[24px] px-2 py-[2px] text-xs font-medium italic leading-[1.5] text-text-on-disable whitespace-nowrap">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="mt-10 md:mt-[80px] grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
        {PLANS.map((p, i) => {
          const price = cycle === "Quarterly" ? p.quarterly : p.yearly;
          const period = cycle === "Quarterly" ? "/quarter" : "/year";

          return (
            <Reveal
              key={p.name}
              delay={i * 0.12}
              y={48}
              className={cn(
                "flex flex-col bg-white border rounded-[24px] overflow-hidden md:transition-all md:duration-200 md:ease-out md:hover:-translate-y-1.5 md:hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)]",
                p.popular ? "border-[1.5px] border-black" : "border-border-subtle",
                p.popular ? "h-[450px]" : "h-[420px]"
              )}
            >
              {/* Card top */}
              <div className="flex flex-col gap-6 px-5 py-6 border-b border-border-divider">
                <div className="flex flex-col gap-5">
                  {/* Plan name row */}
                  <div className="flex items-center gap-3">
                    <p className={cn(
                      "flex-1 font-mono text-base uppercase tracking-[-0.32px]",
                      p.popular ? "text-text-headings" : "text-text-secondary"
                    )}>
                      {p.name}
                    </p>
                    {p.popular && (
                      <span className="relative overflow-hidden bg-white border border-border-divider shadow-[0px_2px_2px_rgba(0,0,0,0.08)] px-2 py-[6px] rounded-2xl text-sm font-medium leading-5 text-text-tertiary whitespace-nowrap">
                        MOST POPULAR
                        <motion.span
                          className="absolute inset-0 -skew-x-12"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.75) 50%, transparent 100%)",
                            width: "50%",
                          }}
                          animate={{ x: ["-120%", "280%"] }}
                          transition={{
                            duration: 1.2,
                            ease: "easeInOut",
                            repeat: Infinity,
                            repeatDelay: 3,
                          }}
                        />
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex items-end gap-1">
                    <p className="font-semibold text-[36px] leading-[46px] text-text-headings">
                      <AnimatedPrice value={price} />
                    </p>
                    <p className={cn(
                      "py-1 text-sm font-medium leading-5",
                      p.popular ? "text-text-headings" : "text-text-tertiary"
                    )}>
                      {period}
                    </p>
                  </div>

                  {/* Blurb */}
                  <p className={cn(
                    "text-sm font-medium leading-5",
                    p.popular ? "text-text-headings" : "text-text-secondary"
                  )}>
                    {p.blurb}
                  </p>
                </div>

                {/* CTA */}
                <button className="h-10 w-full rounded-xl border border-border-subtle bg-white text-sm font-medium leading-5 text-text-headings shadow-[0px_1px_2px_rgba(0,0,0,0.04)] hover:bg-surface-primary-subtle transition-colors">
                  Sign up
                </button>
              </div>

              {/* Features */}
              <div className="flex flex-col gap-4 px-5 py-6">
                {p.features.map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <CheckCircle variant="dark" />
                    <p className={cn(
                      "text-sm font-medium leading-5",
                      p.popular ? "text-text-headings" : "text-text-secondary"
                    )}>
                      {f}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
