const STEPS = [
  {
    num: '01',
    title: 'Tap Order',
    desc: 'WhatsApp opens with your exact bike, part, or calibration pre-filled.',
  },
  {
    num: '02',
    title: 'Quick Fitment & Mod Check',
    desc: 'Speak directly with our Bengaluru engineer to confirm year, airbox, and exhaust.',
  },
  {
    num: '03',
    title: 'Custom-Printed / Flashed & Dispatched',
    desc: 'Fabricated in ASA-CF or calibrated on the bench and shipped pan-India.',
  },
];

export function OrderSteps({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 border border-white/10 bg-[#0D0F14]/90 ${className}`}>
      {STEPS.map((s, idx) => (
        <div
          key={s.num}
          className={`p-5 ${idx < STEPS.length - 1 ? 'border-b md:border-b-0 md:border-r border-white/10' : ''}`}
        >
          <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
            STEP {s.num}
          </div>
          <div className="font-sans text-sm font-semibold text-[#F3F4F6] mb-1">
            {s.title}
          </div>
          <p className="font-sans text-xs leading-relaxed text-[#8B92A0]">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}
