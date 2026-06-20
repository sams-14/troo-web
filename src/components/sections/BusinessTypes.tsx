"use client";

import { useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const TYPES = [
  {
    label: "Restaurants",
    description:
      "Lorem ipsum dolor sit amet consectetur. Nisl rhoncus tincidunt tincidunt aliquam eget ut. Donec lorem in posuere in neque nulla auctor sit.",
  },
  {
    label: "Cafés & Bakeries",
    description:
      "From cozy corner cafés to artisan bakeries, our platform keeps your orders flowing and your team in sync — morning rush and all.",
  },
  {
    label: "Fast Food",
    description:
      "Speed is your product. Our kiosk and KDS integrations cut ticket times so your team can focus on throughput, not paperwork.",
  },
  {
    label: "Clubs & Lounges",
    description:
      "Late-night operations demand reliability. Troo keeps service running smoothly from the first cocktail to last call.",
  },
  {
    label: "Hotels",
    description:
      "Coordinate room service, restaurants, and bar operations from a single dashboard built for hospitality at scale.",
  },
];

const RESTAURANT_IMG =
  "https://www.figma.com/api/mcp/asset/5a2b841e-d0ac-481a-a977-69cf7048b563";

export default function BusinessTypes() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-type-item]", {
        x: -32,
        opacity: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 72%",
          once: true,
        },
      });
      gsap.from("[data-type-desc]", {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.4,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 72%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative w-full overflow-hidden">
      {/* Invisible on top: fade from white → transparent so upper section bleeds in */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-48 bg-gradient-to-b from-white to-transparent" />

      <div className="flex h-[850px] w-full">
        {/* ── Left panel ── */}
        <div className="relative flex-1 overflow-hidden bg-[#f5e8d1]">
          {/* Business type list */}
          <div className="absolute left-0 top-0 flex w-[756px] max-w-full flex-col py-5">
            {TYPES.map((type, i) => (
              <button
                key={type.label}
                data-type-item
                onClick={() => setActive(i)}
                className="flex w-full items-center px-10 py-3 text-left transition-colors"
              >
                <span
                  className={`font-serif text-[40px] leading-[1.5] transition-colors duration-300 ${
                    active === i
                      ? "text-[#8d771d]"
                      : "text-[#c9c09b] hover:text-[#b0a878]"
                  }`}
                >
                  {type.label}
                </span>
              </button>
            ))}
          </div>

          {/* Description — bottom right of left panel */}
          <div
            data-type-desc
            className="absolute bottom-10 right-10 w-[450px]"
            key={active}
          >
            <p className="font-sans text-base leading-[1.5] text-[#6f5e19]">
              {TYPES[active].description}
            </p>
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="relative flex-1 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={RESTAURANT_IMG}
            alt={TYPES[active].label}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>
    </section>
  );
}
