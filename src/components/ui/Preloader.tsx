'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Logotype } from './Logotype';

export function Preloader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState('000');
  const rootRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const botCurtainRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyLoaded = (() => {
      try {
        return sessionStorage.getItem('xcdLoaded') === '1';
      } catch {
        return false;
      }
    })();

    if (prefersReduced || alreadyLoaded) {
      document.documentElement.classList.add('xcd-loaded');
      setDone(true);
      window.dispatchEvent(new CustomEvent('xcd:revealed'));
      return;
    }

    const root = rootRef.current;
    if (!root) return;

    // Lock scroll during preloader
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__xcdLenis?.stop();

    const glyphs = root.querySelectorAll<SVGElement>('.xcd-glyph');
    gsap.set(glyphs, {
      strokeDasharray: 1,
      strokeDashoffset: 1,
    });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem('xcdLoaded', '1');
        } catch {
          // ignore
        }
        document.documentElement.classList.add('xcd-loaded');
        document.body.style.overflow = prevOverflow;
        window.__xcdLenis?.start();
        setDone(true);
        window.dispatchEvent(new CustomEvent('xcd:revealed'));
      },
    });

    // 1. Stroke trace around every letter contour in glowing Racing Red
    tl.to(glyphs, {
      strokeDashoffset: 0,
      duration: 1.55,
      stagger: 0.06,
      ease: 'power2.inOut',
    })
      .to(
        counter,
        {
          val: 100,
          duration: 1.65,
          ease: 'power2.inOut',
          onUpdate: () => {
            setPct(String(Math.round(counter.val)).padStart(3, '0'));
          },
        },
        0
      )
      // 2. Fill cleanly into Titanium white while stroke glow fades
      .to(
        glyphs,
        {
          fill: '#F3F4F6',
          strokeOpacity: 0.15,
          duration: 0.35,
          ease: 'power2.out',
        },
        '-=0.15'
      )
      // 3. Pause 150ms
      .to({}, { duration: 0.15 })
      // 4. Fade HUD & slice open via sharp vertical curtain reveal
      .to(
        [hudRef.current, logoWrapRef.current],
        {
          opacity: 0,
          duration: 0.2,
          ease: 'power1.out',
        }
      )
      .to(
        topCurtainRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        '<'
      )
      .to(
        botCurtainRef.current,
        {
          yPercent: 100,
          duration: 0.85,
          ease: 'power4.inOut',
        },
        '<'
      );

    // Ensure fonts are ready
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.catch(() => {});
    }

    return () => {
      tl.kill();
      document.body.style.overflow = prevOverflow;
      window.__xcdLenis?.start();
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="xcd-preloader"
      ref={rootRef}
      className="fixed inset-0 z-[100] pointer-events-auto select-none"
      aria-hidden="true"
    >
      {/* Top & bottom curtain halves */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060709] border-b border-white/10"
      />
      <div
        ref={botCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060709] border-t border-white/10"
      />

      {/* Center traced logotype */}
      <div
        ref={logoWrapRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div
          className="w-full max-w-[680px]"
          style={{ filter: 'drop-shadow(0 0 14px rgba(225, 29, 46, 0.55))' }}
        >
          <Logotype mode="trace" className="w-full h-auto" />
        </div>

        <div
          ref={hudRef}
          className="mt-8 flex w-full max-w-[680px] items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#8B92A0]"
        >
          <span>CALIBRATING INTAKE · 12.9716° N, 77.5946° E</span>
          <span className="text-[#F3F4F6] tabular-nums">
            <span className="text-[#E11D2E] mr-2">●</span>
            {pct} / 100
          </span>
        </div>
      </div>
    </div>
  );
}
