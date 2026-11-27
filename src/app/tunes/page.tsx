import type { Metadata } from 'next';
import { AfrGauge, DynoChart } from '@/components/sections/TunesDemos';
import { BracketButton } from '@/components/ui/BracketButton';
import { OrderSteps } from '@/components/ui/OrderSteps';
import { DYNO_FOOTNOTE, TUNE_PLATFORMS } from '@/data/tunes';
import { WA } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'ECU Tunes — Stage 1 (E20) & Stage 2 Performance Calibration',
  description:
    'Custom stock ECU calibration for Indian E20 fuel and full-intake/exhaust Stage 2 performance setups. Honda CBR250R, Harley-Davidson X440, and Aprilia RS 457.',
};

export default function TunesPage() {
  return (
    <div className="bg-[#060709]">
      {/* Hero */}
      <section className="pt-28 pb-16 px-5 md:px-10 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-4">
            ECU CALIBRATION // BENCH &amp; TRACK PROVEN
          </div>
          <h1 className="font-display-xcd text-[clamp(2.5rem,6.4vw,5.6rem)] font-extrabold text-[#F3F4F6] max-w-5xl">
            YOUR ENGINE IS RUNNING LEAN, HOT, AND HALF-ASLEEP.
          </h1>
          <p className="mt-5 font-sans text-base md:text-lg leading-relaxed text-[#8B92A0] max-w-3xl">
            Factory maps were written for emissions labs and yesterday&apos;s fuel. We calibrate
            your stock ECU directly—choose between our{' '}
            <strong className="text-[#F3F4F6]">Stage 1 Conservative (E20-Ready) Tune</strong> or
            our <strong className="text-[#F3F4F6]">Stage 2 Full Performance Tune</strong>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#stage-1"
              className="font-mono text-xs uppercase tracking-[0.16em] px-4 py-3 border border-white/15 bg-[#14171F] hover:border-[#E11D2E] text-[#F3F4F6] transition-colors"
            >
              [ ↓ STAGE 1: E20-READY ]
            </a>
            <a
              href="#stage-2"
              className="font-mono text-xs uppercase tracking-[0.16em] px-4 py-3 border border-[#E11D2E] bg-[#E11D2E] hover:bg-[#DC2626] text-[#F3F4F6] transition-colors"
            >
              [ ↓ STAGE 2: FULL PERFORMANCE ]
            </a>
          </div>
        </div>
      </section>

      {/* Why E20-Compatible != E20-Tuned */}
      <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#0D0F14]/55">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-3">
                THE E20 FUEL REALITY
              </div>
              <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
                E20-COMPATIBLE ONLY MEANS YOUR FUEL LINES WON&apos;T MELT. IT DOES NOT MEAN YOUR
                ENGINE LIKES IT.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <AfrGauge />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 bg-[#060709] border border-white/10">
              <div className="font-mono text-[11px] text-[#E11D2E] mb-2">
                01 // THE STOICHIOMETRIC DEFICIT
              </div>
              <p className="font-sans text-sm leading-relaxed text-[#8B92A0]">
                Pure petrol (E0) burns cleanly at <strong className="text-[#F3F4F6]">14.7:1 AFR</strong>.
                Indian E20 (20% ethanol) requires <strong className="text-[#F3F4F6]">~13.5:1 AFR</strong> and
                carries less energy per drop. When a stock ECU calibrated for E0/E10 runs E20 under
                throttle, it injects too little fuel—forcing your cylinder to run{' '}
                <strong className="text-[#F3F4F6]">chronically lean</strong>.
              </p>
            </div>

            <div className="p-6 bg-[#060709] border border-white/10">
              <div className="font-mono text-[11px] text-[#E11D2E] mb-2">
                02 // HIDDEN HEAT &amp; KNOCK RISK
              </div>
              <p className="font-sans text-sm leading-relaxed text-[#8B92A0]">
                Lean mixtures spike combustion chamber and exhaust valve temperatures—causing
                sluggish pick-up, choppy low-RPM traffic snatch, fans kicking on constantly, and
                premature engine wear.
              </p>
            </div>

            <div className="p-6 bg-[#060709] border border-white/10">
              <div className="font-mono text-[11px] text-[#E11D2E] mb-2">
                03 // WASTED OCTANE POTENTIAL
              </div>
              <p className="font-sans text-sm leading-relaxed text-[#8B92A0]">
                Ethanol actually raises effective fuel octane (~98+ RON). Stock ECUs leave all that
                knock-resistance untouched.{' '}
                <strong className="text-[#F3F4F6]">
                  XCD&apos;s E20 calibration adds the exact fuel volume E20 demands AND safely
                  advances ignition timing
                </strong>{' '}
                to turn that higher octane into cooler temps, smoother torque, and sharper power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Lanes: Stage 1 vs Stage 2 */}
      <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
            TWO CALIBRATION LANES
          </div>
          <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6] mb-10">
            PICK YOUR STAGE.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Lane 1: Stage 1 */}
            <div
              id="stage-1"
              className="p-7 md:p-9 bg-[#0D0F14] border border-white/15 flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#F3F4F6] bg-[#14171F] border border-white/15 px-3 py-1">
                    LANE 01 // STAGE 1
                  </span>
                  <span className="font-mono text-[11px] text-[#8B92A0]">E20-OPTIMIZED</span>
                </div>

                <h3 className="font-display-xcd text-2xl md:text-3xl font-extrabold text-[#F3F4F6]">
                  STAGE 1 — CONSERVATIVE &amp; E20-OPTIMIZED TUNE
                </h3>
                <p className="font-sans text-base italic text-[#F3F4F6]/90">
                  &ldquo;Cooler. Smoother. Built for Indian E20 &amp; 100,000 km reliability.&rdquo;
                </p>

                <div className="space-y-3 pt-3 border-t border-white/[0.08] text-sm text-[#8B92A0]">
                  <p>
                    <strong className="text-[#F3F4F6]">Who it&apos;s for:</strong> Stock or lightly
                    modded daily riders and tourers who want factory-beating longevity, zero E20
                    lean-heat, effortless city crawl, and crisp overtake power.
                  </p>
                  <p>
                    <strong className="text-[#F3F4F6]">What changes:</strong> True E20 stoichiometry
                    across closed &amp; open-loop maps, safe mid-range ignition advance using
                    E20&apos;s higher octane, eliminated jerky on-off throttle snatch, lower radiator
                    fan trigger &amp; engine heat.
                  </p>
                  <p>
                    <strong className="text-[#F3F4F6]">How it feels:</strong> Like someone took a
                    heavy blanket off the motor. Silky-smooth in 2nd-gear traffic, zero hesitation
                    when cracking open the throttle, cooler on your legs in summer gridlock, and
                    noticeably stronger roll-on acceleration in every gear.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <BracketButton
                  href={WA.stage1}
                  label="BOOK STAGE 1 E20 TUNE →"
                  variant="outline"
                  external
                />
              </div>
            </div>

            {/* Lane 2: Stage 2 */}
            <div
              id="stage-2"
              className="p-7 md:p-9 bg-[#14171F] border border-[#E11D2E] flex flex-col justify-between"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#F3F4F6] bg-[#E11D2E] px-3 py-1">
                    LANE 02 // STAGE 2
                  </span>
                  <span className="font-mono text-[11px] text-[#E11D2E]">FULL PERFORMANCE</span>
                </div>

                <h3 className="font-display-xcd text-2xl md:text-3xl font-extrabold text-[#F3F4F6]">
                  STAGE 2 — FULL PERFORMANCE TUNE
                </h3>
                <p className="font-sans text-base italic text-[#F3F4F6]/90">
                  &ldquo;Every safe horsepower unlocked. Zero restrictions.&rdquo;
                </p>

                <div className="space-y-3 pt-3 border-t border-white/[0.08] text-sm text-[#8B92A0]">
                  <p>
                    <strong className="text-[#F3F4F6]">Who it&apos;s for:</strong> Enthusiasts and
                    track riders running XCD Velocity Stacks + High-Flow Air Filter / Aftermarket
                    Exhaust who want maximum throttle violence and top-end pull.
                  </p>
                  <p>
                    <strong className="text-[#F3F4F6]">What changes:</strong> Full WOT fuel-map
                    optimization matched to increased volumetric efficiency from velocity stacks,
                    aggressive high-octane/E20 ignition timing tables, removed factory
                    mid-range/top-end torque limiters, refined rev-limit ceiling, razor-sharp
                    decel/transition mapping.
                  </p>
                  <p>
                    <strong className="text-[#F3F4F6]">How it feels:</strong> Immediate, urgent
                    acceleration the millisecond your wrist twists. Mid-range hits hard, the top end
                    stops going flat and pulls ferociously straight into redline, and the intake roar
                    paired with the sharper ignition snap transforms the motorcycle&apos;s entire
                    personality.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <BracketButton
                  href={WA.stage2}
                  label="BOOK STAGE 2 PERFORMANCE TUNE →"
                  variant="red"
                  external
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Dyno Curve + Figures Table */}
      <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#0D0F14]/45">
        <div className="mx-auto max-w-[1440px] space-y-12">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
              CALIBRATED OUTPUT // INTERACTIVE CURVES
            </div>
            <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
              POWER &amp; TORQUE DELTAS.
            </h2>
          </div>

          <DynoChart />

          {/* Exact Performance Figures Table */}
          <div className="overflow-x-auto border border-white/10 bg-[#060709]">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#14171F] font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B92A0]">
                  <th className="p-4 border-r border-white/10">Platform</th>
                  <th className="p-4 border-r border-white/10">Stock Baseline</th>
                  <th className="p-4 border-r border-white/10">Stage 1: Conservative (E20-Optimized)</th>
                  <th className="p-4 text-[#E11D2E]">
                    Stage 2: Full Performance (w/ XCD Velocity Stack + Filter/Exhaust)
                  </th>
                </tr>
              </thead>
              <tbody>
                {TUNE_PLATFORMS.map((p) => (
                  <tr key={p.key} className="border-b last:border-b-0 border-white/[0.08]">
                    <td className="p-5 border-r border-white/[0.08] font-sans text-sm font-semibold text-[#F3F4F6]">
                      {p.label}
                    </td>
                    <td className="p-5 border-r border-white/[0.08] font-mono text-xs text-[#8B92A0]">
                      {p.stock.summary}
                    </td>
                    <td className="p-5 border-r border-white/[0.08] font-mono text-xs text-[#F3F4F6]">
                      <strong>{p.stage1.bhp} BHP</strong> · <strong>{p.stage1.nm} Nm</strong>{' '}
                      <span className="text-[#E11D2E] block mt-1">
                        ({p.stage1.delta} / {p.stage1.note})
                      </span>
                    </td>
                    <td className="p-5 font-mono text-xs text-[#F3F4F6] bg-[#14171F]/40">
                      <strong>{p.stage2.bhp} BHP</strong> · <strong>{p.stage2.nm} Nm</strong>{' '}
                      <span className="text-[#E11D2E] block mt-1">
                        ({p.stage2.delta} / {p.stage2.note})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-mono text-[11px] leading-relaxed text-[#8B92A0]">
            {DYNO_FOOTNOTE}
          </p>

          <OrderSteps />
        </div>
      </section>
    </div>
  );
}
