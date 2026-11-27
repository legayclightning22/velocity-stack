'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEFORE_AFTER_ROWS } from '@/data/homepage';

gsap.registerPlugin(ScrollTrigger);

export function BeforeAfterMatrix() {
  const [mode, setMode] = useState<'spec' | 'data'>('spec');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.xcd-ba-row', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="border-b border-white/[0.08] bg-[#0D0F14]/60">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
              ENGINEERING PROOF // STOCK VS. XCD
            </div>
            <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
              BEFORE VS. WITH XCD.
            </h2>
          </div>

          {/* Bracketed View Switcher */}
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em]">
            <button
              type="button"
              onClick={() => setMode('spec')}
              className={`px-3 py-2 border cursor-pointer transition-colors ${
                mode === 'spec'
                  ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                  : 'border-white/10 text-[#8B92A0] hover:text-[#F3F4F6]'
              }`}
            >
              {mode === 'spec' ? '[·] SPEC VIEW' : '[ ] SPEC VIEW'}
            </button>
            <button
              type="button"
              onClick={() => setMode('data')}
              className={`px-3 py-2 border cursor-pointer transition-colors ${
                mode === 'data'
                  ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                  : 'border-white/10 text-[#8B92A0] hover:text-[#F3F4F6]'
              }`}
            >
              {mode === 'data' ? '[·] TRACK DATA' : '[ ] TRACK DATA'}
            </button>
          </div>
        </div>

        <div className="mt-8 border border-white/10 bg-[#060709]">
          {/* Header Row */}
          <div className="hidden md:grid grid-cols-12 border-b border-white/10 font-mono text-[11px] tracking-[0.18em] text-[#8B92A0] bg-[#14171F]/60">
            <div className="col-span-3 p-4 border-r border-white/10">SYSTEM</div>
            <div className="col-span-4 p-4 border-r border-white/10">STOCK FACTORY</div>
            <div className="col-span-5 p-4 text-[#E11D2E]">WITH XCD INDUSTRIES</div>
          </div>

          {BEFORE_AFTER_ROWS.map((row) => (
            <div
              key={row.system}
              className="xcd-ba-row grid grid-cols-1 md:grid-cols-12 border-b last:border-b-0 border-white/[0.08]"
            >
              <div className="md:col-span-3 p-5 md:border-r border-white/[0.08] font-mono text-xs uppercase tracking-[0.16em] text-[#F3F4F6] bg-[#0D0F14]/40">
                {row.system}
              </div>

              <div className="md:col-span-4 p-5 md:border-r border-white/[0.08] text-sm text-[#8B92A0]">
                {mode === 'spec' ? (
                  <p className="leading-relaxed">{row.stock}</p>
                ) : (
                  <span className="inline-block font-mono text-xs tracking-[0.12em] px-2.5 py-1 border border-white/10 bg-[#14171F] text-[#8B92A0]">
                    {row.stockMetric}
                  </span>
                )}
              </div>

              <div className="md:col-span-5 p-5 bg-[#14171F]/35 border-l-2 border-l-[#E11D2E]">
                {mode === 'spec' ? (
                  <p className="text-sm font-medium text-[#F3F4F6] leading-relaxed">
                    {row.withXcd}
                  </p>
                ) : (
                  <span className="inline-block font-mono text-xs tracking-[0.12em] px-2.5 py-1 border border-[#E11D2E]/50 bg-[#E11D2E]/10 text-[#F3F4F6]">
                    {row.xcdMetric}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
