'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BREAKTHROUGHS } from '@/data/homepage';

export function BreakthroughsAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="breakthroughs" className="border-b border-white/[0.08] bg-[#060709]">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
              CHAPTERS 01–03 // THE THREE BREAKTHROUGHS
            </div>
            <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
              BUILT FOR THE THROTTLE.
            </h2>
          </div>
          <div className="font-mono text-[11px] tracking-[0.16em] text-[#8B92A0]">
            HOVER OR SELECT PILLAR TO INSPECT
          </div>
        </div>

        {/* Desktop Horizontal Accordion / Mobile Vertical Stack */}
        <div className="mt-8 flex flex-col lg:flex-row border border-white/10 bg-[#0D0F14]">
          {BREAKTHROUGHS.map((item, idx) => {
            const isActive = activeIdx === idx;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                tabIndex={0}
                className={`relative transition-all duration-500 ease-out border-b lg:border-b-0 lg:border-r last:border-b-0 last:border-r-0 border-white/10 p-6 md:p-8 flex flex-col justify-between cursor-pointer focus:outline-none ${
                  isActive
                    ? 'lg:flex-[2.2] bg-[#14171F]'
                    : 'lg:flex-[1] bg-[#0D0F14] hover:bg-[#14171F]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#E11D2E]">
                      {item.num} / {item.category}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] px-2.5 py-1 border border-white/10 bg-[#060709] text-[#F3F4F6]">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display-xcd text-2xl md:text-3xl font-extrabold text-[#F3F4F6]">
                    {item.title}
                  </h3>

                  <p className="mt-3 font-sans text-base font-medium text-[#F3F4F6]/90 italic">
                    &ldquo;{item.tagline}&rdquo;
                  </p>

                  <p
                    className={`mt-4 font-sans text-sm leading-relaxed text-[#8B92A0] transition-opacity duration-300 ${
                      isActive ? 'opacity-100' : 'lg:opacity-75'
                    }`}
                  >
                    {item.summary}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6] hover:text-[#E11D2E] transition-colors"
                  >
                    <span className="text-[#E11D2E]">[</span>
                    <span>{item.cta}</span>
                    <span className="text-[#E11D2E]">→ ]</span>
                  </Link>
                  <span className="font-mono text-[10px] text-[#8B92A0]">
                    {isActive ? 'ACTIVE' : 'INSPECT'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
