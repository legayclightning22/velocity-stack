export const BREAKTHROUGHS = [
  {
    num: '01',
    category: 'INTAKE AERODYNAMICS',
    title: 'Velocity Stacks',
    tagline: "Air shouldn't fight its way into your cylinder.",
    summary:
      'Elliptical bellmouth geometry printed in heat-stabilized carbon-reinforced ASA-CF. Eliminates intake turbulence, sharpens throttle pickup, and wakes up raw induction sound.',
    metric: 'ASA-CF · HDT ~100 °C',
    href: '/velocity-stacks/honda-cbr250r/',
    cta: 'EXPLORE STACKS',
  },
  {
    num: '02',
    category: 'MOTORSPORT ELECTRONICS',
    title: 'XCD Control Unit (Running APEX OS)',
    tagline: 'Superbike rider aids. Zero factory lock-in.',
    summary:
      'Full-rev-range Adaptive Quickshifter, slip-adjustable Traction Control, Wheelie Control & Wheelie Assist, live fuel correction, and fault diagnostics in one universal standalone architecture.',
    metric: '3,500–11,500 RPM ADAPTIVE CUT',
    href: '/electronics/',
    cta: 'EXPLORE APEX OS',
  },
  {
    num: '03',
    category: 'ECU CALIBRATION',
    title: 'Stage 1 (E20) & Stage 2 Performance Tunes',
    tagline: "E20-compatible isn't E20-tuned.",
    summary:
      'Stop running lean and hot on Indian E20 fuel—or unlock the full power ceiling of your intake and exhaust setup with track-proven maps.',
    metric: '14.7 → 13.5 AFR E20 TARGET',
    href: '/tunes/',
    cta: 'EXPLORE ECU TUNES',
  },
];

export const BEFORE_AFTER_ROWS = [
  {
    system: 'Throttle Response',
    stock: 'Snatchy on-off fuel cut and sluggish roll-on out of slow corners.',
    withXcd: 'Instant cable-tight connection from initial crack of the wrist.',
    stockMetric: 'DELAYED OPEN-LOOP TRANSITION',
    xcdMetric: '0-DEADBAND THROTTLE MAP',
  },
  {
    system: 'E20 Indian Fuel',
    stock: 'Runs lean, higher cylinder head temps, and a flat mid-range.',
    withXcd: 'True ~13.5:1 E20 stoichiometry plus safe high-octane timing advance.',
    stockMetric: '14.7:1 E0 TARGET · LEAN ON E20',
    xcdMetric: '~13.5:1 E20 AFR + ADVANCE',
  },
  {
    system: 'Gear Shifts',
    stock: 'Clutch-pull momentum drop and drivetrain shock under hard load.',
    withXcd: 'Full-rev-range APEX OS Adaptive Quickshifter cut timing.',
    stockMetric: 'MANUAL CLUTCH / FIXED CUT',
    xcdMetric: '52–92 MS ADAPTIVE IGNITION CUT',
  },
  {
    system: 'Hard Launches & Exits',
    stock: 'Unchecked rear wheelspin, bogging, or sudden front-wheel pitch.',
    withXcd: 'Adjustable Traction Control slip + Wheelie Control & Assist.',
    stockMetric: 'NO SLIP / PITCH INTERVENTION',
    xcdMetric: '3–15% SLIP + PITCH MODULATION',
  },
];

export const RD_LOGS = [
  {
    code: 'LOG 01 // CAD REV-03',
    title: 'Elliptical Bellmouth Lip Radius',
    detail:
      'Replaced flat-cut factory rubber boots with a continuous elliptical entry lip. Flow separation at high valve lift dropped noticeably on bench tests.',
    tag: 'CBR250R · RS457',
  },
  {
    code: 'LOG 02 // MATERIAL',
    title: 'ASA-CF Thermal Soak Validation',
    detail:
      'Standard PLA and PETG deform inside summer Indian airboxes. Carbon-fiber reinforced ASA-CF holds dimensional tolerance past 100 °C.',
    tag: 'AIRBOX HARDWARE',
  },
  {
    code: 'LOG 03 // FUEL BENCH',
    title: 'The E20 Lean-Heat Discovery',
    detail:
      'Logged wideband AFRs on stock Indian bikes running pump E20: under throttle they were running chronically lean, driving fan duty cycles way up.',
    tag: '14.7 → 13.5 AFR',
  },
  {
    code: 'LOG 04 // FIRMWARE',
    title: 'Fixing Low-RPM Quickshifter Clunk',
    detail:
      'Fixed 65 ms cuts feel harsh at 4,000 RPM and sluggish at 10,000 RPM. We wrote an RPM + acceleration-rate lookup in APEX OS to scale cut time live.',
    tag: 'APEX OS',
  },
  {
    code: 'LOG 05 // HARDWARE',
    title: 'Dual-Processor Isolation',
    detail:
      'Separated the real-time ignition-cut and wheel-speed core from the display/telemetry core on the XCD-1 Control Unit so UI draws never block spark timing.',
    tag: 'XCD-1 CONTROL UNIT',
  },
  {
    code: 'LOG 06 // TRACK DAY',
    title: 'South India Circuit Shakedown',
    detail:
      'Validated paired velocity stacks, Stage 2 maps, and slip-calibrated TC across repeated hot laps in Bengaluru ambient heat.',
    tag: 'TRACK VALIDATED',
  },
];
