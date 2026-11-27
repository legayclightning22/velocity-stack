import fs from 'node:fs';
import path from 'node:path';

const MODELS_DIR = path.resolve(process.cwd(), 'public', 'models');
const OUT_FILE = path.resolve(process.cwd(), 'src', 'data', 'model-metrics.json');

const EXPECTED_FILES = [
  'V3 Stack for CBR.stl',
  'cap v2.stl',
  'x440 4 2.stl',
  'x440 4 1.stl',
  'RS457 cylinder 1 stack.stl',
  'RS457 cylinder 2 stack.stl',
];

function isBinaryStl(buf) {
  if (buf.length < 84) return false;
  const triCount = buf.readUInt32LE(80);
  return 84 + 50 * triCount === buf.length;
}

function parseBinaryStl(buf) {
  const triCount = buf.readUInt32LE(80);
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < triCount; i++) {
    const base = 84 + i * 50;
    for (let v = 1; v <= 3; v++) {
      const off = base + v * 12;
      const x = buf.readFloatLE(off);
      const y = buf.readFloatLE(off + 4);
      const z = buf.readFloatLE(off + 8);
      if (x < min[0]) min[0] = x;
      if (y < min[1]) min[1] = y;
      if (z < min[2]) min[2] = z;
      if (x > max[0]) max[0] = x;
      if (y > max[1]) max[1] = y;
      if (z > max[2]) max[2] = z;
    }
  }
  return { triCount, min, max };
}

function parseAsciiAndConvertToBinary(buf, fileName) {
  const text = buf.toString('utf8');
  const lines = text.split(/\r?\n/);
  const triangles = [];
  let currentNormal = [0, 0, 0];
  let currentVerts = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.startsWith('facet normal')) {
      const parts = line.split(/\s+/);
      currentNormal = [
        parseFloat(parts[2]) || 0,
        parseFloat(parts[3]) || 0,
        parseFloat(parts[4]) || 0,
      ];
      currentVerts = [];
    } else if (line.startsWith('vertex')) {
      const parts = line.split(/\s+/);
      currentVerts.push([
        parseFloat(parts[1]) || 0,
        parseFloat(parts[2]) || 0,
        parseFloat(parts[3]) || 0,
      ]);
    } else if (line.startsWith('endfacet')) {
      if (currentVerts.length === 3) {
        triangles.push({ normal: currentNormal, verts: currentVerts });
      }
      currentVerts = [];
    }
  }

  const triCount = triangles.length;
  const outBuf = Buffer.alloc(84 + triCount * 50);
  const headerText = `XCD INDUSTRIES BINARY STL - ${fileName}`.slice(0, 79);
  outBuf.write(headerText, 0, 'ascii');
  outBuf.writeUInt32LE(triCount, 80);

  for (let i = 0; i < triCount; i++) {
    const base = 84 + i * 50;
    const { normal, verts } = triangles[i];
    outBuf.writeFloatLE(normal[0], base);
    outBuf.writeFloatLE(normal[1], base + 4);
    outBuf.writeFloatLE(normal[2], base + 8);
    for (let v = 0; v < 3; v++) {
      const off = base + 12 + v * 12;
      outBuf.writeFloatLE(verts[v][0], off);
      outBuf.writeFloatLE(verts[v][1], off + 4);
      outBuf.writeFloatLE(verts[v][2], off + 8);
    }
    outBuf.writeUInt16LE(0, base + 48);
  }

  return outBuf;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

const metrics = {};
const rows = [];

for (const file of EXPECTED_FILES) {
  const fullPath = path.join(MODELS_DIR, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required STL file: ${fullPath}`);
  }
  let buf = fs.readFileSync(fullPath);
  const wasBinary = isBinaryStl(buf);
  let format = wasBinary ? 'binary' : 'ascii->binary';
  if (!wasBinary) {
    buf = parseAsciiAndConvertToBinary(buf, file);
    fs.writeFileSync(fullPath, buf);
  }

  const { triCount, min, max } = parseBinaryStl(buf);
  const size = [
    round2(max[0] - min[0]),
    round2(max[1] - min[1]),
    round2(max[2] - min[2]),
  ];

  // For each axis, ratio of the other two extents (>= 1)
  const ratio = (a, b) => (a > 0 && b > 0 ? round2(Math.max(a, b) / Math.min(a, b)) : 999);
  const axisRatios = {
    x: ratio(size[1], size[2]),
    y: ratio(size[0], size[2]),
    z: ratio(size[0], size[1]),
  };

  metrics[file] = {
    file,
    format,
    triangles: triCount,
    bytes: buf.length,
    min: min.map(round2),
    max: max.map(round2),
    size,
    axisRatios,
  };

  rows.push({
    file,
    format,
    triangles: triCount,
    sizeMm: `${size[0]} x ${size[1]} x ${size[2]}`,
    ratios: `X:${axisRatios.x} Y:${axisRatios.y} Z:${axisRatios.z}`,
  });
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(metrics, null, 2) + '\n', 'utf8');
console.table(rows);
