"use client";

import Reveal from "@/components/motion/Reveal";
import SplitLines from "@/components/motion/SplitLines";

const FEATURES = [
  {
    n: "01",
    title: "Analytics & Reporting",
    body: "See every sale, every shift, and every menu item's performance in one place. Make smarter decisions with real-time data that actually reflects how your business runs.",
  },
  {
    n: "02",
    title: "Inventory Management",
    body: "Track ingredients, recipes, and stock counts in real time. Get alerts before you run out, and close out perfect counts in minutes — not midnight.",
  },
  {
    n: "03",
    title: "Staff & Roles",
    body: "Give every team member exactly the access they need. Clock-in, shift reports, and tip-splitting handled in one place.",
  },
];

export default function Features() {
  return (
    <section className="bg-surface-primary-subtle pt-[40px] md:pt-[300px] pb-[40px] md:pb-[80px]">
      {/* Heading */}
      <div className="flex flex-col items-center gap-5 text-center px-5 md:px-6 mx-auto md:max-w-[900px]">
        <SplitLines
          as="h2"
          className="font-display font-semibold text-[32px] md:text-[56px] leading-[1.05] text-text-headings"
          lines={[<>Built for how restaurants</>, <>actually run.</>]}
        />
        <Reveal delay={0.1} y={24}>
          <p className="max-w-[720px] text-base leading-[1.5] text-text-secondary">
            From the front counter to the back of house, Troo gives your team the tools
            to move faster, serve better, and stay in control — every shift, every service.
          </p>
        </Reveal>
      </div>

      {/* Feature columns */}
      <div className="mt-10 md:mt-20 px-5 md:px-6 lg:px-[200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          {FEATURES.map((f, i) => (
            <Reveal key={f.n} delay={i * 0.12} y={48} className="flex flex-col gap-5 md:gap-16 p-0 md:p-5">
              <p className="font-code text-sm text-text-tertiary">[ {f.n} ]</p>
              <div className="flex flex-col gap-3">
                <p className="font-sans font-semibold text-[20px] md:text-2xl leading-tight text-text-headings break-words">
                  {f.title}
                </p>
                <p className="font-sans text-[14px] md:text-base leading-[1.5] text-text-secondary break-words">
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
