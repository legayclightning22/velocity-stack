'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HeroCanvasDynamic } from '@/components/three/DynamicCanvases';
import { BracketButton } from '@/components/ui/BracketButton';
import { WA } from '@/lib/whatsapp';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [istTime, setIstTime] = useState('--:--:-- IST');

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${fmt} IST`);
      } catch {
        setIstTime('BENGALURU IST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lines = el.querySelectorAll('.hero-reveal-line');
    const runReveal = () => {
      gsap.fromTo(
        lines,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power3.out' }
      );
    };

    if (document.documentElement.classList.contains('xcd-loaded')) {
      runReveal();
    }
    window.addEventListener('xcd:revealed', runReveal);
    return () => window.removeEventListener('xcd:revealed', runReveal);
  }, []);

  const scrollToBreakthroughs = () => {
    const target = document.getElementById('breakthroughs');
    if (!target) return;
    if (window.__xcdLenis) {
      window.__xcdLenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-24 sm:pb-8 px-5 md:px-10 overflow-hidden border-b border-white/[0.08]"
    >
      {/* Spatial 3D Orbiting Velocity Stacks */}
      <HeroCanvasDynamic />

      {/* Readability radial vignette behind typography */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,7,9,0.55)_0%,rgba(6,7,9,0.22)_60%,rgba(6,7,9,0.85)_100%)]"
        aria-hidden="true"
      />

      {/* Top Corner Chrome */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-[#8B92A0]">
        <div>
          <span className="text-[#E11D2E] mr-2">●</span>
          BENGALURU, INDIA · 12.9716° N, 77.5946° E · MOTORSPORT ENGINEERING
        </div>
        <div className="hidden sm:block text-[#F3F4F6] tabular-nums">{istTime}</div>
      </div>

      {/* Center Hero Copy */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] my-auto py-12">
        <div className="max-w-5xl">
          <h1 className="font-display-xcd text-[clamp(2.05rem,6.8vw,6.8rem)] font-extrabold text-[#F3F4F6] break-words">
            <span className="hero-reveal-line block">FACTORY SPECS ARE</span>
            <span className="hero-reveal-line block">
              A COMPROMISE<span className="text-[#E11D2E]">.</span>
            </span>
            <span className="hero-reveal-line block">WE ENGINEER THE REST.</span>
          </h1>

          <p className="hero-reveal-line mt-7 max-w-2xl font-sans text-base md:text-lg leading-relaxed text-[#F3F4F6]/85">
            Carbon-reinforced velocity stacks, bare-metal motorcycle electronics running APEX OS,
            and real E20 &amp; track ECU calibration—designed, printed, coded, and track-tested in
            India.
          </p>

          <div className="hero-reveal-line mt-9 flex flex-wrap items-center gap-4">
            <BracketButton href={WA.home} label="ORDER ON WHATSAPP →" variant="red" external />
            <button
              type="button"
              onClick={scrollToBreakthroughs}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] px-5 py-3.5 bg-[#14171F]/80 hover:bg-[#14171F] text-[#F3F4F6] border border-white/15 hover:border-[#E11D2E] transition-colors cursor-pointer"
            >
              <span className="text-[#E11D2E]">[</span>
              <span>EXPLORE HARDWARE ↓</span>
              <span className="text-[#E11D2E]">]</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Corner Chrome */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#8B92A0]">
        <span>ASA-CF · APEX OS · E20 / STAGE 2</span>
        <span>SCROLL [↓]</span>
      </div>
    </section>
  );
}
