'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TRAIL_LEN = 24;

function SignalFieldScene({
  pointerRef,
  isMobile,
}: {
  pointerRef: React.MutableRefObject<THREE.Vector2>;
  isMobile: boolean;
}) {
  const count = isMobile ? 850 : 1800;

  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      s[i] = Math.random() * 100;
    }
    return { positions: pos, seeds: s };
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  const trailArray = useMemo(
    () => Array.from({ length: TRAIL_LEN }, () => new THREE.Vector2(0.5, 0.5)),
    []
  );
  const dampedPtr = useRef(new THREE.Vector2(0.5, 0.5));

  const shaderMat = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uTrail: { value: trailArray },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec2 uTrail[${TRAIL_LEN}];

        float waveLine(vec2 uv, float yTarget, float width) {
          float d = abs(uv.y - yTarget);
          return smoothstep(width, 0.0, d);
        }

        void main() {
          vec2 uv = vUv;
          float t = uTime;

          // 1. Ignition pulse square-ish wave (Racing Red)
          float sq = tanh(sin(uv.x * 16.0 - t * 2.2) * 3.5) * 0.055;
          float y1 = 0.68 + sq + 0.02 * sin(uv.x * 4.0 + t * 0.6);
          float w1 = waveLine(uv, y1, 0.0032);

          // 2. RPM sine sweep (Titanium)
          float y2 = 0.48 + 0.08 * sin(uv.x * (8.0 + 4.0 * sin(t * 0.25)) - t * 1.4);
          float w2 = waveLine(uv, y2, 0.0025);

          // 3. Sensor noise trace (Titanium)
          float y3 = 0.28 + 0.03 * sin(uv.x * 34.0 + t * 3.1) * cos(uv.x * 11.0 - t * 1.1);
          float w3 = waveLine(uv, y3, 0.0022);

          float nearMouse = exp(-distance(uv, uMouse) * 5.0);

          vec3 col = vec3(0.0);
          col += vec3(0.88, 0.11, 0.18) * w1 * (0.18 + 0.42 * nearMouse);
          col += vec3(0.95, 0.96, 0.97) * w2 * 0.14;
          col += vec3(0.55, 0.57, 0.63) * w3 * 0.14;

          // Cursor light trail
          float trailGlow = 0.0;
          for (int i = 0; i < ${TRAIL_LEN}; i++) {
            float fade = 1.0 - float(i) / float(${TRAIL_LEN});
            float d = distance(uv, uTrail[i]);
            trailGlow += exp(-d * 38.0) * fade * 0.065;
          }
          col += vec3(0.88, 0.11, 0.18) * trailGlow;

          // Subtle dark vignette for text readability
          float vig = smoothstep(0.95, 0.25, distance(uv, vec2(0.5)));
          col *= (0.45 + 0.55 * vig);

          gl_FragColor = vec4(col, 0.85);
        }
      `,
    });
  }, [trailArray]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = clock.getElapsedTime();
    shaderMat.uniforms.uTime.value = t;

    dampedPtr.current.lerp(pointerRef.current, 0.18);
    shaderMat.uniforms.uMouse.value.copy(dampedPtr.current);

    for (let i = TRAIL_LEN - 1; i > 0; i--) {
      trailArray[i].copy(trailArray[i - 1]);
    }
    trailArray[0].copy(dampedPtr.current);

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + dt * 0.08 * (0.5 + (seeds[i] % 10) * 0.08);
        if (y > 4.5) y = -4.5;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      pointsRef.current.rotation.y = (dampedPtr.current.x - 0.5) * 0.08;
    }
  });

  return (
    <>
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <primitive object={shaderMat} attach="material" />
      </mesh>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.028}
          color="#8B92A0"
          transparent
          opacity={0.32}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function SignalField() {
  const pointerRef = useRef(new THREE.Vector2(0.5, 0.5));
  const [active, setActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    const onMove = (e: PointerEvent) => {
      pointerRef.current.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / window.innerHeight
      );
    };
    const onVis = () => setActive(!document.hidden);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none opacity-90"
      aria-hidden="true"
    >
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <SignalFieldScene pointerRef={pointerRef} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
