"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitLines from "@/components/motion/SplitLines";
import MagneticButton from "@/components/motion/MagneticButton";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Slow parallax drift on the hero background
      gsap.to(ref.current!.querySelector(".hero-bg"), {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      // Subtitle + CTAs fade in after the headline
      gsap.from(ref.current!.querySelectorAll(".hero-fade"), {
        y: 28,
        opacity: 0,
        duration: 1.1,
        delay: 0.5,
        stagger: 0.15,
        ease: "expo.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[800px] md:h-[900px] w-full overflow-hidden bg-black text-white"
    >
      {/* Background */}
      <div className="hero-bg absolute inset-0 -z-0">
        <Image
          src="/images/hero-new.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <SplitLines
          as="h1"
          className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.02em] md:text-[64px] lg:text-[80px] xl:text-[90px] max-w-[900px]"
          lines={[
            <>Run Your <em className="font-serif font-normal italic">Restaurant</em></>,
            <>Like You Own It.</>,
          ]}
          stagger={0.12}
        />

        <p className="hero-fade mt-6 md:mt-8 max-w-[720px] text-[14px] md:text-lg leading-[1.5] text-white/95">
          The all-in-one POS and restaurant Operating System built for Africa,
          offline-ready, locally integrated, and designed for the way you actually work.
        </p>

        <div className="hero-fade mt-6 md:mt-8 flex flex-col gap-4 md:flex-row md:gap-5 w-[250px] md:w-auto">
          <MagneticButton
            href="#start"
            className="rounded-xl bg-white px-5 py-4 text-lg font-medium leading-[26px] text-text-headings shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-white/95 transition text-center"
          >
            Start For Free
          </MagneticButton>
          <MagneticButton
            href="#demo"
            className="rounded-xl bg-white px-5 py-4 text-lg font-medium leading-[26px] text-text-headings shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-white/95 transition"
          >
            Request A Demo
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
