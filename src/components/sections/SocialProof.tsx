"use client";

import Reveal from "@/components/motion/Reveal";

const LOGOS = [
  { src: "/images/flutterwave.svg",  alt: "Flutterwave",         width: 409, height: 64 },
  { src: "/images/hermitage.svg",    alt: "The Hermitage Hotel",  width: 196, height: 64 },
  { src: "/images/paypal.svg",       alt: "PayPal",               width: 246, height: 64 },
  { src: "/images/burger-king.svg",  alt: "Burger King",          width: 60,  height: 64 },
];

export default function SocialProof() {
  return (
    <section className="bg-white px-5 md:px-6 lg:px-[120px] py-[40px] md:py-[80px]">
      <div className="flex flex-col items-center gap-8 md:gap-10">
        <Reveal y={20}>
          <p className="text-sm font-medium leading-6 tracking-widest text-text-tertiary uppercase">
            Partners With
          </p>
        </Reveal>

        <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-x-3 md:gap-x-16 gap-y-8 overflow-x-auto w-full pb-2 md:pb-0">
          {LOGOS.map((logo, i) => (
            <Reveal key={logo.alt} delay={i * 0.08} y={20}>
              <div
                role="img"
                aria-label={logo.alt}
                className="h-6 md:h-16 shrink-0"
                style={{
                  aspectRatio: `${logo.width} / ${logo.height}`,
                  backgroundColor: '#D0D5DD',
                  WebkitMask: `url(${logo.src}) no-repeat center / contain`,
                  mask: `url(${logo.src}) no-repeat center / contain`,
                }}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
