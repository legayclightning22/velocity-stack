'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { BracketButton } from '@/components/ui/BracketButton';
import { OrderSteps } from '@/components/ui/OrderSteps';
import { WA } from '@/lib/whatsapp';

export function OriginAndCloser() {
  const magRef = useRef<HTMLAnchorElement>(null);

  const onMagMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = magRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    gsap.to(el, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
  };

  const onMagLeave = () => {
    if (!magRef.current) return;
    gsap.to(magRef.current, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <>
      {/* Chapter 04 — Why We Built This */}
      <section className="border-b border-white/[0.08] bg-[#0D0F14]/45">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                CHAPTER 04 // WHY WE BUILT THIS
              </div>
              <div className="p-4 border border-white/10 bg-[#060709] font-mono text-[11px] leading-relaxed text-[#8B92A0] space-y-2">
                <div>LOCATION: BENGALURU, INDIA</div>
                <div>CIRCUITS: SOUTH INDIA TRACKS</div>
                <div>FOCUS: INTAKE · APEX OS · E20</div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
                BUILT BECAUSE IMPORTED PARTS WERE OVERPRICED—AND STOCK WAS TOO SLOW.
              </h2>
              <p className="font-sans text-base md:text-lg leading-relaxed text-[#8B92A0]">
                XCD Industries started right on the garage floor and South Indian karting and
                racing circuits in Bengaluru. Frustrated by restrictive emissions airboxes, bikes
                running dangerously lean on India&apos;s E20 fuel transition, and ₹30,000+ imported
                electronics that still couldn&apos;t shift cleanly at low RPM, we opened CAD, fired
                up carbon-fiber composite printers, wired custom dual-processor boards, dumped stock
                ECU binaries on a workbench, and tested every revision on real roads and track days
                until the numbers—and the feel—spoke for themselves.
              </p>
              <div>
                <BracketButton href="/about/" label="READ THE FULL STORY →" variant="outline" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Closer */}
      <section className="bg-[#060709] border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-3">
              DIRECT ENGINEER ORDERING // +91 9741523704
            </div>
            <h2 className="font-display-xcd text-3xl md:text-6xl font-extrabold text-[#F3F4F6]">
              NO MIDDLEMEN. NO TICKET QUEUES. TALK TO THE ENGINEER.
            </h2>
            <p className="mt-5 font-sans text-base md:text-lg text-[#8B92A0] max-w-2xl">
              Tell us your bike, your current mods, and how you ride. We match the exact velocity
              stack, electronics module, or ECU map—and ship across India.
            </p>

            <div className="mt-8">
              <a
                ref={magRef}
                href={WA.home}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={onMagMove}
                onMouseLeave={onMagLeave}
                className="inline-flex items-center gap-3 bg-[#E11D2E] hover:bg-[#DC2626] text-[#F3F4F6] font-mono text-sm uppercase tracking-[0.18em] px-8 py-5 transition-colors"
              >
                <span>[ ORDER ON WHATSAPP · +91 9741523704 → ]</span>
              </a>
            </div>
          </div>

          <OrderSteps className="mt-12" />
        </div>
      </section>
    </>
  );
}
