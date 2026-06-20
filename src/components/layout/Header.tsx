"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import TrooLogo from "@/components/ui/TrooLogo";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Products", href: "#products" },
  { label: "Businesses", href: "#businesses" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Mobile floating pill header */}
      <div className="md:hidden fixed top-[28px] left-5 right-5 z-50">
        <div className="flex items-center justify-between p-3 rounded-full bg-black/40 backdrop-blur-[6px]">
          <TrooLogo color="#ffffff" height={28} />
          <button
            aria-label="Open menu"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0"
          >
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden>
              <path d="M1 1h16M1 6h16M1 11h16" stroke="#101828" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop header */}
      <header
        className={cn(
          "hidden md:block fixed top-0 left-0 z-50 w-full transition-all duration-500",
          scrolled ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-white"
        )}
      >
        <div className="flex items-center justify-between px-6 lg:px-[120px] py-6">
          <TrooLogo color="#000000" height={40} />

          <nav className="hidden md:flex items-center gap-5">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-3 font-sans text-sm font-medium text-text-secondary hover:text-text-headings transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#start"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-base font-medium leading-6 text-white hover:bg-text-headings transition-colors"
          >
            Start For Free
          </Link>
        </div>
      </header>
    </>
  );
}
