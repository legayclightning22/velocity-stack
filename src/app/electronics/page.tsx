import type { Metadata } from 'next';
import { SignalFieldDynamic } from '@/components/three/DynamicCanvases';
import {
  AdaptiveQsDemo,
  DualCoreDiagram,
  FuelAndTrackDisplay,
  TractionControlDemo,
  WheelieDemo,
} from '@/components/sections/ElectronicsDemos';
import { BracketButton } from '@/components/ui/BracketButton';
import { OrderSteps } from '@/components/ui/OrderSteps';
import { ELECTRONICS_FEATURES } from '@/data/electronics';
import { WA } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'XCD-1 Control Unit & APEX OS Motorcycle Electronics',
  description:
    'Universal dual-processor standalone motorcycle electronics running APEX OS: Adaptive Quickshifter, Traction Control, Wheelie Control & Assist, Fuel Correction, and Live Diagnostics.',
};

export default function ElectronicsPage() {
  const [apex, qs, tc, wheelie, fuel] = ELECTRONICS_FEATURES;

  return (
    <div className="relative bg-[#060709]">
      {/* Dark Reactive Ambient Signal Canvas */}
      <SignalFieldDynamic />

      <div className="relative z-10">
        {/* Hero */}
        <section className="pt-28 pb-16 px-5 md:px-10 border-b border-white/[0.08]">
          <div className="mx-auto max-w-[1440px]">
            <div className="inline-flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#8B92A0] bg-[#0D0F14]/85 border border-white/10 px-3.5 py-2 mb-6">
              <span className="text-[#E11D2E]">HARDWARE: XCD-1 CONTROL UNIT</span>
              <span>·</span>
              <span className="text-[#F3F4F6]">SOFTWARE: APEX OS</span>
            </div>

            <h1 className="font-display-xcd text-[clamp(2.5rem,6.5vw,5.8rem)] font-extrabold text-[#F3F4F6] max-w-5xl">
              SUPERBIKE ELECTRONICS. ZERO FACTORY LIMITATIONS.
            </h1>

            <p className="mt-6 font-sans text-base md:text-lg leading-relaxed text-[#F3F4F6]/80 max-w-3xl">
              Meet the <strong className="text-[#F3F4F6]">XCD Control Unit</strong>—a universal,
              dual-processor standalone hardware platform running{' '}
              <strong className="text-[#F3F4F6]">APEX OS</strong>. Adaptive full-rev-range
              quickshifting, slip-calibrated traction control, wheelie control &amp; assist, fuel
              correction, and live track diagnostics engineered from bare metal.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <BracketButton
                href={WA.electronics}
                label="ORDER XCD CONTROL UNIT →"
                variant="red"
                external
              />
              <span className="font-mono text-xs text-[#8B92A0]">
                UNIVERSAL STANDALONE FITMENT · FUEL-INJECTED MOTORCYCLES
              </span>
            </div>
          </div>
        </section>

        {/* 01 APEX OS */}
        <section id="apex-os" className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08]">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                {apex.num} // {apex.title.toUpperCase()}
              </div>
              <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
                {apex.tagline}
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {apex.body}
              </p>
            </div>
            <div className="lg:col-span-7">
              <DualCoreDiagram />
            </div>
          </div>
        </section>

        {/* 02 Adaptive Quickshifter */}
        <section id="adaptive-qs" className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#0D0F14]/45">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                {qs.num} // {qs.title.toUpperCase()}
              </div>
              <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
                {qs.tagline}
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {qs.body}
              </p>
            </div>
            <div className="lg:col-span-7">
              <AdaptiveQsDemo />
            </div>
          </div>
        </section>

        {/* 03 Traction Control */}
        <section id="traction-control" className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08]">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                {tc.num} // {tc.title.toUpperCase()}
              </div>
              <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
                {tc.tagline}
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {tc.body}
              </p>
            </div>
            <div className="lg:col-span-7">
              <TractionControlDemo />
            </div>
          </div>
        </section>

        {/* 04 Wheelie Control & Assist */}
        <section id="wheelie-control" className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#0D0F14]/45">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                {wheelie.num} // {wheelie.title.toUpperCase()}
              </div>
              <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
                {wheelie.tagline}
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {wheelie.body}
              </p>
            </div>
            <div className="lg:col-span-7">
              <WheelieDemo />
            </div>
          </div>
        </section>

        {/* 05 Fuel Correction & Live Diagnostics */}
        <section id="fuel-diagnostics" className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08]">
          <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                {fuel.num} // {fuel.title.toUpperCase()}
              </div>
              <h2 className="font-display-xcd text-3xl md:text-4xl font-extrabold text-[#F3F4F6]">
                {fuel.tagline}
              </h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {fuel.body}
              </p>
            </div>
            <div className="lg:col-span-7">
              <FuelAndTrackDisplay />
            </div>
          </div>
        </section>

        {/* Closer CTA */}
        <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#060709]/95">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E]">
                  XCD-1 CONTROL UNIT + APEX OS
                </div>
                <h2 className="mt-2 font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
                  CONFIGURE FOR YOUR MOTORCYCLE.
                </h2>
              </div>
              <BracketButton
                href={WA.electronics}
                label="GET PRICING ON WHATSAPP →"
                variant="red"
                external
              />
            </div>

            <OrderSteps className="mt-10" />
          </div>
        </section>
      </div>
    </div>
  );
}
