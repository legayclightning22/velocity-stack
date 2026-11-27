'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { RD_LOGS } from '@/data/homepage';

gsap.registerPlugin(Draggable);

export function RdLogStrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<Draggable[] | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const updateBounds = () => {
      const maxDrag = Math.min(0, wrap.clientWidth - track.scrollWidth);
      if (draggableRef.current && draggableRef.current[0]) {
        draggableRef.current[0].applyBounds({ minX: maxDrag, maxX: 0 });
      }
    };

    draggableRef.current = Draggable.create(track, {
      type: 'x',
      bounds: {
        minX: Math.min(0, wrap.clientWidth - track.scrollWidth),
        maxX: 0,
      },
      inertia: false,
      edgeResistance: 0.75,
      onDrag() {
        const minX = Math.min(-1, wrap.clientWidth - track.scrollWidth);
        setProgress(Math.min(1, Math.max(0, this.x / minX)));
      },
    });

    window.addEventListener('resize', updateBounds);
    return () => {
      window.removeEventListener('resize', updateBounds);
      draggableRef.current?.forEach((d) => d.kill());
    };
  }, []);

  const nudge = (dir: -1 | 1) => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const minX = Math.min(0, wrap.clientWidth - track.scrollWidth);
    const curX = (gsap.getProperty(track, 'x') as number) || 0;
    const nextX = Math.max(minX, Math.min(0, curX + dir * -360));
    gsap.to(track, {
      x: nextX,
      duration: 0.45,
      ease: 'power3.out',
      onUpdate: () => {
        const x = (gsap.getProperty(track, 'x') as number) || 0;
        setProgress(minX < 0 ? Math.min(1, Math.max(0, x / minX)) : 0);
      },
    });
  };

  return (
    <section
      className="border-b border-white/[0.08] bg-[#060709] overflow-hidden"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') nudge(1);
        if (e.key === 'ArrowLeft') nudge(-1);
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[#E11D2E] mb-2">
              XCD FIELD LOGS // DRAG TO EXPLORE
            </div>
            <h2 className="font-display-xcd text-3xl md:text-5xl font-extrabold text-[#F3F4F6]">
              R&amp;D BENCH TO TRACK.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Scroll R&D logs left"
              className="font-mono text-xs px-3 py-2 border border-white/15 bg-[#14171F] hover:border-[#E11D2E] text-[#F3F4F6] cursor-pointer"
            >
              [ ← ]
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Scroll R&D logs right"
              className="font-mono text-xs px-3 py-2 border border-white/15 bg-[#14171F] hover:border-[#E11D2E] text-[#F3F4F6] cursor-pointer"
            >
              [ → ]
            </button>
          </div>
        </div>

        <div ref={wrapRef} className="mt-8 overflow-hidden cursor-grab active:cursor-grabbing">
          <div ref={trackRef} className="flex gap-5 w-max pr-10">
            {RD_LOGS.map((log) => (
              <article
                key={log.code}
                className="w-[300px] sm:w-[360px] shrink-0 bg-[#0D0F14] border border-white/10 p-6 flex flex-col justify-between select-none"
              >
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
                    {log.code}
                  </div>
                  <h3 className="mt-3 font-sans text-lg font-semibold text-[#F3F4F6]">
                    {log.title}
                  </h3>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-[#8B92A0]">
                    {log.detail}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-white/[0.08] font-mono text-[10px] tracking-[0.16em] text-[#F3F4F6]">
                  {log.tag}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Hairline Progress */}
        <div className="mt-6 h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-[#E11D2E] transition-[width] duration-150"
            style={{ width: `${Math.max(16, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
