'use client';

import * as THREE from 'three';

export interface CarbonMaterialHandle {
  material: THREE.MeshPhysicalMaterial;
  uniforms: {
    uMorph: { value: number };
    uTime: { value: number };
    uRim: { value: number };
    uRimColor: { value: THREE.Color };
  };
}

const SIMPLEX_NOISE_3D = /* glsl */ `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0 );
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 1.0/7.0;
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3) ) );
}
`;

export function createCarbonMaterial(opts?: {
  rimColor?: string;
  initialMorph?: number;
  rimIntensity?: number;
}): CarbonMaterialHandle {
  const uniforms = {
    uMorph: { value: opts?.initialMorph ?? 1.0 },
    uTime: { value: 0.0 },
    uRim: { value: opts?.rimIntensity ?? 0.72 },
    uRimColor: { value: new THREE.Color(opts?.rimColor ?? '#E11D2E') },
  };

  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#15171c'),
    roughness: 0.55,
    metalness: 0.18,
    clearcoat: 0.15,
    clearcoatRoughness: 0.35,
  });

  material.customProgramCacheKey = () => 'xcd-asa-cf-v1';

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMorph = uniforms.uMorph;
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uRim = uniforms.uRim;
    shader.uniforms.uRimColor = uniforms.uRimColor;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute vec3 aSphere;
uniform float uMorph;
uniform float uTime;
varying float vMorph;
varying vec3 vObj;
${SIMPLEX_NOISE_3D}`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
float st = clamp((aSphere.y + 0.95) / 1.9, 0.0, 1.0) * 0.35;
vMorph = smoothstep(st, st + 0.65, uMorph);
objectNormal = normalize(mix(normalize(aSphere), objectNormal, vMorph));`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
vec3 sp = aSphere * (1.0 + snoise(aSphere * 1.6 + uTime * 0.25) * 0.10 * (1.0 - vMorph));
transformed = mix(sp, position, vMorph);
vObj = position;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uRim;
uniform vec3 uRimColor;
varying float vMorph;
varying vec3 vObj;
float xcdHash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
float layerLine = 0.90 + 0.10 * smoothstep(0.35, 0.50, abs(fract(vObj.y * 120.0) - 0.5));
float fleck = 0.92 + 0.16 * xcdHash(floor(vObj * 65.0));
diffuseColor.rgb *= mix(1.0, layerLine * fleck, vMorph);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
roughnessFactor = mix(0.18, 0.62, vMorph);`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
metalnessFactor = mix(0.95, 0.12, vMorph);`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
float xcdFresnel = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
totalEmissiveRadiance += uRimColor * xcdFresnel * uRim;`
      );
  };

  return { material, uniforms };
}
