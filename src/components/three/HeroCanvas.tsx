'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import { easing } from 'maath';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useProcessedStl } from './loadStl';
import { createCarbonMaterial } from './carbonMaterial';
import { StudioLights } from './StudioLights';

gsap.registerPlugin(ScrollTrigger);

const HERO_FILES = [
  'V3 Stack for CBR.stl',
  'x440 4 2.stl',
  'RS457 cylinder 1 stack.stl',
] as const;

interface OrbitState {
  scrollProgress: number;
  revealBoost: number;
  scaleIntro: number;
}

function OrbitingStacks({
  orbitRef,
  pointerRef,
}: {
  orbitRef: React.MutableRefObject<OrbitState>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const cbr = useProcessedStl(HERO_FILES[0]);
  const x440 = useProcessedStl(HERO_FILES[1]);
  const rs457 = useProcessedStl(HERO_FILES[2]);

  const mats = useMemo(() => {
    return [
      createCarbonMaterial({ rimColor: '#E11D2E', initialMorph: 1, rimIntensity: 0.78 }),
      createCarbonMaterial({ rimColor: '#E11D2E', initialMorph: 1, rimIntensity: 0.65 }),
      createCarbonMaterial({ rimColor: '#F3F4F6', initialMorph: 1, rimIntensity: 0.55 }),
    ];
  }, []);

  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { scrollProgress, revealBoost, scaleIntro } = orbitRef.current;

    // Damped mouse parallax
    if (groupRef.current) {
      const targetRotX = -pointerRef.current.y * 0.16;
      const targetRotY = pointerRef.current.x * 0.22;
      easing.dampE(groupRef.current.rotation, [targetRotX, targetRotY, 0], 0.25, dt);
      easing.damp3(
        groupRef.current.scale,
        [scaleIntro, scaleIntro, scaleIntro],
        0.35,
        dt
      );
    }

    const speed = 0.22 * (1 + 4 * scrollProgress + revealBoost);
    angleRef.current += dt * speed;

    const rx = 3.35 * (1 + 0.75 * scrollProgress);
    const rz = 1.65 * (1 + 0.65 * scrollProgress);

    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const phase = angleRef.current + (idx * Math.PI * 2) / 3;
      const x = Math.cos(phase) * rx;
      const z = Math.sin(phase) * rz - 0.8;
      const y =
        Math.sin(phase * 1.4 + idx) * 0.42 +
        scrollProgress * (1.2 + idx * 0.35);

      mesh.position.set(x, y, z);
      mesh.rotation.y += dt * (0.35 + idx * 0.08);
      mesh.rotation.x = 0.22 + Math.sin(phase) * 0.12;
      const baseScale = 0.95 + (idx === 0 ? 0.12 : idx === 1 ? 0.04 : -0.05);
      mesh.scale.setScalar(baseScale);

      mats[idx].uniforms.uTime.value += dt;
    });
  });

  const geos = [cbr.geometry, x440.geometry, rs457.geometry];

  return (
    <group ref={groupRef}>
      {geos.map((geo, i) => (
        <mesh
          key={HERO_FILES[i]}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          geometry={geo}
          material={mats[i].material}
        />
      ))}
    </group>
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const orbitRef = useRef<OrbitState>({
    scrollProgress: 0,
    revealBoost: 0,
    scaleIntro: 1,
  });
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const checkMobile = () => {
      const small = window.matchMedia('(max-width: 768px)').matches;
      const lowCores = (navigator.hardwareConcurrency || 8) <= 4;
      setIsMobile(small || lowCores);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onRevealed = () => {
      orbitRef.current.scaleIntro = 0.62;
      orbitRef.current.revealBoost = 2.6;
      gsap.to(orbitRef.current, {
        scaleIntro: 1,
        revealBoost: 0,
        duration: 1.5,
        ease: 'power3.out',
      });
    };
    window.addEventListener('xcd:revealed', onRevealed);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('xcd:revealed', onRevealed);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);

    const heroEl = document.getElementById('hero-section');
    const st = heroEl
      ? ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            orbitRef.current.scrollProgress = self.progress;
            if (el) {
              el.style.opacity = String(Math.max(0.05, 1 - self.progress * 0.9));
            }
          },
        })
      : null;

    return () => {
      io.disconnect();
      st?.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.25, 7], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <StudioLights />
        <Suspense fallback={null}>
          <OrbitingStacks orbitRef={orbitRef} pointerRef={pointerRef} />
        </Suspense>
        {!isMobile && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.32}
              luminanceThreshold={0.8}
              luminanceSmoothing={0.25}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.2} darkness={0.75} />
            <Noise opacity={0.035} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
