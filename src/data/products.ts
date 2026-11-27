import metricsRaw from './model-metrics.json';

export type BikeSlug = 'honda-cbr250r' | 'harley-davidson-x440' | 'aprilia-rs457';

export interface StlMetric {
  file: string;
  format: string;
  triangles: number;
  bytes: number;
  min: [number, number, number];
  max: [number, number, number];
  size: [number, number, number];
  axisRatios: { x: number; y: number; z: number };
}

export const MODEL_METRICS = metricsRaw as unknown as Record<string, StlMetric>;

export interface MeshSpec {
  key: string;
  file: string;
  role: 'primary' | 'secondary';
  label: string;
  /** Optional Euler rotation override in degrees [x, y, z] */
  rotation?: [number, number, number];
  /** Assembly target offset in normalized scene units */
  offset?: [number, number, number];
}

export interface HotspotSpec {
  id: string;
  num: string;
  meshKey: string;
  anchor: 'lip' | 'venturi' | 'wall' | 'spigot' | [number, number, number];
  title: string;
  body: string;
  metric: string;
}

export interface ProductSpec {
  slug: BikeSlug;
  brand: string;
  model: string;
  productTitle: string;
  waKey: 'cbr' | 'x440' | 'rs457';
  headline: string;
  subheader: string;
  howItFeels: string[];
  layoutMode: 'pair-toggle' | 'explode' | 'twin';
  sharedFrame?: boolean;
  meshes: MeshSpec[];
  hotspots: HotspotSpec[];
  specs: { label: string; value: string }[];
  chapters: { num: string; title: string; subtitle: string; window: [number, number] }[];
}

const cbrStack = MODEL_METRICS['V3 Stack for CBR.stl'];
const cbrCap = MODEL_METRICS['cap v2.stl'];
const x440P2 = MODEL_METRICS['x440 4 2.stl'];
const x440P1 = MODEL_METRICS['x440 4 1.stl'];
const rsC1 = MODEL_METRICS['RS457 cylinder 1 stack.stl'];
const rsC2 = MODEL_METRICS['RS457 cylinder 2 stack.stl'];

export const PRODUCTS: Record<BikeSlug, ProductSpec> = {
  'honda-cbr250r': {
    slug: 'honda-cbr250r',
    brand: 'HONDA',
    model: 'CBR250R',
    productTitle: 'Velocity Stack & Airbox Velocity Cap — Honda CBR250R',
    waKey: 'cbr',
    headline: 'LET THE 250 BREATHE PAST 8,500 RPM.',
    subheader:
      'Precision elliptical bellmouth velocity stack and custom velocity airbox cap engineered specifically for the Honda CBR250R—built to eliminate factory intake restriction and unlock relentless top-end pull.',
    howItFeels: [
      'Deeper, visceral induction growl under load the moment you crack the throttle open past half-turn.',
      'Sharper throttle snap out of slow corners with noticeably stronger pull through 7,000–10,500 RPM—especially when paired with a high-flow air filter and an XCD Stage 2 ECU tune.',
      'Printed in high-temp ASA-CF (Carbon-Fiber Reinforced ASA) for zero warping inside hot engine bays.',
    ],
    layoutMode: 'pair-toggle',
    meshes: [
      {
        key: 'stack',
        file: 'V3 Stack for CBR.stl',
        role: 'primary',
        label: 'Velocity Stack — Honda CBR250R',
      },
      {
        key: 'cap',
        file: 'cap v2.stl',
        role: 'secondary',
        label: 'Airbox Velocity Cap — Honda CBR250R',
        rotation: [-90, 0, 0],
      },
    ],
    hotspots: [
      {
        id: 'lip',
        num: '01',
        meshKey: 'stack',
        anchor: 'lip',
        title: 'Bellmouth Radius Lip',
        body: 'Continuous elliptical entry radius keeps intake air attached along the boundary layer, eliminating flow-separation turbulence at high valve lift.',
        metric: `STL ENVELOPE ${cbrStack.size[0]} × ${cbrStack.size[1]} × ${cbrStack.size[2]} mm`,
      },
      {
        id: 'venturi',
        num: '02',
        meshKey: 'stack',
        anchor: 'venturi',
        title: 'Internal Venturi Taper',
        body: 'Progressive internal contraction accelerates the air column and tunes Helmholtz pressure-wave reflection to fill the cylinder harder above 7,000 RPM.',
        metric: 'INTERNAL TAPER · HIGH-RPM WAVE TUNING',
      },
      {
        id: 'wall',
        num: '03',
        meshKey: 'stack',
        anchor: 'wall',
        title: 'ASA-CF Wall Architecture',
        body: 'Carbon-fiber-reinforced ASA maintains dimensional stability past 100 °C inside sealed under-tank airboxes without heat creep or fuel-vapor degradation.',
        metric: `MESH DENSITY · ${cbrStack.triangles.toLocaleString()} TRIANGLES`,
      },
      {
        id: 'spigot',
        num: '04',
        meshKey: 'stack',
        anchor: 'spigot',
        title: 'OEM Spigot & Seal Interface',
        body: 'Machined-tolerance lower spigot mates directly to the stock CBR250R throttle-body rubber boot for zero-modification bolt-on fitment.',
        metric: 'DIRECT OEM BOLT-ON FITMENT',
      },
      {
        id: 'cap-seal',
        num: '05',
        meshKey: 'cap',
        anchor: 'lip',
        title: 'Airbox Cap Seal Face',
        body: 'Replaces the restrictive factory snorkel lid with a contoured velocity-entry cap that increases airbox plenum volume and feeds cooler, less turbulent air.',
        metric: `CAP ENVELOPE ${cbrCap.size[0]} × ${cbrCap.size[1]} × ${cbrCap.size[2]} mm`,
      },
    ],
    specs: [
      { label: 'PLATFORM', value: 'Honda CBR250R (All Years)' },
      { label: 'INCLUDED HARDWARE', value: 'Velocity Stack + Airbox Velocity Cap' },
      { label: 'MATERIAL', value: 'ASA-CF (Carbon-Fiber Reinforced ASA)' },
      { label: 'STACK ENVELOPE', value: `${cbrStack.size[0]} × ${cbrStack.size[1]} × ${cbrStack.size[2]} mm` },
      { label: 'CAP ENVELOPE', value: `${cbrCap.size[0]} × ${cbrCap.size[1]} × ${cbrCap.size[2]} mm` },
      { label: 'FITMENT', value: 'Zero-Modification OEM Bolt-On' },
    ],
    chapters: [
      {
        num: '01',
        title: 'BELLMOUTH GEOMETRY',
        subtitle: 'Laminar boundary-layer attachment across the entire entry lip.',
        window: [0.3, 0.52],
      },
      {
        num: '02',
        title: 'VENTURI & PLENUM CAP',
        subtitle: 'Paired stack + airbox cap eliminates the factory snorkel bottleneck.',
        window: [0.54, 0.78],
      },
      {
        num: '03',
        title: 'ASA-CF THERMAL SPEC',
        subtitle: 'Carbon-reinforced polymer built for hot Indian summer airboxes.',
        window: [0.8, 1.0],
      },
    ],
  },

  'harley-davidson-x440': {
    slug: 'harley-davidson-x440',
    brand: 'HARLEY-DAVIDSON',
    model: 'X440',
    productTitle: 'Velocity Stack Assembly — Harley-Davidson X440',
    waKey: 'x440',
    headline: 'BIG-TORQUE THUMPER. ZERO INTAKE CHOKE.',
    subheader:
      'Two-piece precision-fitted velocity stack assembly engineered for the Harley-Davidson X440—maximizing airflow velocity for harder low-to-midrange punch and an unmistakable raw intake bark.',
    howItFeels: [
      "Turns the X440's lazy factory mid-range into an urgent, muscular surge from 3,000 RPM upward.",
      'Crisp throttle transitions with a deep, authoritative intake thump on roll-on in every gear.',
      'Fabricated in heat- and fuel-vapor-resistant ASA-CF with track- and customer-installed fitment verified.',
    ],
    layoutMode: 'explode',
    sharedFrame: true,
    meshes: [
      {
        key: 'part2',
        file: 'x440 4 2.stl',
        role: 'primary',
        label: 'Upper Bellmouth Stack — X440',
        rotation: [-90, 0, 0],
      },
      {
        key: 'part1',
        file: 'x440 4 1.stl',
        role: 'secondary',
        label: 'Lower Runner & Mount — X440',
        rotation: [-90, 0, 0],
      },
    ],
    hotspots: [
      {
        id: 'lip',
        num: '01',
        meshKey: 'part2',
        anchor: 'lip',
        title: 'Bellmouth Radius Lip',
        body: 'Wide-radius entry lip feeds the 440cc single cleanly at high piston demand, eliminating intake-mouth turbulence.',
        metric: `UPPER STACK ${x440P2.size[0]} × ${x440P2.size[1]} × ${x440P2.size[2]} mm`,
      },
      {
        id: 'venturi',
        num: '02',
        meshKey: 'part2',
        anchor: 'venturi',
        title: 'Internal Venturi Taper',
        body: 'Calibrated runner taper boosts intake charge velocity from 3,000 RPM up, turning flat highway roll-ons into immediate midrange torque.',
        metric: 'MIDRANGE VELOCITY ACCELERATION',
      },
      {
        id: 'interlock',
        num: '03',
        meshKey: 'part1',
        anchor: [0, 0.12, 0.2],
        title: 'Two-Piece Interlock Joint',
        body: 'Precision-stepped two-part mating collar locks the upper bellmouth to the lower runner assembly for an airtight, vibration-proof joint.',
        metric: 'TWO-PIECE INTERLOCKING ASSEMBLY',
      },
      {
        id: 'wall',
        num: '04',
        meshKey: 'part1',
        anchor: 'wall',
        title: 'ASA-CF Wall Architecture',
        body: 'High-modulus carbon-reinforced ASA resists engine-bay heat soak and oil/fuel mist without softening or cracking.',
        metric: `RUNNER ENVELOPE ${x440P1.size[0]} × ${x440P1.size[1]} × ${x440P1.size[2]} mm`,
      },
      {
        id: 'spigot',
        num: '05',
        meshKey: 'part1',
        anchor: 'spigot',
        title: 'OEM Spigot & Seal Interface',
        body: 'Engineered to bolt straight into the factory X440 intake tract with zero permanent frame or harness modification.',
        metric: 'VERIFIED BOLT-ON FITMENT',
      },
    ],
    specs: [
      { label: 'PLATFORM', value: 'Harley-Davidson X440' },
      { label: 'INCLUDED HARDWARE', value: 'Two-Piece Interlocking Velocity Stack Assembly' },
      { label: 'MATERIAL', value: 'ASA-CF (Heat & Fuel-Vapor Resistant)' },
      { label: 'UPPER STACK', value: `${x440P2.size[0]} × ${x440P2.size[1]} × ${x440P2.size[2]} mm` },
      { label: 'LOWER ASSEMBLY', value: `${x440P1.size[0]} × ${x440P1.size[1]} × ${x440P1.size[2]} mm` },
      { label: 'FITMENT', value: 'Track & Customer-Installed Verified' },
    ],
    chapters: [
      {
        num: '01',
        title: 'TWO-PIECE INTERLOCK',
        subtitle: 'Precision mating collar aligns upper bellmouth and lower runner.',
        window: [0.3, 0.55],
      },
      {
        num: '02',
        title: 'TORQUE-BAND VENTURI',
        subtitle: 'Accelerated intake charge from 3,000 RPM upward.',
        window: [0.57, 0.8],
      },
      {
        num: '03',
        title: 'ASA-CF RIGIDITY',
        subtitle: 'Zero flex under thumper intake pulses and summer heat.',
        window: [0.82, 1.0],
      },
    ],
  },

  'aprilia-rs457': {
    slug: 'aprilia-rs457',
    brand: 'APRILIA',
    model: 'RS 457',
    productTitle: 'Dual-Cylinder Velocity Stacks — Aprilia RS 457',
    waKey: 'rs457',
    headline: 'PARALLEL-TWIN PRECISION. TRACK-SPEC INDUCTION.',
    subheader:
      'Matched dual-cylinder velocity stacks (Cylinder 1 + Cylinder 2) engineered for the Aprilia RS 457—smoothing cross-cylinder pressure waves for razor-sharp track exits and ferocious redline rush.',
    howItFeels: [
      'Cleaner mid-corner throttle modulation with instantaneous high-RPM response above 8,000 RPM.',
      'Aggressive twin-cylinder induction howl and balanced volumetric efficiency across both cylinders.',
      'Printed in aerospace-grade ASA-CF for dimensional accuracy under track-day thermal load.',
    ],
    layoutMode: 'twin',
    meshes: [
      {
        key: 'cyl1',
        file: 'RS457 cylinder 1 stack.stl',
        role: 'primary',
        label: 'Cylinder 1 Velocity Stack',
        offset: [-0.88, 0, 0],
      },
      {
        key: 'cyl2',
        file: 'RS457 cylinder 2 stack.stl',
        role: 'secondary',
        label: 'Cylinder 2 Velocity Stack',
        offset: [0.88, 0, 0],
      },
    ],
    hotspots: [
      {
        id: 'lip',
        num: '01',
        meshKey: 'cyl1',
        anchor: 'lip',
        title: 'Bellmouth Radius Lip',
        body: 'Sharp-free elliptical bellmouth entry stabilizes incoming plenum air at 10,500 RPM, preventing lip-edge choking.',
        metric: `CYL 1 ENVELOPE ${rsC1.size[0]} × ${rsC1.size[1]} × ${rsC1.size[2]} mm`,
      },
      {
        id: 'venturi',
        num: '02',
        meshKey: 'cyl1',
        anchor: 'venturi',
        title: 'Internal Venturi Taper',
        body: 'Tuned internal taper matches the 270° parallel-twin firing interval to maximize ram-wave cylinder filling past 8,000 RPM.',
        metric: 'HIGH-RPM WAVE TUNING',
      },
      {
        id: 'balance',
        num: '03',
        meshKey: 'cyl2',
        anchor: 'lip',
        title: 'Cylinder-Matched Balance',
        body: 'Cylinder 1 and Cylinder 2 stack lengths and contours are asymmetrically matched to equalize volumetric efficiency across both throttle bodies.',
        metric: `CYL 2 ENVELOPE ${rsC2.size[0]} × ${rsC2.size[1]} × ${rsC2.size[2]} mm`,
      },
      {
        id: 'wall',
        num: '04',
        meshKey: 'cyl2',
        anchor: 'wall',
        title: 'ASA-CF Wall Architecture',
        body: 'Lightweight carbon-fiber-reinforced ASA walls withstand repeated track-day heat soak without distorting the throttle-body seal.',
        metric: 'AEROSPACE-GRADE ASA-CF',
      },
      {
        id: 'spigot',
        num: '05',
        meshKey: 'cyl1',
        anchor: 'spigot',
        title: 'OEM Spigot & Seal Interface',
        body: 'Direct-fit base profile seats cleanly onto the stock RS 457 twin throttle bodies with zero permanent airbox hacking.',
        metric: 'TWIN THROTTLE-BODY DIRECT FIT',
      },
    ],
    specs: [
      { label: 'PLATFORM', value: 'Aprilia RS 457' },
      { label: 'INCLUDED HARDWARE', value: 'Cylinder 1 + Cylinder 2 Matched Velocity Stacks' },
      { label: 'MATERIAL', value: 'ASA-CF (Carbon-Fiber Reinforced ASA)' },
      { label: 'CYLINDER 1 STACK', value: `${rsC1.size[0]} × ${rsC1.size[1]} × ${rsC1.size[2]} mm` },
      { label: 'CYLINDER 2 STACK', value: `${rsC2.size[0]} × ${rsC2.size[1]} × ${rsC2.size[2]} mm` },
      { label: 'FITMENT', value: 'Zero-Modification Bolt-On' },
    ],
    chapters: [
      {
        num: '01',
        title: 'DUAL-CYLINDER SYNC',
        subtitle: 'Matched Cylinder 1 + Cylinder 2 runners for balanced twin-cylinder fill.',
        window: [0.3, 0.54],
      },
      {
        num: '02',
        title: '8,000+ RPM RUSH',
        subtitle: 'Elliptical bellmouths keep intake velocity clean all the way to redline.',
        window: [0.56, 0.8],
      },
      {
        num: '03',
        title: 'TRACK-SPEC ASA-CF',
        subtitle: 'Zero thermal creep under full-throttle circuit sessions.',
        window: [0.82, 1.0],
      },
    ],
  },
};

export const PRODUCT_LIST = Object.values(PRODUCTS);
