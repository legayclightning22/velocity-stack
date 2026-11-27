export const ELECTRONICS_FEATURES = [
  {
    id: 'apex-os',
    num: '01',
    title: 'APEX OS — The Brain Behind the Hardware',
    tagline: 'Dual-processor safety. Real-time execution.',
    body: 'The XCD-1 Control Unit isolates engine-critical timing from telemetry rendering. A dedicated high-speed engine-control core executes millisecond-deterministic ignition cuts and wheel-speed polling, while a secondary core drives diagnostics and optional track display output—so a screen update can never delay an ignition event.',
  },
  {
    id: 'adaptive-qs',
    num: '02',
    title: 'Adaptive Quickshifter',
    tagline: 'Shift flat-out at 10,500 RPM. Or short-shift at 4,000 RPM. Zero clunk.',
    body: 'Cheap aftermarket quickshifters use a dumb, fixed millisecond cut time that jerks at low RPM or drags at redline. APEX OS reads real-time RPM and acceleration rate to dynamically compute the exact ignition cut window across the entire rev range—silky clutchless upshifts in traffic and rifle-bolt shifts on track.',
  },
  {
    id: 'traction-control',
    num: '03',
    title: 'Traction Control',
    tagline: 'Grip on demand. Dial in the exact slide you want.',
    body: 'Reads real-time front-to-rear wheel speed ratios to detect rear-tire spin milliseconds before a highside begins. Selectable slip thresholds let you run conservative wet-weather intervention on highway commutes or controlled rear-tire drive out of apexes on track.',
  },
  {
    id: 'wheelie-control',
    num: '04',
    title: 'Wheelie Control & Wheelie Assist',
    tagline: 'Pin the throttle. Keep the front where you want it.',
    body: 'Wheelie Control detects front-wheel lift under hard launches and corner exits, gently trimming power so the front tire skims centimeters off the tarmac for maximum forward drive instead of flipping or slamming down. Wheelie Assist provides a rider-selectable controlled pitch/lift modulation mode engineered to hold smooth, predictable balance angles without erratic power spikes.',
  },
  {
    id: 'fuel-diagnostics',
    num: '05',
    title: 'Fuel Correction & Live Diagnostics',
    tagline: 'Dialed fueling. Instant fault clarity.',
    body: 'Dynamic sensor-based fuel trim adjustment complements intake and exhaust upgrades, paired with live ECU/sensor fault-code reading and an optional high-contrast compact Track Display showing the RPM shift bar, gear position, active APEX OS maps, and live diagnostics.',
  },
];

export const TC_MODES = [
  { key: 'rain', label: 'RAIN / WET', slip: 3, retard: '12°', cutMs: 28, desc: 'Early progressive intervention for wet tarmac and painted road markings.' },
  { key: 'street', label: 'STREET', slip: 6, retard: '8°', cutMs: 18, desc: 'Balanced daily-ride intervention that catches sudden gravel or diesel slip.' },
  { key: 'track', label: 'TRACK', slip: 10, retard: '5°', cutMs: 11, desc: 'Allows controlled rear-tire drive on corner exit before trimming ignition.' },
  { key: 'custom', label: 'CUSTOM', slip: 8, retard: '6°', cutMs: 14, desc: 'User-defined slip threshold from 2% to 15% calibrated to tire compound.' },
] as const;
