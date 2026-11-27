'use client';

import { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type AnchorName = 'lip' | 'venturi' | 'wall' | 'spigot';

export interface AnchorData {
  position: THREE.Vector3;
  normal: THREE.Vector3;
}

export interface ProcessedStl {
  geometry: THREE.BufferGeometry;
  anchors: Record<AnchorName, AnchorData>;
}

export interface StlProcessOpts {
  rotation?: [number, number, number];
  sharedCenter?: THREE.Vector3;
  sharedScale?: number;
}

const cache = new Map<string, ProcessedStl>();

export function stlUrl(file: string): string {
  return `/models/${encodeURIComponent(file)}`;
}

function getOrientationEuler(
  geo: THREE.BufferGeometry,
  overrideDeg?: [number, number, number]
): THREE.Euler {
  if (overrideDeg) {
    return new THREE.Euler(
      THREE.MathUtils.degToRad(overrideDeg[0]),
      THREE.MathUtils.degToRad(overrideDeg[1]),
      THREE.MathUtils.degToRad(overrideDeg[2])
    );
  }

  geo.computeBoundingBox();
  const box = geo.boundingBox!;
  const size = new THREE.Vector3();
  box.getSize(size);

  const ratio = (a: number, b: number) =>
    a > 0 && b > 0 ? Math.max(a, b) / Math.min(a, b) : 999;

  const rx = ratio(size.y, size.z);
  const ry = ratio(size.x, size.z);
  const rz = ratio(size.x, size.y);

  // Pick axis whose other two extents are closest to circular (ratio closest to 1)
  if (rz <= rx && rz <= ry) {
    // Z is stack axis -> rotate to +Y
    return new THREE.Euler(-Math.PI / 2, 0, 0);
  }
  if (rx <= ry && rx <= rz) {
    // X is stack axis -> rotate to +Y
    return new THREE.Euler(0, 0, Math.PI / 2);
  }
  return new THREE.Euler(0, 0, 0);
}

function shouldFlipBellmouthUp(geo: THREE.BufferGeometry): boolean {
  geo.computeBoundingBox();
  const box = geo.boundingBox!;
  const minY = box.min.y;
  const maxY = box.max.y;
  const h = maxY - minY;
  if (h <= 0.0001) return false;

  const cx = (box.min.x + box.max.x) * 0.5;
  const cz = (box.min.z + box.max.z) * 0.5;
  const pos = geo.attributes.position;

  let topMaxR = 0;
  let botMaxR = 0;
  const topThresh = maxY - 0.08 * h;
  const botThresh = minY + 0.08 * h;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - cx;
    const y = pos.getY(i);
    const z = pos.getZ(i) - cz;
    const r = Math.hypot(x, z);
    if (y >= topThresh && r > topMaxR) topMaxR = r;
    if (y <= botThresh && r > botMaxR) botMaxR = r;
  }

  // Larger bellmouth flare should be at +Y
  return botMaxR > topMaxR * 1.03;
}

function computeAnchors(geo: THREE.BufferGeometry): Record<AnchorName, AnchorData> {
  geo.computeBoundingBox();
  const box = geo.boundingBox!;
  const minY = box.min.y;
  const maxY = box.max.y;
  const h = Math.max(0.001, maxY - minY);
  const pos = geo.attributes.position;

  let lipPos = new THREE.Vector3(0, maxY, 0.4);
  let lipMaxR = -1;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (y > maxY - 0.04 * h && r > lipMaxR) {
      lipMaxR = r;
      lipPos.set(x, y, z);
    }
  }

  const lipAngle = Math.atan2(lipPos.z, lipPos.x);

  // Spigot: bottom 6%, prefer azimuth opposite lip
  let spigotPos = new THREE.Vector3(0, minY, -0.3);
  let bestSpigotScore = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (y < minY + 0.06 * h) {
      const r = Math.hypot(x, z);
      const ang = Math.atan2(z, x);
      const opp = -Math.cos(ang - lipAngle); // +1 when opposite
      const score = r * (1 + 0.35 * opp);
      if (score > bestSpigotScore) {
        bestSpigotScore = score;
        spigotPos.set(x, y, z);
      }
    }
  }

  // Venturi: band around 0.62h, pick min radial distance (inner wall)
  let venturiPos = new THREE.Vector3(0, minY + 0.62 * h, 0.2);
  let venturiMinR = Infinity;
  const targetVenturiY = minY + 0.62 * h;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (Math.abs(y - targetVenturiY) < 0.045 * h) {
      const r = Math.hypot(x, z);
      if (r > 0.02 && r < venturiMinR) {
        venturiMinR = r;
        venturiPos.set(x, y, z);
      }
    }
  }

  // Wall: band around 0.40h, pick max radial distance (outer wall)
  let wallPos = new THREE.Vector3(0.4, minY + 0.4 * h, 0);
  let wallMaxR = -1;
  const targetWallY = minY + 0.4 * h;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (Math.abs(y - targetWallY) < 0.045 * h) {
      const r = Math.hypot(x, z);
      if (r > wallMaxR) {
        wallMaxR = r;
        wallPos.set(x, y, z);
      }
    }
  }

  const radialNormal = (v: THREE.Vector3, yBias = 0) => {
    const n = new THREE.Vector3(v.x, yBias, v.z);
    if (n.lengthSq() < 1e-5) n.set(0, 1, 0);
    return n.normalize();
  };

  return {
    lip: { position: lipPos, normal: radialNormal(lipPos, 0.45) },
    venturi: { position: venturiPos, normal: radialNormal(venturiPos, 0.65) },
    wall: { position: wallPos, normal: radialNormal(wallPos, 0.1) },
    spigot: { position: spigotPos, normal: radialNormal(spigotPos, -0.25) },
  };
}

function processGeometry(
  raw: THREE.BufferGeometry,
  opts: StlProcessOpts
): ProcessedStl {
  let geo = raw.clone();

  // 1. Orient stack axis to +Y
  const euler = getOrientationEuler(geo, opts.rotation);
  const rotMat = new THREE.Matrix4().makeRotationFromEuler(euler);
  geo.applyMatrix4(rotMat);

  // 2. Flip if bellmouth flare is pointing down (only when no explicit rotation override)
  if (!opts.rotation && shouldFlipBellmouthUp(geo)) {
    geo.applyMatrix4(new THREE.Matrix4().makeRotationX(Math.PI));
  }

  // 3. Center & scale
  geo.computeBoundingBox();
  const box = geo.boundingBox!;
  const center = opts.sharedCenter ?? box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = opts.sharedScale ?? 2 / maxDim;

  geo.translate(-center.x, -center.y, -center.z);
  geo.scale(scale, scale, scale);

  // 4. Creased smooth normals
  geo = toCreasedNormals(geo, THREE.MathUtils.degToRad(30));

  // 5. Add aSphere attribute for Orb -> STL morph
  const pos = geo.attributes.position;
  const sphereArr = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (v.lengthSq() < 1e-8) {
      v.set(0, 1, 0);
    } else {
      v.normalize();
    }
    v.multiplyScalar(0.95);
    sphereArr[i * 3] = v.x;
    sphereArr[i * 3 + 1] = v.y;
    sphereArr[i * 3 + 2] = v.z;
  }
  geo.setAttribute('aSphere', new THREE.BufferAttribute(sphereArr, 3));
  geo.computeBoundingSphere();

  const anchors = computeAnchors(geo);
  return { geometry: geo, anchors };
}

export function useProcessedStl(file: string, opts: StlProcessOpts = {}): ProcessedStl {
  const raw = useLoader(STLLoader, stlUrl(file));
  const key = `${file}|${JSON.stringify(opts.rotation ?? null)}|${opts.sharedScale ?? ''}|${
    opts.sharedCenter ? opts.sharedCenter.toArray().join(',') : ''
  }`;

  return useMemo(() => {
    const hit = cache.get(key);
    if (hit) return hit;
    const processed = processGeometry(raw, opts);
    cache.set(key, processed);
    return processed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw, key]);
}

export function useProcessedSharedPair(
  fileA: string,
  fileB: string,
  rotA?: [number, number, number],
  rotB?: [number, number, number]
): [ProcessedStl, ProcessedStl] {
  const rawA = useLoader(STLLoader, stlUrl(fileA));
  const rawB = useLoader(STLLoader, stlUrl(fileB));
  const key = `pair|${fileA}|${fileB}|${JSON.stringify(rotA ?? null)}|${JSON.stringify(rotB ?? null)}`;

  return useMemo(() => {
    const keyA = `${key}:A`;
    const keyB = `${key}:B`;
    const hitA = cache.get(keyA);
    const hitB = cache.get(keyB);
    if (hitA && hitB) return [hitA, hitB];

    const gA = rawA.clone();
    const gB = rawB.clone();

    // Orient both with same primary axis heuristic or overrides
    const eulerA = getOrientationEuler(gA, rotA);
    gA.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(eulerA));
    const eulerB = getOrientationEuler(gB, rotB ?? rotA);
    gB.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(eulerB));

    if (!rotA && shouldFlipBellmouthUp(gA)) {
      const flip = new THREE.Matrix4().makeRotationX(Math.PI);
      gA.applyMatrix4(flip);
      gB.applyMatrix4(flip);
    }

    gA.computeBoundingBox();
    gB.computeBoundingBox();
    const union = gA.boundingBox!.clone().union(gB.boundingBox!);
    const sharedCenter = union.getCenter(new THREE.Vector3());
    const size = union.getSize(new THREE.Vector3());
    const sharedScale = 2.2 / (Math.max(size.x, size.y, size.z) || 1);

    // Apply shared center/scale to pre-oriented geometries
    const finalize = (g: THREE.BufferGeometry): ProcessedStl => {
      g.translate(-sharedCenter.x, -sharedCenter.y, -sharedCenter.z);
      g.scale(sharedScale, sharedScale, sharedScale);
      const creased = toCreasedNormals(g, THREE.MathUtils.degToRad(30));
      const pos = creased.attributes.position;
      const sphereArr = new Float32Array(pos.count * 3);
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        if (v.lengthSq() < 1e-8) v.set(0, 1, 0);
        else v.normalize();
        v.multiplyScalar(0.95);
        sphereArr[i * 3] = v.x;
        sphereArr[i * 3 + 1] = v.y;
        sphereArr[i * 3 + 2] = v.z;
      }
      creased.setAttribute('aSphere', new THREE.BufferAttribute(sphereArr, 3));
      creased.computeBoundingSphere();
      return { geometry: creased, anchors: computeAnchors(creased) };
    };

    const pA = finalize(gA);
    const pB = finalize(gB);
    cache.set(keyA, pA);
    cache.set(keyB, pB);
    return [pA, pB];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawA, rawB, key]);
}
