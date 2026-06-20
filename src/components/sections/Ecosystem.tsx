"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplitLines from "@/components/motion/SplitLines";

const DiagramSVG = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 960 446" xmlns="http://www.w3.org/2000/svg" className={className ?? "w-full h-auto block"}>
    {/* Background connector lines */}
    <path d="M179.5,31 H260.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M439.5,31 H520.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M699.5,31 H780.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M90,61.5 V265 A16,16 0 0 0 106,281 H260.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M350,61.5 V250.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M610,61.5 V250.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M870,61.5 V265 A16,16 0 0 1 854,281 H699.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M439.5,281 H520.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M350,311.5 V330 A16,16 0 0 0 366,346 H464 A16,16 0 0 1 480,362 V382.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>
    <path d="M610,311.5 V330 A16,16 0 0 1 594,346 H496 A16,16 0 0 0 480,362 V382.5" stroke="#143C4B" strokeWidth="1.5" strokeDasharray="4 4" fill="none"/>

    {/* Comet lines */}
    <path d="M179.5,31 H260.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-81" dur="1.8s" begin="0s" repeatCount="indefinite"/>
    </path>
    <path d="M439.5,31 H520.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-81" dur="1.8s" begin="0.6s" repeatCount="indefinite"/>
    </path>
    <path d="M699.5,31 H780.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-81" dur="1.8s" begin="1.2s" repeatCount="indefinite"/>
    </path>
    <path d="M90,61.5 V265 A16,16 0 0 0 106,281 H260.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-383" dur="3.2s" begin="0.1s" repeatCount="indefinite"/>
    </path>
    <path d="M350,61.5 V250.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-189" dur="2.4s" begin="0.5s" repeatCount="indefinite"/>
    </path>
    <path d="M610,61.5 V250.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-189" dur="2.4s" begin="1.0s" repeatCount="indefinite"/>
    </path>
    <path d="M870,61.5 V265 A16,16 0 0 1 854,281 H699.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-383" dur="3.2s" begin="0.6s" repeatCount="indefinite"/>
    </path>
    <path d="M439.5,281 H520.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-81" dur="1.8s" begin="1.4s" repeatCount="indefinite"/>
    </path>
    <path d="M350,311.5 V330 A16,16 0 0 0 366,346 H464 A16,16 0 0 1 480,362 V382.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-187" dur="2.4s" begin="0.3s" repeatCount="indefinite"/>
    </path>
    <path d="M610,311.5 V330 A16,16 0 0 1 594,346 H496 A16,16 0 0 0 480,362 V382.5" stroke="#124F65" strokeWidth="1" strokeLinecap="round" fill="none" strokeDasharray="300 9999">
      <animate attributeName="stroke-dashoffset" from="300" to="-187" dur="2.4s" begin="0.9s" repeatCount="indefinite"/>
    </path>

    {/* Pills */}
    <rect x="0.5" y="0.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="0.5" y="0.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="0s" repeatCount="indefinite"/>
    </rect>
    <text x="90" y="31" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>ONLINE ORDERING</text>

    <rect x="260.5" y="0.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="260.5" y="0.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="0.5s" repeatCount="indefinite"/>
    </rect>
    <text x="350" y="31" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>REGISTER ORDER</text>

    <rect x="520.5" y="0.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="520.5" y="0.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="1.0s" repeatCount="indefinite"/>
    </rect>
    <text x="610" y="31" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>KIOSK ORDER</text>

    <rect x="780.5" y="0.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="780.5" y="0.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="1.5s" repeatCount="indefinite"/>
    </rect>
    <text x="870" y="31" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>QR ORDER</text>

    <rect x="260.5" y="250.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="260.5" y="250.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="0.7s" repeatCount="indefinite"/>
    </rect>
    <text x="350" y="281" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>KDS</text>

    <rect x="520.5" y="250.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="520.5" y="250.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="1.2s" repeatCount="indefinite"/>
    </rect>
    <text x="610" y="281" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>PAYMENT</text>

    <rect x="390.5" y="382.5" width="179" height="61" rx="30.5" fill="#041F29" stroke="#0A2C38" strokeWidth="1"/>
    <rect x="390.5" y="382.5" width="179" height="61" rx="30.5" fill="none" stroke="#124F65" strokeWidth="0.5" strokeDasharray="80 348">
      <animate attributeName="stroke-dashoffset" from="0" to="-428" dur="3.5s" begin="2.0s" repeatCount="indefinite"/>
    </rect>
    <text x="480" y="413" textAnchor="middle" dominantBaseline="central" fill="white" fontWeight="700" letterSpacing="1.1" style={{ fontFamily: "var(--font-fira), 'Fira Code', monospace", fontSize: "14px" }}>ADMIN PORTAL</text>
  </svg>
);

export default function Ecosystem() {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-white md:px-5 py-[40px] md:py-20">
      <div className="relative w-full md:rounded-xl overflow-hidden bg-gradient-to-b from-[#01161f] to-[#021d26] px-5 md:px-6 pb-10 md:pb-16">
        {/* Heading */}
        <SplitLines
          as="h2"
          className="relative mx-auto pt-12 md:pt-20 md:max-w-[634px] text-center font-display font-semibold text-[32px] md:text-[44px] lg:text-[56px] leading-[1.1]"
          lineClassName="text-[#B0CFD9]"
          stagger={0.1}
          lines={[<>Every part contributing</>, <>to the whole</>]}
        />

        {/* Animated Diagram */}
        <div className="mt-12 mx-auto w-full max-w-[960px]">
          <DiagramSVG />
        </div>

        {/* Mobile zoom button — pinned to frame's bottom-right */}
        <button
          className="md:hidden absolute bottom-5 right-5 w-9 h-9 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full text-white/70"
          aria-label="Zoom in on diagram"
          onClick={() => setOpen(true)}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M9 1h4v4M5 13H1V9M13 1l-5 5M1 13l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Mobile fullscreen diagram modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden fixed inset-0 z-[200] bg-[#010f17] flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Close button */}
            <div className="flex items-center justify-between px-5 py-4 shrink-0">
              <p className="text-sm font-medium text-white/60">Ecosystem</p>
              <button
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Scrollable diagram — shown at 2× width so labels are legible */}
            <div className="flex-1 overflow-auto px-4 pb-8 flex items-center">
              <motion.div
                className="min-w-[720px] w-[720px]"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <DiagramSVG className="w-full h-auto block" />
              </motion.div>
            </div>

            {/* Hint */}
            <p className="text-center text-xs text-white/30 pb-5 shrink-0">Scroll to explore</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
