"use client";

import Image from "next/image";
import Link from "next/link";
import TrooLogo from "@/components/ui/TrooLogo";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/motion/MagneticButton";

const COLUMNS = [
  {
    title: "BUSINESS TYPE",
    items: [
      "Restaurants",
      "Cafés & Bakeries",
      "Food Trucks",
      "Fast Food",
      "Clubs & Lounges",
      "Hotels",
    ],
  },
  {
    title: "PRODUCTS",
    items: ["Online Ordering", "Kiosk", "QR Ordering", "Register", "KDS"],
  },
  {
    title: "COMPANY",
    items: ["About Us", "Contact"],
  },
  {
    title: "LEGAL",
    items: ["Privacy Policy", "Terms of Service"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* CTA */}
      <div className="px-5 md:px-6 lg:px-[120px] pt-[40px] md:pt-[80px] pb-[40px] md:pb-[80px] flex flex-col items-center gap-5 text-center">
        <SplitLines
          as="h2"
          className="font-display font-semibold text-[32px] md:text-[56px] leading-[1.1] text-white tracking-[-0.02em] md:max-w-[592px]"
          lines={[<>Your restaurant</>, <>deserves better tools</>]}
          stagger={0.1}
        />
        <Reveal delay={0.2} className="mt-3 flex flex-col sm:flex-row gap-5">
          <MagneticButton
            href="#contact"
            className="rounded-xl border border-black bg-white px-4 py-3 text-base font-medium leading-6 text-text-headings hover:bg-white/95 transition"
          >
            Register Business
          </MagneticButton>
          <MagneticButton
            href="#demo"
            className="rounded-xl border border-black bg-white px-4 py-3 text-base font-medium leading-6 text-text-headings hover:bg-white/95 transition"
          >
            Request A Demo
          </MagneticButton>
        </Reveal>
      </div>

      {/* Link columns */}
      <div className="relative z-10 px-5 md:px-6 lg:px-[120px] py-[40px] md:py-[80px] grid grid-cols-2 md:grid-cols-4 gap-10">
        {COLUMNS.map((col, idx) => (
          <Reveal key={col.title} delay={idx * 0.08} y={20} className="flex flex-col gap-5">
            <p className="font-sans font-medium text-[16px] text-white">{col.title}</p>
            <ul className="flex flex-col gap-4">
              {col.items.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-[14px] leading-[1.5] text-white/90 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {/* Wordmark */}
      <div className="relative">
        <div className="px-6 lg:px-[120px] pt-[40px] pb-[40px] md:pt-[80px] md:pb-[80px] flex items-end justify-center opacity-90">
          <TrooLogo color="#ffffff" height={280} className="h-[140px] md:h-[220px] lg:h-[280px] w-auto" />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="px-5 md:px-6 lg:px-[120px] pb-10 flex flex-col-reverse md:flex-row items-center gap-4 md:gap-5">
        <p className="text-[14px] leading-5 text-[#4d515a] whitespace-nowrap">
          © 2026 Troo. All rights reserved.
        </p>
        <div className="flex md:flex-1 items-center md:justify-end gap-4">
          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#101828] hover:bg-[#1a2438] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <rect x="2" y="2" width="20" height="20" rx="6" stroke="white" strokeWidth="1.75"/>
              <circle cx="12" cy="12" r="4.5" stroke="white" strokeWidth="1.75"/>
              <circle cx="17.5" cy="6.5" r="1" fill="white"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex items-center justify-center w-10 h-10 rounded-full bg-[#101828] hover:bg-[#1a2438] transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M6.5 8.5H4V20H6.5V8.5Z" fill="white"/>
              <circle cx="5.25" cy="5.5" r="1.5" fill="white"/>
              <path d="M20 20H17.5V14.25C17.5 12.75 16.75 12 15.5 12C14.25 12 13.5 12.75 13.5 14.25V20H11V8.5H13.5V10C14.1 8.9 15.25 8.25 16.5 8.25C18.5 8.25 20 9.75 20 12.25V20Z" fill="white"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
