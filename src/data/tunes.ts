export type PlatformKey = 'cbr250r' | 'x440' | 'rs457';

export interface TunePlatformSpec {
  key: PlatformKey;
  label: string;
  brand: string;
  model: string;
  peakPowerRpm: number;
  peakTorqueRpm: number;
  redlineRpm: number;
  stock: { bhp: number; nm: number; summary: string };
  stage1: { bhp: number; nm: number; delta: string; note: string };
  stage2: { bhp: number; nm: number; delta: string; note: string };
}

export const TUNE_PLATFORMS: TunePlatformSpec[] = [
  {
    key: 'cbr250r',
    label: 'Honda CBR250R',
    brand: 'HONDA',
    model: 'CBR250R',
    peakPowerRpm: 8500,
    peakTorqueRpm: 7000,
    redlineRpm: 10500,
    stock: {
      bhp: 26.1,
      nm: 22.9,
      summary: '26.1 BHP · 22.9 Nm',
    },
    stage1: {
      bhp: 29.2,
      nm: 24.8,
      delta: '+3.1 BHP',
      note: 'Cooler & E20-Dialed',
    },
    stage2: {
      bhp: 32.4,
      nm: 26.5,
      delta: '+6.3 BHP',
      note: 'Screaming Top-End',
    },
  },
  {
    key: 'x440',
    label: 'Harley-Davidson X440',
    brand: 'HARLEY-DAVIDSON',
    model: 'X440',
    peakPowerRpm: 6000,
    peakTorqueRpm: 4000,
    redlineRpm: 7500,
    stock: {
      bhp: 27.0,
      nm: 38.0,
      summary: '27.0 BHP · 38.0 Nm',
    },
    stage1: {
      bhp: 29.8,
      nm: 40.8,
      delta: '+2.8 BHP',
      note: 'Zero Lean Stutter',
    },
    stage2: {
      bhp: 32.5,
      nm: 43.2,
      delta: '+5.5 BHP',
      note: 'Massive Mid-Range Grunt',
    },
  },
  {
    key: 'rs457',
    label: 'Aprilia RS 457',
    brand: 'APRILIA',
    model: 'RS 457',
    peakPowerRpm: 9400,
    peakTorqueRpm: 6700,
    redlineRpm: 10500,
    stock: {
      bhp: 47.6,
      nm: 43.5,
      summary: '47.6 BHP · 43.5 Nm',
    },
    stage1: {
      bhp: 50.4,
      nm: 45.8,
      delta: '+2.8 BHP',
      note: 'Linear E20 Fuelling',
    },
    stage2: {
      bhp: 54.0,
      nm: 47.8,
      delta: '+6.4 BHP',
      note: 'Supersport Redline Pull',
    },
  },
];

export interface DynoPoint {
  rpm: number;
  stockBhp: number;
  stockNm: number;
  stage1Bhp: number;
  stage1Nm: number;
  stage2Bhp: number;
  stage2Nm: number;
}

/**
 * Generates smooth asymmetric bell curves interpolated from each platform's peak figures,
 * sampled every 250 RPM from 2000 RPM to redline.
 * Stage 2 holds power further toward redline.
 */
export function generateDynoCurve(spec: TunePlatformSpec): DynoPoint[] {
  const points: DynoPoint[] = [];
  const startRpm = 2000;
  const step = 250;

  const bell = (rpm: number, peakRpm: number, leftSigma: number, rightSigma: number) => {
    const diff = rpm - peakRpm;
    const sigma = diff < 0 ? leftSigma : rightSigma;
    return Math.exp(-0.5 * Math.pow(diff / sigma, 2));
  };

  for (let rpm = startRpm; rpm <= spec.redlineRpm; rpm += step) {
    const span = spec.redlineRpm - startRpm;
    const t = (rpm - startRpm) / span;

    // Torque shape: rises early, plateaus through mid-range, tapers gently
    const tqShape = (holdFactor: number) => {
      const base = 0.52 + 0.48 * bell(rpm, spec.peakTorqueRpm, span * 0.42, span * (0.48 + holdFactor));
      return Math.min(1, base);
    };

    const sTq = tqShape(0);
    const s1Tq = tqShape(0.06);
    const s2Tq = tqShape(0.14);

    // Power shape: climbs toward peakPowerRpm, Stage 2 holds stronger into redline
    const pwrShape = (rightHold: number, peakShift: number) => {
      const shiftedPeak = spec.peakPowerRpm + peakShift;
      const climb = Math.pow(Math.max(0.08, t), 0.78);
      const taper = bell(rpm, shiftedPeak, span * 0.55, span * rightHold);
      const raw = 0.14 + 0.86 * Math.min(1, climb * 0.35 + taper * 0.72);
      return raw;
    };

    // Normalize so peak equals 1.0 across the sampled range
    points.push({
      rpm,
      stockBhp: pwrShape(0.28, 0),
      stockNm: sTq,
      stage1Bhp: pwrShape(0.34, 150),
      stage1Nm: s1Tq,
      stage2Bhp: pwrShape(0.46, 350),
      stage2Nm: s2Tq,
    });
  }

  const normalizePeak = (vals: number[], targetPeak: number) => {
    const maxVal = Math.max(...vals);
    return vals.map((v) => Math.round((v / maxVal) * targetPeak * 10) / 10);
  };

  const stockBhpArr = normalizePeak(points.map((p) => p.stockBhp), spec.stock.bhp);
  const stockNmArr = normalizePeak(points.map((p) => p.stockNm), spec.stock.nm);
  const s1BhpArr = normalizePeak(points.map((p) => p.stage1Bhp), spec.stage1.bhp);
  const s1NmArr = normalizePeak(points.map((p) => p.stage1Nm), spec.stage1.nm);
  const s2BhpArr = normalizePeak(points.map((p) => p.stage2Bhp), spec.stage2.bhp);
  const s2NmArr = normalizePeak(points.map((p) => p.stage2Nm), spec.stage2.nm);

  return points.map((p, i) => ({
    rpm: p.rpm,
    stockBhp: stockBhpArr[i],
    stockNm: stockNmArr[i],
    stage1Bhp: s1BhpArr[i],
    stage1Nm: s1NmArr[i],
    stage2Bhp: s2BhpArr[i],
    stage2Nm: s2NmArr[i],
  }));
}

export const DYNO_FOOTNOTE =
  'Peak crank-equivalent figures measured/calibrated on high-grade/E20 Indian fuel with supporting intake/exhaust hardware; real-world wheel gains vary by motorcycle health, altitude, and exhaust configuration. Curves shown are smooth interpolations anchored to the calibrated peak figures.';
