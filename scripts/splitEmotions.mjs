// Zero-dependency Node.js PNG splitter + 4-border BFS flood-fill background remover
// Processes `raiden_emotion.*`, `hutao_emotion.*`, `furina_emotion.*` in `public/mascot/`
// into 9 transparent 512x512 sprites aligned cleanly to the same baseline as `idle` sprites.

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const MASCOT_DIR = path.resolve(process.cwd(), 'public/mascot');
const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// --- CRC32 for PNG chunk encoding ---
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(typeStr, data) {
  const type = Buffer.from(typeStr, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.concat([type, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, type, data, crc]);
}

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(buffer) {
  if (!buffer.subarray(0, 8).equals(PNG_SIG)) {
    throw new Error('File is not a valid PNG.');
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      const interlace = data[12];
      if (bitDepth !== 8 || interlace !== 0 || (colorType !== 6 && colorType !== 2)) {
        throw new Error(
          `Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}, interlace=${interlace}`
        );
      }
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const decoded = new Uint8Array(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    const outStart = y * stride;
    const prevStart = (y - 1) * stride;

    for (let x = 0; x < stride; x++) {
      const byte = raw[rowStart + x];
      const a = x >= bpp ? decoded[outStart + x - bpp] : 0;
      const b = y > 0 ? decoded[prevStart + x] : 0;
      const c = y > 0 && x >= bpp ? decoded[prevStart + x - bpp] : 0;

      let val = byte;
      if (filter === 1) val = (byte + a) & 0xff;
      else if (filter === 2) val = (byte + b) & 0xff;
      else if (filter === 3) val = (byte + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) val = (byte + paethPredictor(a, b, c)) & 0xff;

      decoded[outStart + x] = val;
    }
  }

  const rgba = new Uint8Array(width * height * 4);
  if (colorType === 6) {
    rgba.set(decoded);
  } else {
    for (let i = 0, j = 0; i < width * height; i++, j += 3) {
      rgba[i * 4] = decoded[j];
      rgba[i * 4 + 1] = decoded[j + 1];
      rgba[i * 4 + 2] = decoded[j + 2];
      rgba[i * 4 + 3] = 255;
    }
  }

  return { width, height, rgba };
}

function encodePng(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    raw.set(rgba.subarray(y * stride, (y + 1) * stride), y * (stride + 1) + 1);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    PNG_SIG,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function isOuterBackgroundPixel(rgba, idx) {
  const o = idx * 4;
  const r = rgba[o];
  const g = rgba[o + 1];
  const b = rgba[o + 2];
  const a = rgba[o + 3];
  if (a < 16) return true;
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  // Gentle near-white low-saturation match stops cleanly before electro glows, ghost outlines, water notes
  return r >= 236 && g >= 236 && b >= 236 && maxC - minC <= 16;
}

function removeOuterWhiteBackground(width, height, rgba) {
  const total = width * height;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isOuterBackgroundPixel(rgba, idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < width; x++) {
    tryPush(x, 0);
    tryPush(x, height - 1);
  }
  for (let y = 1; y < height - 1; y++) {
    tryPush(0, y);
    tryPush(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;
    tryPush(x - 1, y);
    tryPush(x + 1, y);
    tryPush(x, y - 1);
    tryPush(x, y + 1);
  }

  let erased = 0;
  for (let i = 0; i < total; i++) {
    if (isBg[i]) {
      rgba[i * 4 + 3] = 0;
      erased++;
    }
  }

  // Smooth anti-aliased 2px edge feathering & white-matte decontamination
  const dist = new Int8Array(total).fill(-1);
  const edgeQ = new Int32Array(total);
  let eHead = 0;
  let eTail = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (isBg[idx]) {
        dist[idx] = 0;
        const touchesFg =
          (x > 0 && !isBg[idx - 1]) ||
          (x < width - 1 && !isBg[idx + 1]) ||
          (y > 0 && !isBg[idx - width]) ||
          (y < height - 1 && !isBg[idx + width]);
        if (touchesFg) edgeQ[eTail++] = idx;
      }
    }
  }

  while (eHead < eTail) {
    const idx = edgeQ[eHead++];
    const d = dist[idx];
    if (d >= 2) continue;
    const x = idx % width;
    const y = (idx - x) / width;
    const neighbors = [
      x > 0 ? idx - 1 : -1,
      x < width - 1 ? idx + 1 : -1,
      y > 0 ? idx - width : -1,
      y < height - 1 ? idx + width : -1
    ];
    for (const n of neighbors) {
      if (n === -1 || dist[n] !== -1) continue;
      dist[n] = d + 1;
      edgeQ[eTail++] = n;
    }
  }

  for (let i = 0; i < total; i++) {
    if (dist[i] === 1 || dist[i] === 2) {
      const o = i * 4;
      const r = rgba[o];
      const g = rgba[o + 1];
      const b = rgba[o + 2];
      const a = rgba[o + 3];
      if (a === 0) continue;

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const sat = maxC - minC;

      if (lum > 222 && sat <= 22) {
        const strength = dist[i] === 1 ? 1.0 : 0.45;
        const t = Math.min(1, Math.max(0, (lum - 214) / 38)) * strength;
        const newAlpha = Math.round(a * (1 - t));
        rgba[o + 3] = newAlpha;
        if (newAlpha > 0 && newAlpha < 255) {
          const factor = newAlpha / 255;
          rgba[o] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - factor)) / factor)));
          rgba[o + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - factor)) / factor)));
          rgba[o + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - factor)) / factor)));
        }
      }
    }
  }

  return ((erased / total) * 100).toFixed(1);
}

function findVerticalSplits(width, height, rgba) {
  const colCounts = new Int32Array(width);
  for (let x = 0; x < width; x++) {
    let count = 0;
    for (let y = 0; y < height; y++) {
      if (rgba[(y * width + x) * 4 + 3] > 20) count++;
    }
    colCounts[x] = count;
  }

  const pickBestSplit = (startFrac, endFrac) => {
    const startX = Math.floor(width * startFrac);
    const endX = Math.floor(width * endFrac);
    let bestStart = -1;
    let bestEnd = -1;
    let curStart = -1;

    for (let x = startX; x <= endX; x++) {
      if (colCounts[x] <= 2) {
        if (curStart === -1) curStart = x;
      } else if (curStart !== -1) {
        if (x - curStart > bestEnd - bestStart) {
          bestStart = curStart;
          bestEnd = x - 1;
        }
        curStart = -1;
      }
    }
    if (curStart !== -1 && endX - curStart > bestEnd - bestStart) {
      bestStart = curStart;
      bestEnd = endX;
    }

    if (bestStart !== -1) return Math.round((bestStart + bestEnd) / 2);

    let minX = startX;
    for (let x = startX + 1; x <= endX; x++) {
      if (colCounts[x] < colCounts[minX]) minX = x;
    }
    return minX;
  };

  return [pickBestSplit(0.26, 0.41), pickBestSplit(0.59, 0.74)];
}

function extractAndResizeCharacter(width, height, rgba, xMin, xMax, canvasSize = 512) {
  let minX = xMax;
  let maxX = xMin;
  let minY = height;
  let maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = xMin; x < xMax; x++) {
      if (rgba[(y * width + x) * 4 + 3] > 14) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const pad = 16;
  const cx0 = Math.max(xMin, minX - pad);
  const cx1 = Math.min(xMax - 1, maxX + pad);
  const cy0 = Math.max(0, minY - pad);
  const cy1 = Math.min(height - 1, maxY + pad);

  const cropW = cx1 - cx0 + 1;
  const cropH = cy1 - cy0 + 1;

  // Match exact baseline & scale budget of raiden.png / hutao.png / furina.png
  const maxDrawW = canvasSize - 24;
  const maxDrawH = canvasSize - 24;
  const scale = Math.min(maxDrawW / cropW, maxDrawH / cropH);
  const drawW = Math.round(cropW * scale);
  const drawH = Math.round(cropH * scale);
  const offsetX = Math.round((canvasSize - drawW) / 2);
  const offsetY = Math.round(canvasSize - 12 - drawH);

  const out = new Uint8Array(canvasSize * canvasSize * 4);

  for (let dy = 0; dy < drawH; dy++) {
    const sy0 = cy0 + (dy / drawH) * cropH;
    const sy1 = cy0 + ((dy + 1) / drawH) * cropH;
    const yStart = Math.max(cy0, Math.floor(sy0));
    const yEnd = Math.min(cy1 + 1, Math.ceil(sy1));

    for (let dx = 0; dx < drawW; dx++) {
      const sx0 = cx0 + (dx / drawW) * cropW;
      const sx1 = cx0 + ((dx + 1) / drawW) * cropW;
      const xStart = Math.max(cx0, Math.floor(sx0));
      const xEnd = Math.min(cx1 + 1, Math.ceil(sx1));

      let sumR = 0;
      let sumG = 0;
      let sumB = 0;
      let sumA = 0;
      let weightSum = 0;

      for (let sy = yStart; sy < yEnd; sy++) {
        const wy = Math.min(sy + 1, sy1) - Math.max(sy, sy0);
        for (let sx = xStart; sx < xEnd; sx++) {
          const wx = Math.min(sx + 1, sx1) - Math.max(sx, sx0);
          const w = wx * wy;
          const o = (sy * width + sx) * 4;
          const a = rgba[o + 3] / 255;
          sumR += rgba[o] * a * w;
          sumG += rgba[o + 1] * a * w;
          sumB += rgba[o + 2] * a * w;
          sumA += a * w;
          weightSum += w;
        }
      }

      if (weightSum > 0 && sumA > 0) {
        const avgA = sumA / weightSum;
        const oo = ((offsetY + dy) * canvasSize + (offsetX + dx)) * 4;
        out[oo] = Math.round(sumR / sumA);
        out[oo + 1] = Math.round(sumG / sumA);
        out[oo + 2] = Math.round(sumB / sumA);
        out[oo + 3] = Math.round(Math.min(1, avgA) * 255);
      }
    }
  }

  return { cropW, cropH, drawW, drawH, buffer: encodePng(canvasSize, canvasSize, out) };
}

function main() {
  const files = fs.readdirSync(MASCOT_DIR);
  const chars = ['raiden', 'hutao', 'furina'];
  const poses = ['happy', 'encourage', 'celebrate'];

  for (const ch of chars) {
    const regex = new RegExp(`^${ch}_emotion\\.(png|jpg|jpeg|webp)$`, 'i');
    const sourceFile = files.find((f) => regex.test(f));
    if (!sourceFile) {
      throw new Error(`Could not find ${ch}_emotion.* in ${MASCOT_DIR}`);
    }
    if (!sourceFile.toLowerCase().endsWith('.png')) {
      throw new Error(`Expected PNG source for zero-dependency decoder, got ${sourceFile}`);
    }

    const fullPath = path.join(MASCOT_DIR, sourceFile);
    const { width, height, rgba } = decodePng(fs.readFileSync(fullPath));
    const pct = removeOuterWhiteBackground(width, height, rgba);
    const [split1, split2] = findVerticalSplits(width, height, rgba);

    console.log(`\nProcessing ${sourceFile} (${width}x${height}): removed ${pct}% outer bg, splits=[${split1}, ${split2}]`);

    const bounds = [
      { pose: poses[0], xMin: 0, xMax: split1 },
      { pose: poses[1], xMin: split1, xMax: split2 },
      { pose: poses[2], xMin: split2, xMax: width }
    ];

    for (const b of bounds) {
      const res = extractAndResizeCharacter(width, height, rgba, b.xMin, b.xMax, 512);
      const outName = `${ch}-${b.pose}.png`;
      fs.writeFileSync(path.join(MASCOT_DIR, outName), res.buffer);
      console.log(
        `  ✅ ${outName} (crop ${res.cropW}x${res.cropH} -> draw ${res.drawW}x${res.drawH}, ${(res.buffer.length / 1024).toFixed(1)} KB)`
      );
    }
  }
}

main();
