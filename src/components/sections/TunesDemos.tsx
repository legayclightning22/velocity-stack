'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  DYNO_FOOTNOTE,
  TUNE_PLATFORMS,
  generateDynoCurve,
  type PlatformKey,
} from '@/data/tunes';

gsap.registerPlugin(ScrollTrigger);

export function AfrGauge() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGLineElement>(null);
  const [afrReadout, setAfrReadout] = useState('14.7');

  useEffect(() => {
    const el = wrapRef.current;
    const needle = needleRef.current;
    if (!el || !needle) return;

    // 12.0 -> -75deg, 16.0 -> +75deg
    const afrToAngle = (afr: number) => ((afr - 14.0) / 2.0) * 75;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      needle.setAttribute('transform', `rotate(${afrToAngle(15.3)} 160 140)`);
      setAfrReadout('15.3');
      return;
    }

    const proxy = { afr: 14.7 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(proxy, {
          afr: 15.4,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            needle.setAttribute('transform', `rotate(${afrToAngle(proxy.afr)} 160 140)`);
            setAfrReadout(proxy.afr.toFixed(1));
          },
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <div ref={wrapRef} className="border border-white/10 bg-[#060709] p-5 md:p-6">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08] font-mono text-[10px]">
        <span className="tracking-[0.2em] text-[#E11D2E]">STOICHIOMETRIC AFR MONITOR</span>
        <span className="text-[#8B92A0]">STOCK E0 MAP ON E20 FUEL</span>
      </div>

      <svg viewBox="0 0 320 170" className="w-full max-w-[340px] mx-auto h-auto">
        {/* Safe E20 target zone (~13.5) */}
        <path
          d="M 65 130 A 95 95 0 0 1 135 48"
          fill="none"
          stroke="#F3F4F6"
          strokeWidth="10"
          strokeOpacity="0.25"
        />
        {/* Lean danger zone (>14.8) */}
        <path
          d="M 195 52 A 95 95 0 0 1 255 130"
          fill="none"
          stroke="#E11D2E"
          strokeWidth="12"
          strokeOpacity="0.65"
        />

        {/* Target marker at 13.5 (-18.75deg) */}
        <line
          x1="160"
          y1="40"
          x2="160"
          y2="56"
          stroke="#F3F4F6"
          strokeWidth="2"
          transform="rotate(-18.75 160 140)"
        />
        <text x="108" y="34" fill="#F3F4F6" fontSize="9" fontFamily="monospace">
          13.5 E20 TARGET
        </text>
        <text x="218" y="38" fill="#E11D2E" fontSize="9" fontFamily="monospace">
          LEAN HEAT ZONE
        </text>

        {/* Needle */}
        <line
          ref={needleRef}
          x1="160"
          y1="140"
          x2="160"
          y2="54"
          stroke="#E11D2E"
          strokeWidth="3"
          strokeLinecap="round"
          transform="rotate(26.25 160 140)"
        />
        <circle cx="160" cy="140" r="6" fill="#F3F4F6" />

        <text x="48" y="152" fill="#8B92A0" fontSize="9" fontFamily="monospace">12.0</text>
        <text x="160" y="164" textAnchor="middle" fill="#F3F4F6" fontSize="11" fontFamily="monospace">
          STOCK ON E20: {afrReadout}:1 AFR
        </text>
        <text x="272" y="152" textAnchor="end" fill="#8B92A0" fontSize="9" fontFamily="monospace">16.0</text>
      </svg>
    </div>
  );
}

export function DynoChart() {
  const [platformKey, setPlatformKey] = useState<PlatformKey>('cbr250r');
  const [showStock, setShowStock] = useState(true);
  const [showStage1, setShowStage1] = useState(true);
  const [showStage2, setShowStage2] = useState(true);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const spec = TUNE_PLATFORMS.find((p) => p.key === platformKey)!;
  const points = useMemo(() => generateDynoCurve(spec), [spec]);

  const maxVal = useMemo(() => {
    const all = points.flatMap((p) => [p.stage2Bhp, p.stage2Nm]);
    return Math.ceil(Math.max(...all) / 5) * 5 + 5;
  }, [points]);

  const W = 680;
  const H = 300;
  const PAD_L = 48;
  const PAD_R = 24;
  const PAD_T = 24;
  const PAD_B = 36;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const toX = (i: number) => PAD_L + (i / (points.length - 1)) * plotW;
  const toY = (v: number) => PAD_T + plotH - (v / maxVal) * plotH;

  const buildPath = (getter: (p: (typeof points)[number]) => number) =>
    points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(getter(p)).toFixed(1)}`)
      .join(' ');

  const activePt = hoverIdx !== null ? points[hoverIdx] : points[points.length - 3];

  return (
    <div className="border border-white/10 bg-[#0D0F14] p-5 md:p-8">
      {/* Platform Tabs & Series Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div className="flex flex-wrap gap-2">
          {TUNE_PLATFORMS.map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => {
                setPlatformKey(p.key);
                setHoverIdx(null);
              }}
              className={`font-mono text-xs uppercase tracking-[0.14em] px-4 py-2.5 border cursor-pointer transition-colors ${
                platformKey === p.key
                  ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                  : 'border-white/10 bg-[#060709] text-[#8B92A0] hover:text-[#F3F4F6]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.14em]">
          <button
            type="button"
            onClick={() => setShowStock((v) => !v)}
            className={`px-3 py-1.5 border cursor-pointer ${
              showStock
                ? 'border-[#8B92A0] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]/50'
            }`}
          >
            {showStock ? '[·] STOCK' : '[ ] STOCK'}
          </button>
          <button
            type="button"
            onClick={() => setShowStage1((v) => !v)}
            className={`px-3 py-1.5 border cursor-pointer ${
              showStage1
                ? 'border-[#F3F4F6] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]/50'
            }`}
          >
            {showStage1 ? '[·] STAGE 1 E20' : '[ ] STAGE 1 E20'}
          </button>
          <button
            type="button"
            onClick={() => setShowStage2((v) => !v)}
            className={`px-3 py-1.5 border cursor-pointer ${
              showStage2
                ? 'border-[#E11D2E] bg-[#E11D2E]/15 text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]/50'
            }`}
          >
            {showStage2 ? '[·] STAGE 2' : '[ ] STAGE 2'}
          </button>
        </div>
      </div>

      {/* Live Hover Readout */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs bg-[#060709] border border-white/[0.08] p-4">
        <div>
          <div className="text-[10px] text-[#8B92A0]">RPM SAMPLE</div>
          <div className="text-sm text-[#F3F4F6] tabular-nums">{activePt.rpm.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">STOCK</div>
          <div className="text-sm text-[#8B92A0] tabular-nums">
            {activePt.stockBhp} BHP · {activePt.stockNm} Nm
          </div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">STAGE 1 (E20)</div>
          <div className="text-sm text-[#F3F4F6] tabular-nums">
            {activePt.stage1Bhp} BHP · {activePt.stage1Nm} Nm
          </div>
        </div>
        <div>
          <div className="text-[10px] text-[#E11D2E]">STAGE 2 FULL</div>
          <div className="text-sm text-[#E11D2E] tabular-nums">
            {activePt.stage2Bhp} BHP · {activePt.stage2Nm} Nm
          </div>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="mt-5 overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[540px] h-auto select-none"
          onMouseLeave={() => setHoverIdx(null)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * W;
            const t = Math.max(0, Math.min(1, (relX - PAD_L) / plotW));
            setHoverIdx(Math.round(t * (points.length - 1)));
          }}
        >
          {/* Horizontal grid */}
          {[0.25, 0.5, 0.75, 1].map((f) => {
            const y = PAD_T + plotH * (1 - f);
            const label = Math.round(maxVal * f);
            return (
              <g key={f}>
                <line
                  x1={PAD_L}
                  y1={y}
                  x2={W - PAD_R}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                />
                <text x={PAD_L - 8} y={y + 3} textAnchor="end" fill="#8B92A0" fontSize="9" fontFamily="monospace">
                  {label}
                </text>
              </g>
            );
          })}

          {/* Stock */}
          {showStock && (
            <>
              <path d={buildPath((p) => p.stockBhp)} fill="none" stroke="#8B92A0" strokeWidth="1.8" />
              <path d={buildPath((p) => p.stockNm)} fill="none" stroke="#8B92A0" strokeWidth="1.3" strokeDasharray="4 4" />
            </>
          )}

          {/* Stage 1 */}
          {showStage1 && (
            <>
              <path d={buildPath((p) => p.stage1Bhp)} fill="none" stroke="#F3F4F6" strokeWidth="2.1" />
              <path d={buildPath((p) => p.stage1Nm)} fill="none" stroke="#F3F4F6" strokeWidth="1.4" strokeDasharray="4 4" />
            </>
          )}

          {/* Stage 2 */}
          {showStage2 && (
            <>
              <path d={buildPath((p) => p.stage2Bhp)} fill="none" stroke="#E11D2E" strokeWidth="2.6" />
              <path d={buildPath((p) => p.stage2Nm)} fill="none" stroke="#E11D2E" strokeWidth="1.7" strokeDasharray="4 4" />
            </>
          )}

          {/* Crosshair */}
          {hoverIdx !== null && (
            <line
              x1={toX(hoverIdx)}
              y1={PAD_T}
              x2={toX(hoverIdx)}
              y2={H - PAD_B}
              stroke="rgba(243,244,246,0.35)"
              strokeDasharray="3 3"
            />
          )}

          {/* X labels */}
          <text x={PAD_L} y={H - 12} fill="#8B92A0" fontSize="9" fontFamily="monospace">
            2,000 RPM
          </text>
          <text x={PAD_L + plotW / 2} y={H - 12} textAnchor="middle" fill="#8B92A0" fontSize="9" fontFamily="monospace">
            {Math.round((2000 + spec.redlineRpm) / 2).toLocaleString()} RPM
          </text>
          <text x={W - PAD_R} y={H - 12} textAnchor="end" fill="#8B92A0" fontSize="9" fontFamily="monospace">
            {spec.redlineRpm.toLocaleString()} RPM
          </text>
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08] font-mono text-[10px] text-[#8B92A0]">
        <span>SOLID LINE: POWER (BHP) · DASHED LINE: TORQUE (Nm)</span>
        <span>{DYNO_FOOTNOTE}</span>
      </div>
    </div>
  );
}
