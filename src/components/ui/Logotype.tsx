import React from 'react';

interface LogotypeProps {
  className?: string;
  mode?: 'filled' | 'trace' | 'outline';
  showTag?: boolean;
}

/**
 * Custom angular motorsport logotype: XCD INDUSTRIES
 * Each glyph is a closed outline path with 45-degree chamfers and pathLength="1".
 */
const XCD_GLYPHS: Array<{ id: string; d: string; accent?: boolean }> = [
  // X
  {
    id: 'x',
    d: 'M 0 0 L 14 0 L 24 21 L 34 0 L 48 0 L 32 30 L 48 60 L 34 60 L 24 39 L 14 60 L 0 60 L 16 30 Z',
    accent: true,
  },
  // C (chamfered)
  {
    id: 'c',
    d: 'M 64 0 L 96 0 L 102 6 L 102 18 L 90 18 L 90 12 L 70 12 L 70 48 L 90 48 L 90 42 L 102 42 L 102 54 L 96 60 L 64 60 L 58 54 L 58 6 Z',
  },
  // D (outer + inner counter)
  {
    id: 'd',
    d: 'M 112 0 L 146 0 L 156 10 L 156 50 L 146 60 L 112 60 Z M 124 12 L 124 48 L 140 48 L 144 44 L 144 16 L 140 12 Z',
  },
];

const INDUSTRIES_GLYPHS: Array<{ id: string; d: string }> = [
  // I
  { id: 'i1', d: 'M 180 12 L 188 12 L 188 48 L 180 48 Z' },
  // N
  { id: 'n', d: 'M 198 12 L 206 12 L 220 36 L 220 12 L 228 12 L 228 48 L 220 48 L 206 24 L 206 48 L 198 48 Z' },
  // D
  {
    id: 'd2',
    d: 'M 238 12 L 260 12 L 266 18 L 266 42 L 260 48 L 238 48 Z M 246 19 L 246 41 L 256 41 L 258 39 L 258 21 L 256 19 Z',
  },
  // U
  {
    id: 'u',
    d: 'M 276 12 L 284 12 L 284 41 L 296 41 L 296 12 L 304 12 L 304 42 L 298 48 L 282 48 L 276 42 Z',
  },
  // S
  {
    id: 's',
    d: 'M 318 12 L 340 12 L 344 16 L 344 23 L 336 23 L 336 19 L 322 19 L 322 26 L 338 26 L 344 32 L 344 44 L 340 48 L 318 48 L 314 44 L 314 37 L 322 37 L 322 41 L 336 41 L 336 33 L 320 33 L 314 27 L 314 16 Z',
  },
  // T
  { id: 't', d: 'M 352 12 L 382 12 L 382 19 L 371 19 L 371 48 L 363 48 L 363 19 L 352 19 Z' },
  // R
  {
    id: 'r',
    d: 'M 390 12 L 414 12 L 420 18 L 420 27 L 414 33 L 421 48 L 412 48 L 406 34 L 398 34 L 398 48 L 390 48 Z M 398 19 L 398 27 L 410 27 L 412 25 L 412 21 L 410 19 Z',
  },
  // I
  { id: 'i2', d: 'M 430 12 L 438 12 L 438 48 L 430 48 Z' },
  // E
  {
    id: 'e',
    d: 'M 448 12 L 474 12 L 474 19 L 456 19 L 456 26 L 470 26 L 470 33 L 456 33 L 456 41 L 474 41 L 474 48 L 448 48 Z',
  },
  // S
  {
    id: 's2',
    d: 'M 488 12 L 510 12 L 514 16 L 514 23 L 506 23 L 506 19 L 492 19 L 492 26 L 508 26 L 514 32 L 514 44 L 510 48 L 488 48 L 484 44 L 484 37 L 492 37 L 492 41 L 506 41 L 506 33 L 490 33 L 484 27 L 484 16 Z',
  },
];

export function Logotype({ className = 'h-7 w-auto', mode = 'filled' }: LogotypeProps) {
  const isTrace = mode === 'trace';
  const isOutline = mode === 'outline';

  return (
    <svg
      viewBox="-2 -2 520 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="XCD INDUSTRIES"
      role="img"
    >
      {XCD_GLYPHS.map((g) => (
        <path
          key={g.id}
          d={g.d}
          pathLength={1}
          fillRule="evenodd"
          className="xcd-glyph"
          fill={
            isTrace
              ? 'transparent'
              : isOutline
                ? 'none'
                : g.accent
                  ? '#E11D2E'
                  : '#F3F4F6'
          }
          stroke={isTrace ? '#E11D2E' : isOutline ? 'rgba(243,244,246,0.18)' : 'none'}
          strokeWidth={isTrace ? 1.6 : isOutline ? 1 : 0}
        />
      ))}
      <line
        x1="168"
        y1="10"
        x2="168"
        y2="50"
        pathLength={1}
        className="xcd-glyph"
        stroke={isTrace ? '#E11D2E' : 'rgba(255,255,255,0.22)'}
        strokeWidth="1.5"
      />
      {INDUSTRIES_GLYPHS.map((g) => (
        <path
          key={g.id}
          d={g.d}
          pathLength={1}
          fillRule="evenodd"
          className="xcd-glyph"
          fill={isTrace ? 'transparent' : isOutline ? 'none' : '#F3F4F6'}
          stroke={isTrace ? '#E11D2E' : isOutline ? 'rgba(243,244,246,0.14)' : 'none'}
          strokeWidth={isTrace ? 1.3 : isOutline ? 0.9 : 0}
        />
      ))}
    </svg>
  );
}
