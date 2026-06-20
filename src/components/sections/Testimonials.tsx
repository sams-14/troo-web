"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const ITEMS = [
  {
    image: "/images/testimonial-1.png",
    quote:
      "Before Troo, I was doing stock counts at midnight and still finding mistakes by morning. Now I close my books in 10 minutes and actually sleep.",
    name: "Jumoke",
    role: "Owner",
    restaurant: "Eat Betta",
    bg: "bg-brand-cream-100",
    quoteText: "text-brand-cream-text",
    metaText: "text-brand-cream-text-strong",
  },
  {
    image: "/images/testimonial-2.png",
    quote:
      "Order errors dropped the week we switched to Troo. The kitchen gets every ticket right, and my team spends less time fixing mistakes and more time with guests.",
    name: "Annalise",
    role: "Restaurant Manager",
    restaurant: "Nkoyo Kitchen",
    bg: "bg-brand-blue-bg",
    quoteText: "text-brand-blue-text",
    metaText: "text-brand-blue-text-strong",
  },
  {
    image: "/images/testimonial-3.png",
    quote:
      "I used to run orders, inventory, and staff across three different tools and still feel like I was missing something. With Troo, everything's in one place.",
    name: "Habeeb",
    role: "Operations Lead",
    restaurant: "Fingerlings",
    bg: "bg-brand-teal-bg",
    quoteText: "text-brand-teal-text",
    metaText: "text-brand-teal-text-strong",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const slides = Array.from(container.children) as HTMLElement[];
    const observers = slides.map((slide, i) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { root: container, threshold: 0.6 }
      );
      obs.observe(slide);
      return obs;
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="bg-white py-[40px] md:py-24">
      <div className="px-5 md:px-6 lg:px-[120px]">
        <SplitLines
          as="h2"
          className="text-center font-display font-semibold text-[32px] md:text-[56px] leading-tight text-text-headings tracking-[-0.02em]"
          lines={[<>Here&apos;s what our clients</>, <>have to say</>]}
        />
      </div>

      {/* Mobile horizontal carousel */}
      <div className="md:hidden mt-10">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory items-stretch"
          style={{ scrollbarWidth: "none" } as React.CSSProperties}
        >
          {ITEMS.map((t) => (
            <div key={t.name} className="w-screen shrink-0 px-5 snap-start flex">
              <div className={cn("rounded-[20px] p-5 flex flex-col gap-10 w-full", t.bg)}>
                <div className="relative aspect-[362/280] w-full overflow-hidden rounded-[24px]">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col flex-1 gap-5">
                  <p className={cn("font-medium text-[16px] leading-[1.5]", t.quoteText)}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className={cn("flex flex-col gap-2 mt-auto", t.metaText)}>
                    <p className="font-medium text-[16px]">{t.name}</p>
                    <p className="font-normal text-[14px]">{t.role}, {t.restaurant}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Grayscale indicators — active is wider and darker */}
        <div className="flex justify-center items-center gap-2 mt-5">
          {ITEMS.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-6 bg-gray-700" : "w-1.5 bg-gray-300"
              )}
            />
          ))}
        </div>
      </div>

      {/* Desktop grid — unchanged */}
      <div className="hidden md:grid mt-20 grid-cols-3 gap-5 px-6 lg:px-[120px]">
        {ITEMS.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 0.12}
            y={48}
            className={cn(
              "rounded-[40px] p-6 flex flex-col gap-10",
              t.bg
            )}
          >
            <div className="relative aspect-[362/280] w-full overflow-hidden rounded-[24px]">
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="400px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-5">
              <p className={cn("font-medium text-xl leading-[1.5]", t.quoteText)}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className={cn("flex flex-col gap-2", t.metaText)}>
                <p className="font-medium text-lg">{t.name}</p>
                <p className="font-normal text-[16px]">{t.role}, {t.restaurant}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
