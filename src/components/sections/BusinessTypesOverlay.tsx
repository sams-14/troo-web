"use client";

/**
 * BusinessTypesOverlay
 *
 * Desktop only: pinned 50/50 split panel with GSAP ScrollTrigger.
 * Hidden on mobile.
 */

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import SplitLines from "@/components/motion/SplitLines";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const TYPES = [
  {
    label: "Restaurants",
    image: "/images/biz/biz-restaurants-tab.webp",
    productLabel: "POS",
    product: "/images/products/product-pos.png",
    description:
      "Full-service kitchens with rich menus and complex orders. Troo keeps tables, tickets, and back-of-house perfectly in sync.",
  },
  {
    label: "Cafés & Bakeries",
    image: "/images/biz/biz-cafes.webp",
    productLabel: "Self Ordering",
    product: "/images/products/product-self-ordering.png",
    description:
      "From cozy corner cafés to artisan bakeries, our platform keeps your orders flowing and your team in sync — morning rush and all.",
  },
  {
    label: "Fast Food",
    image: "/images/biz/biz-fastfood.webp",
    productLabel: "Kiosk",
    product: "/images/products/product-kiosk.png",
    description:
      "Speed is your product. Kiosk and KDS integrations cut ticket times so your team can focus on throughput, not paperwork.",
  },
  {
    label: "Clubs & Lounges",
    image: "/images/biz/biz-clubs.webp",
    productLabel: "KDS",
    product: "/images/products/product-kds.png",
    description:
      "Late-night operations demand reliability. Troo keeps service running smoothly from the first cocktail to last call.",
  },
  {
    label: "Hotels",
    image: "/images/biz/biz-hotels.webp",
    productLabel: "Tablet",
    product: "/images/products/product-tablet.png",
    description:
      "Coordinate room service, restaurants, and bar operations from a single dashboard built for hospitality at scale.",
  },
];

export default function BusinessTypesOverlay() {
  // Desktop refs
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const growTitleRef = useRef<HTMLDivElement>(null);
  const growDescRef = useRef<HTMLParagraphElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const imgWrapRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Mobile refs
  const mobileGrowRef = useRef<HTMLDivElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const mobileWrapRef = useRef<HTMLDivElement>(null);


  const [active, setActive] = useState(0);
  const prevActiveRef = useRef(0);

  // Independent auto-play state for the product card (bottom-right)
  const [cardActive, setCardActive] = useState(0);

  // Mobile: fade + blur background text as overlay scrolls over the sticky bg
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (matchMedia("(min-width: 768px)").matches) return;

    const onScroll = () => {
      if (!mobileOverlayRef.current || !mobileGrowRef.current) return;
      const overlayTop = mobileOverlayRef.current.getBoundingClientRect().top;
      const vh = window.innerHeight;
      // progress: 0 when overlay is at bottom of viewport, 1 when it's 40% up
      const progress = Math.max(0, Math.min(1, (vh - overlayTop) / (vh * 0.4)));
      const opacity = 1 - progress;
      const blur = progress * 10; // px
      mobileGrowRef.current.querySelectorAll<HTMLElement>("h2, p").forEach(el => {
        el.style.opacity = String(opacity);
        el.style.filter = `blur(${blur}px)`;
        el.style.transition = "opacity 0.1s linear, filter 0.1s linear";
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile swipe
  const touchStartX = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) < 40) return;
    setActive(prev =>
      dx < 0
        ? (prev + 1) % TYPES.length
        : (prev - 1 + TYPES.length) % TYPES.length
    );
  };

  // Desktop-only: GSAP clip-path wipe on tab change
  useEffect(() => {
    if (typeof window !== "undefined" && !matchMedia("(min-width: 768px)").matches) return;
    const prev = prevActiveRef.current;
    if (prev === active) return;

    const outWrap = imgWrapRefs.current[prev];
    const inWrap  = imgWrapRefs.current[active];
    if (!inWrap) return;

    gsap.set(inWrap, { clipPath: "inset(0 0 0 100%)", zIndex: 2 });
    gsap.to(inWrap, {
      clipPath: "inset(0 0 0 0%)",
      duration: 1.2,
      ease: "expo.inOut",
      onComplete: () => {
        if (outWrap) gsap.set(outWrap, { clipPath: "inset(0 0 0 100%)", zIndex: 0 });
        gsap.set(inWrap, { zIndex: 1 });
      },
    });

    prevActiveRef.current = active;
  }, [active]);

  // Desktop-only: ScrollTrigger pin + panel reveal
  useLayoutEffect(() => {
    if (!containerRef.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(min-width: 768px)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.set(leftPanelRef.current, { clipPath: "inset(0 0 100% 0)" });
      gsap.set(rightPanelRef.current, { clipPath: "inset(100% 0 0 0)" });

      const labels = leftPanelRef.current!.querySelectorAll<HTMLElement>("button span");
      gsap.set(labels, { opacity: 0, y: 20 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=1500",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(leftPanelRef.current, { clipPath: "inset(0 0 0% 0)", ease: "power2.out", duration: 1 }, 0);
      tl.to(rightPanelRef.current, { clipPath: "inset(0% 0 0 0)", ease: "power2.out", duration: 1 }, 0);
      tl.to(
        [growTitleRef.current, growDescRef.current],
        { opacity: 0, y: -32, duration: 0.8, ease: "power2.out" },
        0
      );
      tl.to(labels, { opacity: 1, y: 0, stagger: 0.08, ease: "power3.out", duration: 0.6 }, 0.5);

      const refresh = () => ScrollTrigger.refresh();
      if (document.fonts) document.fonts.ready.then(refresh);
      window.addEventListener("load", refresh);
      return () => window.removeEventListener("load", refresh);
    }, containerRef);

    return () => ctx.revert();
  }, []);



  return (
    <>
      {/* ══════════════════════════════════════════
          DESKTOP (md+) — original pinned layout
          containerRef must sit directly on this
          element so ScrollTrigger pins correctly.
          ══════════════════════════════════════════ */}
      <div
        ref={containerRef}
        className="hidden md:block relative z-10 h-screen w-full overflow-hidden bg-surface-primary-subtle"
      >
        {/* Background parallax */}
        <div ref={bgRef} className="absolute inset-0 z-0">
          <Image
            src="/images/biz/biz-grow-bg.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#1d1403]/50" />
        </div>

        <div
          ref={growTitleRef}
          className="absolute inset-x-0 top-0 z-10 h-full px-6 lg:px-[120px] pt-[140px] pointer-events-none"
        >
          <SplitLines
            as="h2"
            className="font-serif text-[64px] sm:text-[80px] md:text-[90px] leading-[1] text-brand-cream-300 max-w-[560px]"
            lines={[<>Grow a bigger</>, <>business.</>]}
            stagger={0.12}
          />
        </div>

        <p
          ref={growDescRef}
          className="absolute z-10 bottom-[120px] right-6 lg:right-[120px] max-w-[400px] text-lg leading-[1.5] font-medium text-brand-cream-200 pointer-events-none"
        >
          Our all-in-one operating platform handles the back-end chaos so your
          team can focus on what matters most, giving your guests an unforgettable
          experience.
        </p>

        {/* Left panel */}
        <div
          ref={leftPanelRef}
          className="absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden bg-[#f5e8d1]"
        >
          <div className="absolute left-0 top-[80px] flex flex-col py-5 w-full">
            {TYPES.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActive(i)}
                className="flex w-full items-center px-[40px] py-[12px] text-left"
              >
                <span
                  className={`font-serif text-[40px] leading-[1.5] transition-colors duration-300 ${
                    active === i ? "text-[#8d771d]" : "text-[#c9c09b] hover:text-[#b0a878]"
                  }`}
                >
                  {t.label}
                </span>
              </button>
            ))}
          </div>

          <div className="absolute" style={{ bottom: "40px", right: "40px", width: "450px" }}>
            <div className="grid">
              {TYPES.map((t, i) => (
                <p
                  key={t.label}
                  className="col-start-1 row-start-1 font-sans text-base leading-[1.5] text-[#6f5e19] transition-opacity duration-500"
                  style={{ opacity: active === i ? 1 : 0 }}
                >
                  {t.description}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div
          ref={rightPanelRef}
          className="absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden"
        >
          <div className="absolute inset-0">
            {TYPES.map((t, i) => (
              <div
                key={t.label}
                ref={(el) => { imgWrapRefs.current[i] = el; }}
                className="absolute inset-0"
                style={{
                  clipPath: i === 0 ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)",
                  zIndex:   i === 0 ? 1 : 0,
                }}
              >
                <Image
                  src={t.image}
                  alt={t.label}
                  fill
                  sizes="50vw"
                  className="object-cover"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-black/15" />
              </div>
            ))}
          </div>

          {/* Tab indicator */}
          <div className="absolute left-6 right-6 top-8 z-10 flex flex-col gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-white/70">
              {TYPES[active].productLabel}
            </p>
            <div className="flex justify-between items-center gap-1">
              {TYPES.map((_, i) => (
                <div key={i} className="relative flex-1 h-[2px] rounded-[4px] bg-[#9d582d] overflow-visible">
                  {active === i && (
                    <motion.div
                      layoutId="tab-indicator-pill"
                      className="absolute inset-0 rounded-[4px] bg-[#eca669]"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Product card — auto-plays independently from the left tabs */}
          <div className="absolute bottom-[24px] right-[24px] z-10 w-[250px] h-[230px] rounded-[2px] overflow-hidden bg-[#73330b]">
            {TYPES.map((t, i) => (
              <Image
                key={t.label}
                src={t.product}
                alt={t.productLabel}
                fill
                sizes="250px"
                className="object-contain transition-opacity duration-500"
                style={{ opacity: cardActive === i ? 1 : 0, transform: "translateY(-12px) scale(0.8)" }}
              />
            ))}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 p-3">
              <div className="flex gap-2 w-full">
                {TYPES.map((_, i) => (
                  <div key={i} className="relative flex-1 h-[2px] rounded bg-[#9d582d] overflow-hidden">
                    {/* Completed bars — fully filled */}
                    {i < cardActive && (
                      <div className="absolute inset-0 rounded bg-[#eca669]" />
                    )}
                    {/* Active bar — linear loading fill */}
                    {i === cardActive && (
                      <motion.div
                        key={`card-fill-${cardActive}`}
                        className="absolute inset-y-0 left-0 rounded bg-[#eca669]"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 3, ease: "linear" }}
                        onAnimationComplete={() =>
                          setCardActive((prev) => (prev + 1) % TYPES.length)
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-[14px] font-medium uppercase text-[#f8d2b0] leading-none">
                {TYPES[cardActive].productLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE — sticky background + overlay
          ══════════════════════════════════════════ */}
      <div ref={mobileWrapRef} className="md:hidden">

        {/* 1 — Sticky background */}
        <div
          ref={mobileGrowRef}
          className="sticky top-0 h-screen w-full overflow-hidden z-0"
        >
          <Image
            src="/images/biz/biz-grow-bg.jpeg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#1d1403]/50" />
          <h2 className="absolute top-10 left-5 font-serif text-[48px] leading-[1.1] text-[#fdeba4] max-w-[333px]">
            Grow a bigger business.
          </h2>
          <p className="absolute bottom-10 left-5 right-5 text-[14px] font-medium leading-[1.5] text-[#fdf1be]">
            Our all-in-one operating platform handles the back-end chaos so your
            team can focus on what matters most, giving your guests an
            unforgettable experience.
          </p>
        </div>

        {/* overlay scrolls over sticky bg but stays under the nav (z-50) */}
        <div ref={mobileOverlayRef} className="relative z-[40]">

          {/* 2 — Business type image card */}
          <div className="bg-[#f5e8d1] py-5">
            <div
              className="mx-5 relative overflow-hidden rounded-[2px]"
              style={{ height: 520 }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {TYPES.map((t, i) => (
                <div
                  key={t.label}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: active === i ? 1 : 0 }}
                >
                  <Image
                    src={t.image}
                    alt={t.label}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>
              ))}
              {/* Bottom gradient for page-indicator contrast */}
              <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <div className="flex gap-[7px] w-full">
                  {TYPES.map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-[2px] rounded-[4px] transition-colors duration-500 ${
                        i === active ? "bg-[#e0ba9e]" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 pt-5 pb-3 flex flex-col gap-[10px]">
              <p className="text-[16px] font-medium leading-[24px] text-[#735f10] uppercase tracking-wide">
                {TYPES[active].label}
              </p>
              <p className="text-[16px] font-normal leading-[1.5] text-[#6f5e19]">
                {TYPES[active].description}
              </p>
            </div>
          </div>


        </div>{/* end mobileOverlayRef */}
      </div>{/* end mobileWrapRef */}

    </>
  );
}
