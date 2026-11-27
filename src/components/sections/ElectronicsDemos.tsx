'use client';

import { useEffect, useMemo, useState } from 'react';
import { TC_MODES } from '@/data/electronics';

export function DualCoreDiagram() {
  return (
    <div className="border border-white/10 bg-[#0D0F14]/90 p-5 md:p-6">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
          XCD-1 HARDWARE ARCHITECTURE
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#8B92A0]">
          DUAL-PROCESSOR ISOLATION
        </span>
      </div>

      <svg viewBox="0 0 680 180" className="w-full h-auto" role="img" aria-label="XCD-1 Dual-Processor Architecture">
        {/* Core 1: Engine Control */}
        <rect x="14" y="24" width="230" height="132" fill="#14171F" stroke="#E11D2E" strokeWidth="1.5" />
        <text x="28" y="48" fill="#E11D2E" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
          CORE 01 // REAL-TIME ENGINE
        </text>
        <text x="28" y="72" fill="#F3F4F6" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          Ignition Cut &amp; Sensor Polling
        </text>
        <text x="28" y="96" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Deterministic &lt;1ms loop
        </text>
        <text x="28" y="114" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Adaptive QS + TC + Wheelie
        </text>
        <text x="28" y="132" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Isolated from UI rendering
        </text>

        {/* Bus Link */}
        <line x1="244" y1="90" x2="436" y2="90" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle r="4" cy="90" fill="#E11D2E">
          <animate attributeName="cx" values="250;430;250" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <text x="340" y="78" textAnchor="middle" fill="#8B92A0" fontSize="9" fontFamily="monospace">
          ISOLATED TELEMETRY BUS
        </text>

        {/* Core 2: Display / Telemetry */}
        <rect x="436" y="24" width="230" height="132" fill="#14171F" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
        <text x="450" y="48" fill="#F3F4F6" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
          CORE 02 // APEX OS UI
        </text>
        <text x="450" y="72" fill="#F3F4F6" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          Diagnostics &amp; Track Display
        </text>
        <text x="450" y="96" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Live ECU / sensor fault codes
        </text>
        <text x="450" y="114" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Fuel trim &amp; map selection
        </text>
        <text x="450" y="132" fill="#8B92A0" fontSize="10" fontFamily="monospace">
          • Optional Track Display output
        </text>
      </svg>
    </div>
  );
}

export function AdaptiveQsDemo() {
  const [rpm, setRpm] = useState(7200);
  const [throttleMode, setThrottleMode] = useState<'full' | 'light'>('full');

  const computeCut = (r: number, mode: 'full' | 'light') => {
    const base = Math.round(92 - ((r - 3500) / 8000) * 40);
    return mode === 'full' ? base - 4 : base + 5;
  };

  const cutMs = computeCut(rpm, throttleMode);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let r = 3500; r <= 11500; r += 500) {
      const x = ((r - 3500) / 8000) * 380 + 40;
      const ms = computeCut(r, throttleMode);
      const y = 140 - ((ms - 40) / 65) * 110;
      pts.push(`${r === 3500 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [throttleMode]);

  const activeX = ((rpm - 3500) / 8000) * 380 + 40;
  const activeY = 140 - ((cutMs - 40) / 65) * 110;
  const fixedY = 140 - ((70 - 40) / 65) * 110;

  return (
    <div className="border border-white/10 bg-[#0D0F14]/92 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
          [SIMULATED LOGIC] ADAPTIVE CUT CURVE
        </span>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setThrottleMode('light')}
            className={`px-2.5 py-1 border cursor-pointer ${
              throttleMode === 'light'
                ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]'
            }`}
          >
            PART THROTTLE
          </button>
          <button
            type="button"
            onClick={() => setThrottleMode('full')}
            className={`px-2.5 py-1 border cursor-pointer ${
              throttleMode === 'full'
                ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]'
            }`}
          >
            FULL THROTTLE
          </button>
        </div>
      </div>

      <svg viewBox="0 0 460 175" className="w-full h-auto">
        {/* Clunk & Drag warning zones */}
        <rect x="40" y="25" width="95" height="115" fill="rgba(225,29,46,0.06)" />
        <text x="46" y="40" fill="#8B92A0" fontSize="8" fontFamily="monospace">
          LOW-RPM CLUNK ZONE (IF FIXED)
        </text>
        <rect x="325" y="25" width="95" height="115" fill="rgba(225,29,46,0.06)" />
        <text x="330" y="40" fill="#8B92A0" fontSize="8" fontFamily="monospace">
          HIGH-RPM DRAG ZONE
        </text>

        {/* Grid axes */}
        <line x1="40" y1="140" x2="420" y2="140" stroke="rgba(255,255,255,0.18)" />
        <line x1="40" y1="25" x2="40" y2="140" stroke="rgba(255,255,255,0.18)" />

        {/* Fixed 70ms dashed comparison */}
        <line
          x1="40"
          y1={fixedY}
          x2="420"
          y2={fixedY}
          stroke="#8B92A0"
          strokeDasharray="5 5"
          strokeWidth="1.2"
        />
        <text x="415" y={fixedY - 5} textAnchor="end" fill="#8B92A0" fontSize="8" fontFamily="monospace">
          FIXED 70ms AFTERMARKET
        </text>

        {/* Adaptive curve */}
        <path d={curvePath} fill="none" stroke="#E11D2E" strokeWidth="2.5" />

        {/* Active cursor */}
        <line x1={activeX} y1="25" x2={activeX} y2="140" stroke="rgba(243,244,246,0.35)" strokeDasharray="3 3" />
        <circle cx={activeX} cy={activeY} r="5" fill="#E11D2E" stroke="#F3F4F6" strokeWidth="1.5" />

        <text x="40" y="160" fill="#8B92A0" fontSize="9" fontFamily="monospace">3,500 RPM</text>
        <text x="230" y="160" textAnchor="middle" fill="#8B92A0" fontSize="9" fontFamily="monospace">7,500 RPM</text>
        <text x="420" y="160" textAnchor="end" fill="#8B92A0" fontSize="9" fontFamily="monospace">11,500 RPM</text>
      </svg>

      <div className="mt-4">
        <div className="flex items-center justify-between font-mono text-xs mb-2">
          <label htmlFor="qs-rpm-slider" className="text-[#8B92A0]">
            DRAG ENGINE RPM
          </label>
          <span className="text-[#F3F4F6] tabular-nums">{rpm.toLocaleString()} RPM</span>
        </div>
        <input
          id="qs-rpm-slider"
          type="range"
          min={3500}
          max={11500}
          step={100}
          value={rpm}
          onChange={(e) => setRpm(Number(e.target.value))}
          className="w-full accent-[#E11D2E] cursor-pointer"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08] font-mono">
        <div>
          <div className="text-[10px] text-[#8B92A0]">ENGINE RPM</div>
          <div className="text-base text-[#F3F4F6] tabular-nums">{rpm.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">IGNITION CUT</div>
          <div className="text-base text-[#E11D2E] tabular-nums">{cutMs} ms</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">SHIFT QUALITY</div>
          <div className="text-base text-[#F3F4F6]">ZERO CLUNK</div>
        </div>
      </div>
    </div>
  );
}

export function TractionControlDemo() {
  const [modeKey, setModeKey] = useState<'rain' | 'street' | 'track' | 'custom'>('track');
  const [customSlip, setCustomSlip] = useState(8);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 1000), 120);
    return () => clearInterval(id);
  }, []);

  const mode = TC_MODES.find((m) => m.key === modeKey)!;
  const targetSlip = modeKey === 'custom' ? customSlip : mode.slip;

  const wavePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 36; i++) {
      const x = 10 + (i / 36) * 420;
      const slipVal =
        4 +
        Math.abs(Math.sin((i + tick * 0.4) * 0.35)) * 8.5 +
        (i % 9 === 0 ? 2.5 : 0);
      const y = 115 - Math.min(16, slipVal) * 6;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [tick]);

  const targetY = 115 - targetSlip * 6;

  return (
    <div className="border border-white/10 bg-[#0D0F14]/92 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
          [SIMULATED LOGIC] SLIP THRESHOLD &amp; INTERVENTION
        </span>
        <span className="font-mono text-[10px] text-[#8B92A0]">TARGET: {targetSlip}% SLIP</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {TC_MODES.map((m) => (
          <button
            key={m.key}
            type="button"
            onClick={() => setModeKey(m.key)}
            className={`p-2.5 border font-mono text-[10px] tracking-[0.14em] text-left cursor-pointer transition-colors ${
              modeKey === m.key
                ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                : 'border-white/10 bg-[#060709] text-[#8B92A0] hover:text-[#F3F4F6]'
            }`}
          >
            <div>{m.label}</div>
            <div className="text-[#E11D2E] mt-0.5">
              {m.key === 'custom' ? `${customSlip}% SLIP` : `${m.slip}% SLIP`}
            </div>
          </button>
        ))}
      </div>

      {modeKey === 'custom' && (
        <div className="mb-4">
          <div className="flex justify-between font-mono text-[11px] text-[#8B92A0] mb-1">
            <label htmlFor="tc-custom-slip">CUSTOM SLIP LIMIT</label>
            <span className="text-[#F3F4F6]">{customSlip}%</span>
          </div>
          <input
            id="tc-custom-slip"
            type="range"
            min={2}
            max={15}
            step={1}
            value={customSlip}
            onChange={(e) => setCustomSlip(Number(e.target.value))}
            className="w-full accent-[#E11D2E] cursor-pointer"
          />
        </div>
      )}

      <svg viewBox="0 0 440 130" className="w-full h-auto bg-[#060709] border border-white/[0.06]">
        <line x1="10" y1={targetY} x2="430" y2={targetY} stroke="#E11D2E" strokeDasharray="4 4" strokeWidth="1.2" />
        <text x="16" y={Math.max(14, targetY - 5)} fill="#E11D2E" fontSize="8" fontFamily="monospace">
          SLIP LIMIT ({targetSlip}%)
        </text>
        <path d={wavePoints} fill="none" stroke="#F3F4F6" strokeWidth="1.8" />
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-white/[0.08] font-mono">
        <div>
          <div className="text-[10px] text-[#8B92A0]">SLIP TARGET</div>
          <div className="text-sm text-[#F3F4F6]">{targetSlip}%</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">IGNITION RETARD</div>
          <div className="text-sm text-[#E11D2E]">{mode.retard}</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">INTERVENTION</div>
          <div className="text-sm text-[#F3F4F6]">{mode.cutMs} ms</div>
        </div>
      </div>
    </div>
  );
}

export function WheelieDemo() {
  const [mode, setMode] = useState<'control' | 'assist'>('control');
  const [throttle, setThrottle] = useState(80);

  const pitchDeg =
    mode === 'control'
      ? Math.round((throttle / 100) * 4 * 10) / 10
      : Math.round((4 + (throttle / 100) * 14) * 10) / 10;
  const trimPct =
    mode === 'control'
      ? Math.max(0, Math.round((throttle - 40) * 0.45))
      : Math.max(0, Math.round((throttle - 55) * 0.35));

  return (
    <div className="border border-white/10 bg-[#0D0F14]/92 p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
          [SIMULATED LOGIC] PITCH &amp; LIFT MODULATION
        </span>
        <div className="flex gap-2 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setMode('control')}
            className={`px-2.5 py-1 border cursor-pointer ${
              mode === 'control'
                ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]'
            }`}
          >
            WHEELIE CONTROL
          </button>
          <button
            type="button"
            onClick={() => setMode('assist')}
            className={`px-2.5 py-1 border cursor-pointer ${
              mode === 'assist'
                ? 'border-[#E11D2E] bg-[#14171F] text-[#F3F4F6]'
                : 'border-white/10 text-[#8B92A0]'
            }`}
          >
            WHEELIE ASSIST
          </button>
        </div>
      </div>

      <svg viewBox="0 0 380 120" className="w-full h-auto bg-[#060709] border border-white/[0.06]">
        <line x1="20" y1="98" x2="360" y2="98" stroke="rgba(255,255,255,0.2)" />
        <g transform={`rotate(${-pitchDeg}, 115, 86)`}>
          <circle cx="115" cy="86" r="14" fill="none" stroke="#8B92A0" strokeWidth="2" />
          <circle cx="245" cy="86" r="14" fill="none" stroke="#E11D2E" strokeWidth="2" />
          <line x1="115" y1="86" x2="175" y2="52" stroke="#F3F4F6" strokeWidth="2" />
          <line x1="175" y1="52" x2="245" y2="86" stroke="#F3F4F6" strokeWidth="2" />
        </g>
        <text x="20" y="24" fill="#8B92A0" fontSize="9" fontFamily="monospace">
          {mode === 'control'
            ? 'MODE: CONTROL (SKIM TARMAC FOR MAX DRIVE)'
            : 'MODE: ASSIST (SMOOTH BALANCE-ANGLE HOLD)'}
        </text>
      </svg>

      <div className="mt-4">
        <div className="flex justify-between font-mono text-xs mb-1">
          <label htmlFor="wheelie-throttle" className="text-[#8B92A0]">
            THROTTLE DEMAND
          </label>
          <span className="text-[#F3F4F6]">{throttle}%</span>
        </div>
        <input
          id="wheelie-throttle"
          type="range"
          min={20}
          max={100}
          value={throttle}
          onChange={(e) => setThrottle(Number(e.target.value))}
          className="w-full accent-[#E11D2E] cursor-pointer"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-white/[0.08] font-mono">
        <div>
          <div className="text-[10px] text-[#8B92A0]">PITCH ANGLE</div>
          <div className="text-sm text-[#F3F4F6]">{pitchDeg}°</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">POWER TRIM</div>
          <div className="text-sm text-[#E11D2E]">{trimPct}%</div>
        </div>
        <div>
          <div className="text-[10px] text-[#8B92A0]">RESPONSE</div>
          <div className="text-sm text-[#F3F4F6]">PROGRESSIVE</div>
        </div>
      </div>
    </div>
  );
}

export function FuelAndTrackDisplay() {
  return (
    <div className="border border-white/10 bg-[#0D0F14]/92 p-5 md:p-6 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
          COMPACT TRACK DISPLAY &amp; FUEL TRIM
        </span>
        <span className="font-mono text-[10px] text-[#8B92A0]">APEX OS TELEMETRY</span>
      </div>

      {/* Mock Track Display */}
      <div className="bg-[#060709] border border-white/15 p-4 font-mono">
        {/* Shift Light Bar */}
        <div className="grid grid-cols-10 gap-1 mb-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 ${
                i < 6 ? 'bg-[#F3F4F6]' : i < 8 ? 'bg-[#E11D2E]/80' : 'bg-[#E11D2E]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-[10px] text-[#8B92A0]">RPM</div>
            <div className="text-3xl font-bold text-[#F3F4F6] tabular-nums">9,840</div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-[#8B92A0]">GEAR</div>
            <div className="text-4xl font-bold text-[#E11D2E]">4</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-[#8B92A0]">ACTIVE MAP</div>
            <div className="text-xs text-[#F3F4F6]">TRACK · TC 10%</div>
            <div className="text-[10px] text-[#8B92A0] mt-1">QS CUT: 62 ms</div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <span className="text-[#8B92A0]">DIAGNOSTICS:</span>
          <span className="text-[#F3F4F6]">P0130 O2 SENSOR — CLEARED</span>
        </div>
      </div>

      {/* Fuel Trim Bars */}
      <div className="space-y-2 font-mono text-[10px]">
        <div className="text-[#8B92A0] tracking-[0.16em]">LIVE FUEL TRIM BY RPM BAND</div>
        {[
          { band: '3–5k RPM', trim: '+4.2%', w: '56%' },
          { band: '5–8k RPM', trim: '+6.8%', w: '74%' },
          { band: '8–10.5k RPM', trim: '+8.5%', w: '88%' },
        ].map((b) => (
          <div key={b.band} className="flex items-center gap-3">
            <span className="w-24 text-[#8B92A0]">{b.band}</span>
            <div className="flex-1 h-2 bg-[#060709] border border-white/10">
              <div className="h-full bg-[#E11D2E]" style={{ width: b.w }} />
            </div>
            <span className="w-12 text-right text-[#F3F4F6]">{b.trim}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
