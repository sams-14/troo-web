"use client";

/**
 * Springs.estate-style line reveal — wraps each line in a mask that
 * slides up from below on scroll. Uses a manual split (split children by
 * <br/>) so we don't need SplitText (which is paid).
 */

import { useLayoutEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

type Props = {
  lines: (string | ReactNode)[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
};

export default function SplitLines({
  lines,
  className,
  lineClassName,
  as: Tag = "h2",
  delay = 0,
  stagger = 0.08,
  style,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const innerLines = el.querySelectorAll<HTMLElement>("[data-line]");
    const ctx = gsap.context(() => {
      gsap.set(innerLines, { yPercent: 110 });
      gsap.to(innerLines, {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger,
        delay,
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      });
    });
    return () => ctx.revert();
  }, [delay, stagger]);

  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} className={cn(className)} style={style}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <span data-line className={cn("block will-change-transform", lineClassName)}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
