import type { Metadata } from 'next';
import { BracketButton } from '@/components/ui/BracketButton';
import { OrderSteps } from '@/components/ui/OrderSteps';
import { WA } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Why XCD — Origin Story & Engineering Philosophy',
  description:
    'How XCD Industries started on a Bengaluru garage floor and South Indian karting/racing circuits—building ASA-CF velocity stacks, APEX OS electronics, and E20 ECU maps.',
};

const CHAPTERS = [
  {
    num: '01',
    title: 'THE GARAGE FLOOR',
    body: 'XCD Industries did not start as a catalogue brand. It started on a garage floor in Bengaluru with calipers, a wideband O2 sensor, and a frustration shared by every Indian track rider: stock bikes choked by emissions airboxes and imported bolt-ons priced like superbike parts.',
  },
  {
    num: '02',
    title: 'THE E20 FUEL DISCOVERY',
    body: 'When India rolled out E20 petrol, bikes stamped "E20-compatible" still ran maps calibrated for E0/E10. On the wideband bench, they were running chronically lean under throttle—spiking cylinder head heat and flattening mid-range pull. We dumped stock ECU binaries on the workbench and rebuilt the stoichiometry and ignition tables properly.',
  },
  {
    num: '03',
    title: 'THE ₹30,000+ ELECTRONICS PROBLEM',
    body: 'Imported quickshifters and traction modules cost ₹30,000+ and still relied on fixed millisecond cut times that clunked at 4,000 RPM in city traffic or dragged at redline. So we wired our own dual-processor XCD-1 Control Unit and wrote APEX OS from bare metal to compute cut windows dynamically across the entire rev range.',
  },
  {
    num: '04',
    title: 'CAD + ASA-CF COMPOSITE PRINTING',
    body: 'Generic PLA and PETG melt inside sealed Indian airboxes. We engineered elliptical bellmouth velocity stacks and paired airbox caps printed in carbon-fiber-reinforced ASA-CF—holding tight tolerances past 100 °C while surviving fuel mist and engine vibration.',
  },
  {
    num: '05',
    title: 'SOUTH INDIA CIRCUIT VALIDATION',
    body: 'Every STL revision, APEX OS firmware build, and Stage 1 / Stage 2 calibration was tested on real Bengaluru roads and South Indian karting and racing circuits until the telemetry—and the throttle feel—spoke for itself.',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'FUNCTIONAL NAMES ONLY',
    desc: 'A velocity stack for a CBR250R is called a Velocity Stack — Honda CBR250R. The hardware is the XCD-1 Control Unit; the operating system is APEX OS. No gimmicks.',
  },
  {
    num: '02',
    title: 'THERMAL & MECHANICAL HONESTY',
    desc: 'Every printed intake part uses heat-stabilized ASA-CF, and every electronics module isolates real-time ignition timing from display rendering.',
  },
  {
    num: '03',
    title: 'DIRECT TO THE ENGINEER',
    desc: 'No dealers, no ticket queues. When you message +91 9741523704, you speak directly with the engineer who modeled the stack and calibrated the map.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#060709]">
      <section className="pt-28 pb-16 px-5 md:px-10 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-4">
            WHY XCD // BENGALURU, INDIA · 12.9716° N, 77.5946° E
          </div>
          <h1 className="font-display-xcd text-[clamp(2.4rem,6vw,5.4rem)] font-extrabold text-[#F3F4F6] max-w-5xl">
            BUILT BECAUSE IMPORTED PARTS WERE OVERPRICED—AND STOCK WAS TOO SLOW.
          </h1>
          <p className="mt-6 font-sans text-base md:text-lg leading-relaxed text-[#8B92A0] max-w-3xl">
            An independent Indian motorsport engineering company building carbon-reinforced intake
            hardware, universal standalone electronics running APEX OS, and real E20 &amp; track
            ECU calibration.
          </p>
        </div>
      </section>

      {/* 5 Chapters */}
      <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08] bg-[#0D0F14]/45">
        <div className="mx-auto max-w-[1440px] space-y-6">
          {CHAPTERS.map((c) => (
            <div
              key={c.num}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 bg-[#060709] border border-white/10"
            >
              <div className="lg:col-span-4">
                <div className="font-mono text-xs tracking-[0.2em] text-[#E11D2E]">
                  CHAPTER {c.num}
                </div>
                <h2 className="mt-2 font-display-xcd text-2xl font-extrabold text-[#F3F4F6]">
                  {c.title}
                </h2>
              </div>
              <p className="lg:col-span-8 font-sans text-sm md:text-base leading-relaxed text-[#8B92A0]">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* R&D Principles (Numbered List) */}
      <section className="py-16 md:py-24 px-5 md:px-10 border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1440px]">
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
            R&amp;D PHILOSOPHY
          </div>
          <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6] mb-10">
            THREE NON-NEGOTIABLES.
          </h2>

          <ol className="border border-white/10 bg-[#0D0F14]">
            {PRINCIPLES.map((p) => (
              <li
                key={p.num}
                className="p-6 md:p-8 border-b last:border-b-0 border-white/[0.08] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-1 font-mono text-sm text-[#E11D2E]">{p.num}</span>
                <span className="md:col-span-4 font-mono text-xs uppercase tracking-[0.18em] text-[#F3F4F6]">
                  {p.title}
                </span>
                <p className="md:col-span-7 font-sans text-sm leading-relaxed text-[#8B92A0]">
                  {p.desc}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display-xcd text-2xl md:text-4xl font-extrabold text-[#F3F4F6]">
                TALK TO THE ENGINEER IN BENGALURU.
              </h3>
            </div>
            <BracketButton href={WA.home} label="MESSAGE ON WHATSAPP →" variant="red" external />
          </div>

          <OrderSteps className="mt-10" />
        </div>
      </section>
    </div>
  );
}
