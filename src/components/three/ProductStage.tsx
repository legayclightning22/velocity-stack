'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AnchorName,
  ProcessedStl,
  useProcessedSharedPair,
  useProcessedStl,
} from './loadStl';
import { createCarbonMaterial } from './carbonMaterial';
import { StudioLights } from './StudioLights';
import type { HotspotSpec, ProductSpec } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

type ViewMode = 'assembly' | 'stack' | 'cap';

function resolveAnchor(
  spec: HotspotSpec,
  processedMap: Record<string, ProcessedStl>
): { position: THREE.Vector3; normal: THREE.Vector3 } {
  const target = processedMap[spec.meshKey];
  if (!target) {
    return {
      position: new THREE.Vector3(0, 0.3, 0),
      normal: new THREE.Vector3(0, 0, 1),
    };
  }
  if (Array.isArray(spec.anchor)) {
    const p = new THREE.Vector3(...spec.anchor);
    const n = p.clone().normalize();
    return { position: p, normal: n };
  }
  return target.anchors[spec.anchor as AnchorName];
}

function HotspotMarker({
  spec,
  processedMap,
  progressRef,
  activeId,
  onSelect,
}: {
  spec: HotspotSpec;
  processedMap: Record<string, ProcessedStl>;
  progressRef: React.MutableRefObject<number>;
  activeId: string | null;
  onSelect: (spec: HotspotSpec, worldPos: THREE.Vector3) => void;
}) {
  const { position, normal } = useMemo(
    () => resolveAnchor(spec, processedMap),
    [spec, processedMap]
  );

  const anchorObjRef = useRef<THREE.Group>(null);
  const btnWrapRef = useRef<HTMLDivElement>(null);
  const { camera } = useThree();

  const worldPosVec = useMemo(() => new THREE.Vector3(), []);
  const worldNormalVec = useMemo(() => new THREE.Vector3(), []);
  const camDirVec = useMemo(() => new THREE.Vector3(), []);
  const quatVec = useMemo(() => new THREE.Quaternion(), []);

  useFrame(() => {
    const grp = anchorObjRef.current;
    const btn = btnWrapRef.current;
    if (!grp || !btn) return;

    const p = progressRef.current;
    if (p < 0.32) {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
      return;
    }

    grp.getWorldPosition(worldPosVec);
    grp.getWorldQuaternion(quatVec);
    worldNormalVec.copy(normal).applyQuaternion(quatVec).normalize();
    camDirVec.copy(camera.position).sub(worldPosVec).normalize();

    const dot = worldNormalVec.dot(camDirVec);
    const visible = dot > 0.12 || activeId === spec.id;
    btn.style.opacity = visible ? '1' : '0';
    btn.style.pointerEvents = visible ? 'auto' : 'none';
  });

  const isActive = activeId === spec.id;

  return (
    <group ref={anchorObjRef} position={position}>
      <Html center distanceFactor={6} zIndexRange={[20, 0]}>
        <div
          ref={btnWrapRef}
          className="transition-opacity duration-200"
          style={{ opacity: 0, pointerEvents: 'none' }}
        >
          <button
            type="button"
            aria-label={`Inspect ${spec.title}`}
            onClick={(e) => {
              e.stopPropagation();
              const wp = new THREE.Vector3();
              anchorObjRef.current?.getWorldPosition(wp);
              onSelect(spec, wp);
            }}
            className="group relative flex items-center justify-center w-8 h-8 cursor-pointer focus:outline-none"
          >
            <span
              className={`absolute inset-0 rounded-full border border-[#E11D2E] ${
                isActive ? 'scale-125 bg-[#E11D2E]/30' : 'animate-ping opacity-55'
              }`}
            />
            <span
              className={`relative flex items-center justify-center w-6 h-6 rounded-full font-mono text-[11px] font-bold transition-colors ${
                isActive
                  ? 'bg-[#E11D2E] text-[#F3F4F6] ring-2 ring-[#F3F4F6]/60'
                  : 'bg-[#060709]/90 text-[#E11D2E] border border-[#E11D2E] group-hover:bg-[#E11D2E] group-hover:text-[#F3F4F6]'
              }`}
            >
              +
            </span>
          </button>
        </div>
      </Html>
    </group>
  );
}

function ProductScene({
  product,
  progressRef,
  viewMode,
  activeHotspot,
  focusTarget,
  onSelectHotspot,
  reducedMotion,
}: {
  product: ProductSpec;
  progressRef: React.MutableRefObject<number>;
  viewMode: ViewMode;
  activeHotspot: HotspotSpec | null;
  focusTarget: THREE.Vector3 | null;
  onSelectHotspot: (spec: HotspotSpec, worldPos: THREE.Vector3) => void;
  reducedMotion: boolean;
}) {
  const m0 = product.meshes[0];
  const m1 = product.meshes[1];

  // Always call hooks in deterministic order
  const pairShared = product.sharedFrame
    ? // eslint-disable-next-line react-hooks/rules-of-hooks
      useProcessedSharedPair(m0.file, m1.file, m0.rotation, m1.rotation)
    : null;

  const single0 = !product.sharedFrame
    ? // eslint-disable-next-line react-hooks/rules-of-hooks
      useProcessedStl(m0.file, { rotation: m0.rotation })
    : null;
  const single1 = !product.sharedFrame
    ? // eslint-disable-next-line react-hooks/rules-of-hooks
      useProcessedStl(m1.file, { rotation: m1.rotation })
    : null;

  const p0 = pairShared ? pairShared[0] : single0!;
  const p1 = pairShared ? pairShared[1] : single1!;

  const processedMap = useMemo(
    () => ({
      [m0.key]: p0,
      [m1.key]: p1,
    }),
    [m0.key, m1.key, p0, p1]
  );

  const mat0 = useMemo(
    () => createCarbonMaterial({ rimColor: '#E11D2E', initialMorph: reducedMotion ? 1 : 0, rimIntensity: 0.78 }),
    [reducedMotion]
  );
  const mat1 = useMemo(
    () => createCarbonMaterial({ rimColor: '#F3F4F6', initialMorph: reducedMotion ? 1 : 0, rimIntensity: 0.52 }),
    [reducedMotion]
  );

  const assemblyRef = useRef<THREE.Group>(null);
  const mesh0GroupRef = useRef<THREE.Group>(null);
  const mesh1GroupRef = useRef<THREE.Group>(null);

  const defaultCamPos = useMemo(() => new THREE.Vector3(0, 0.45, 5.8), []);
  const defaultLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const desiredCamPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLookAt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const p = progressRef.current;

    mat0.uniforms.uTime.value += dt;
    mat1.uniforms.uTime.value += dt;

    // Phase 1: Orb -> STL Morph
    const morph0 = reducedMotion ? 1 : THREE.MathUtils.clamp((p - 0.06) / 0.24, 0, 1);
    const morph1 = reducedMotion ? 1 : THREE.MathUtils.clamp((p - 0.16) / 0.22, 0, 1);
    mat0.uniforms.uMorph.value = morph0;
    mat1.uniforms.uMorph.value = morph1;

    // Assembly layout choreography
    const g0 = mesh0GroupRef.current;
    const g1 = mesh1GroupRef.current;

    if (g0 && g1) {
      if (product.layoutMode === 'pair-toggle') {
        const spread = THREE.MathUtils.smoothstep(p, 0.16, 0.34);
        if (viewMode === 'stack') {
          g0.position.lerp(new THREE.Vector3(0, 0, 0), 0.12);
          g0.scale.lerp(new THREE.Vector3(1.12, 1.12, 1.12), 0.12);
          g1.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.15);
        } else if (viewMode === 'cap') {
          g0.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.15);
          g1.position.lerp(new THREE.Vector3(0, 0, 0), 0.12);
          g1.scale.lerp(new THREE.Vector3(1.12, 1.12, 1.12), 0.12);
        } else {
          g0.position.lerp(new THREE.Vector3(-1.12 * spread, 0, 0), 0.12);
          g0.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
          g1.position.lerp(new THREE.Vector3(1.15 * spread, 0, 0), 0.12);
          g1.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
        }
      } else if (product.layoutMode === 'explode') {
        // X440: explode -> locked between p=0.30 and p=0.55
        const explodeOpen =
          p < 0.3
            ? THREE.MathUtils.smoothstep(p, 0.12, 0.28)
            : 1 - THREE.MathUtils.smoothstep(p, 0.32, 0.55);
        g0.position.set(0, explodeOpen * 0.75, 0);
        g1.position.set(0, -explodeOpen * 0.55, 0);
      } else if (product.layoutMode === 'twin') {
        const spread = THREE.MathUtils.smoothstep(p, 0.16, 0.34);
        g0.position.set(-0.88 * spread, 0, 0);
        g1.position.set(0.88 * spread, 0, 0);
      }
    }

    // Phase 2: 360-deg scroll-driven rotation
    if (assemblyRef.current) {
      const spinProgress = THREE.MathUtils.clamp((p - 0.28) / 0.72, 0, 1);
      assemblyRef.current.rotation.y = spinProgress * Math.PI * 2;
      assemblyRef.current.rotation.x = 0.18 + Math.sin(spinProgress * Math.PI) * 0.12;
    }

    // Camera focus when hotspot is active
    if (activeHotspot && focusTarget) {
      desiredCamPos.copy(defaultCamPos).lerp(
        new THREE.Vector3(focusTarget.x * 1.15, focusTarget.y + 0.35, 3.6),
        0.55
      );
      desiredLookAt.copy(focusTarget).multiplyScalar(0.5);
    } else {
      desiredCamPos.copy(defaultCamPos);
      desiredLookAt.copy(defaultLookAt);
    }

    camera.position.lerp(desiredCamPos, 0.08);
    currentLookAt.current.lerp(desiredLookAt, 0.08);
    camera.lookAt(currentLookAt.current);
  });

  return (
    <group ref={assemblyRef}>
      <group ref={mesh0GroupRef}>
        <mesh geometry={p0.geometry} material={mat0.material} />
        {product.hotspots
          .filter((h) => h.meshKey === m0.key)
          .map((h) => (
            <HotspotMarker
              key={h.id}
              spec={h}
              processedMap={processedMap}
              progressRef={progressRef}
              activeId={activeHotspot?.id ?? null}
              onSelect={onSelectHotspot}
            />
          ))}
      </group>

      <group ref={mesh1GroupRef}>
        <mesh geometry={p1.geometry} material={mat1.material} />
        {product.hotspots
          .filter((h) => h.meshKey === m1.key)
          .map((h) => (
            <HotspotMarker
              key={h.id}
              spec={h}
              processedMap={processedMap}
              progressRef={progressRef}
              activeId={activeHotspot?.id ?? null}
              onSelect={onSelectHotspot}
            />
          ))}
      </group>
    </group>
  );
}

export function ProductStage({ product }: { product: ProductSpec }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const clickProgressRef = useRef(0);

  const [inView, setInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('assembly');
  const [activeHotspot, setActiveHotspot] = useState<HotspotSpec | null>(null);
  const [focusTarget, setFocusTarget] = useState<THREE.Vector3 | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(-1);
  const [phaseLabel, setPhaseLabel] = useState('PHASE 01 // LIQUID-CARBON ORB');

  useEffect(() => {
    const check = () => {
      setIsMobile(
        window.matchMedia('(max-width: 768px)').matches ||
          (navigator.hardwareConcurrency || 8) <= 4
      );
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveHotspot(null);
        setFocusTarget(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.01,
    });
    io.observe(el);

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        // Close active hotspot if user scrolls > 8% past click position
        if (Math.abs(p - clickProgressRef.current) > 0.08) {
          setActiveHotspot((prev) => (prev ? null : prev));
          setFocusTarget((prev) => (prev ? null : prev));
        }

        if (p < 0.08) {
          setPhaseLabel('PHASE 01 // LIQUID-CARBON ORB — SCROLL TO MORPH');
        } else if (p < 0.3) {
          setPhaseLabel('PHASE 01 // CRYSTALLIZING ASA-CF GEOMETRY');
        } else {
          setPhaseLabel('PHASE 02 // 360° INSPECTION — TAP RED HOTSPOTS');
        }

        const idx = product.chapters.findIndex(
          (c) => p >= c.window[0] && p <= c.window[1]
        );
        setActiveChapterIdx(idx);
      },
    });

    return () => {
      io.disconnect();
      st.kill();
    };
  }, [product.chapters]);

  const handleSelectHotspot = (spec: HotspotSpec, worldPos: THREE.Vector3) => {
    clickProgressRef.current = progressRef.current;
    setActiveHotspot(spec);
    setFocusTarget(worldPos);
  };

  const activeChapter = activeChapterIdx >= 0 ? product.chapters[activeChapterIdx] : null;

  return (
    <section
      ref={sectionRef}
      className="relative h-[450vh] md:h-[600vh] border-b border-white/[0.08]"
      aria-label={`${product.model} 3D STL Stage`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#060709]">
        {/* Top HUD Bar */}
        <div className="absolute top-20 inset-x-0 z-20 mx-auto max-w-[1440px] px-5 md:px-10 flex flex-wrap items-center justify-between gap-4 pointer-events-none">
          <div className="font-mono text-[11px] tracking-[0.18em] text-[#8B92A0] bg-[#0D0F14]/85 border border-white/10 px-3 py-1.5">
            <span className="text-[#E11D2E] mr-2">●</span>
            {phaseLabel}
          </div>

          {product.layoutMode === 'pair-toggle' && (
            <div className="flex items-center gap-1.5 pointer-events-auto bg-[#0D0F14]/90 border border-white/10 p-1">
              {(
                [
                  { id: 'stack', label: 'STACK' },
                  { id: 'cap', label: 'AIRBOX CAP' },
                  { id: 'assembly', label: 'FULL ASSEMBLY' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setViewMode(t.id);
                    setActiveHotspot(null);
                    setFocusTarget(null);
                  }}
                  className={`font-mono text-[10px] tracking-[0.16em] px-3 py-1.5 cursor-pointer transition-colors ${
                    viewMode === t.id
                      ? 'bg-[#E11D2E] text-[#F3F4F6]'
                      : 'text-[#8B92A0] hover:text-[#F3F4F6]'
                  }`}
                >
                  [ {t.label} ]
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 3D Canvas */}
        <div className="absolute inset-0">
          <Canvas
            frameloop={inView ? 'always' : 'never'}
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            camera={{ position: [0, 0.45, 5.8], fov: 35 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onPointerMissed={() => {
              setActiveHotspot(null);
              setFocusTarget(null);
            }}
          >
            <StudioLights />
            <Suspense fallback={null}>
              <ProductScene
                product={product}
                progressRef={progressRef}
                viewMode={viewMode}
                activeHotspot={activeHotspot}
                focusTarget={focusTarget}
                onSelectHotspot={handleSelectHotspot}
                reducedMotion={reducedMotion}
              />
            </Suspense>
            {!isMobile && (
              <EffectComposer multisampling={0}>
                <Bloom
                  intensity={0.28}
                  luminanceThreshold={0.82}
                  luminanceSmoothing={0.25}
                  mipmapBlur
                />
                <Vignette eskil={false} offset={0.2} darkness={0.7} />
              </EffectComposer>
            )}
          </Canvas>
        </div>

        {/* Scroll Chapter Caption */}
        {activeChapter && !activeHotspot && (
          <div className="pointer-events-none absolute bottom-24 left-5 md:left-10 z-20 max-w-sm bg-[#0D0F14]/88 backdrop-blur-md border border-white/10 p-5">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E] mb-1">
              STAGE // {activeChapter.num}
            </div>
            <div className="font-display-xcd text-xl font-extrabold text-[#F3F4F6]">
              {activeChapter.title}
            </div>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#8B92A0]">
              {activeChapter.subtitle}
            </p>
          </div>
        )}

        {/* Active Hotspot Floating Spec Tab (Fixed DOM Panel) */}
        {activeHotspot && (
          <div
            role="dialog"
            aria-label={activeHotspot.title}
            className="absolute bottom-20 left-5 right-5 md:left-auto md:right-10 md:w-[400px] z-30 bg-[#14171F]/95 backdrop-blur-md border border-white/15 p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-white/[0.08]">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#E11D2E]">
                [INSPECT SPEC] {activeHotspot.num} / {activeHotspot.title.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveHotspot(null);
                  setFocusTarget(null);
                }}
                className="font-mono text-xs text-[#8B92A0] hover:text-[#F3F4F6] cursor-pointer shrink-0 whitespace-nowrap"
                aria-label="Close spec"
              >
                [ × ]
              </button>
            </div>
            <h3 className="font-sans text-base font-semibold text-[#F3F4F6]">
              {activeHotspot.title}
            </h3>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#8B92A0]">
              {activeHotspot.body}
            </p>
            <div className="mt-4 pt-3 border-t border-white/[0.08] font-mono text-[11px] text-[#F3F4F6] tracking-[0.12em]">
              {activeHotspot.metric}
            </div>
          </div>
        )}

        {/* Bottom Scroll Prompt */}
        <div className="pointer-events-none absolute bottom-6 inset-x-0 px-5 md:px-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#8B92A0]">
          <span>{product.model} · STL LIVE STAGE</span>
          <span>SCROLL TO MORPH &amp; ROTATE 360° [↓]</span>
        </div>
      </div>
    </section>
  );
}
