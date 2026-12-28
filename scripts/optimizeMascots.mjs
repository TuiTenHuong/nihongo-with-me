// Lossless PNG optimizer for public/mascot/*.png:
// Resizes 512x512 -> 384x384 (still 3x Retina crisp for max 138px UI display)
// and re-encodes with PNG Paeth row filtering + zlib level 9 (keeps full RGBA transparency).

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const MASCOT_DIR = path.resolve(process.cwd(), 'public/mascot');
const TARGET_SIZE = 384;
const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(typeStr, data) {
  const type = Buffer.from(typeStr, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([type, data])), 0);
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
  let offset = 8;
  let width = 0;
  let height = 0;
  const idat = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString('ascii', offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  const stride = width * 4;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const rgba = new Uint8Array(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    const outStart = y * stride;
    const prevStart = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const byte = raw[rowStart + x];
      const a = x >= 4 ? rgba[outStart + x - 4] : 0;
      const b = y > 0 ? rgba[prevStart + x] : 0;
      const c = y > 0 && x >= 4 ? rgba[prevStart + x - 4] : 0;
      let val = byte;
      if (filter === 1) val = (byte + a) & 0xff;
      else if (filter === 2) val = (byte + b) & 0xff;
      else if (filter === 3) val = (byte + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) val = (byte + paethPredictor(a, b, c)) & 0xff;
      rgba[outStart + x] = val;
    }
  }
  return { width, height, rgba };
}

function downscaleRgba(width, height, rgba, targetSize) {
  if (width === targetSize && height === targetSize) return rgba;
  const out = new Uint8Array(targetSize * targetSize * 4);
  for (let dy = 0; dy < targetSize; dy++) {
    const sy0 = (dy / targetSize) * height;
    const sy1 = ((dy + 1) / targetSize) * height;
    const yStart = Math.max(0, Math.floor(sy0));
    const yEnd = Math.min(height, Math.ceil(sy1));
    for (let dx = 0; dx < targetSize; dx++) {
      const sx0 = (dx / targetSize) * width;
      const sx1 = ((dx + 1) / targetSize) * width;
      const xStart = Math.max(0, Math.floor(sx0));
      const xEnd = Math.min(width, Math.ceil(sx1));

      let sumR = 0, sumG = 0, sumB = 0, sumA = 0, wSum = 0;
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
          wSum += w;
        }
      }
      if (wSum > 0 && sumA > 0) {
        const oo = (dy * targetSize + dx) * 4;
        out[oo] = Math.round(sumR / sumA);
        out[oo + 1] = Math.round(sumG / sumA);
        out[oo + 2] = Math.round(sumB / sumA);
        out[oo + 3] = Math.round(Math.min(1, sumA / wSum) * 255);
      }
    }
  }
  return out;
}

// Adaptive row filtering (picks min SAD among None/Sub/Up/Paeth per row) for best lossless compression
function encodePngFiltered(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  const candidate = new Uint8Array(stride);

  for (let y = 0; y < height; y++) {
    const src = y * stride;
    const prev = (y - 1) * stride;
    let bestFilter = 0;
    let bestSad = Infinity;
    let bestRow = null;

    for (const f of [0, 1, 2, 4]) {
      let sad = 0;
      const row = new Uint8Array(stride);
      for (let x = 0; x < stride; x++) {
        const v = rgba[src + x];
        const a = x >= 4 ? rgba[src + x - 4] : 0;
        const b = y > 0 ? rgba[prev + x] : 0;
        const c = y > 0 && x >= 4 ? rgba[prev + x - 4] : 0;
        let pred = 0;
        if (f === 1) pred = a;
        else if (f === 2) pred = b;
        else if (f === 4) pred = paethPredictor(a, b, c);
        const diff = (v - pred) & 0xff;
        row[x] = diff;
        sad += diff < 128 ? diff : 256 - diff;
      }
      if (sad < bestSad) {
        bestSad = sad;
        bestFilter = f;
        bestRow = row;
      }
    }
    raw[y * (stride + 1)] = bestFilter;
    raw.set(bestRow, y * (stride + 1) + 1);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    PNG_SIG,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function main() {
  const files = fs
    .readdirSync(MASCOT_DIR)
    .filter((f) => /^(raiden|hutao|furina)(-(happy|encourage|celebrate))?\.png$/i.test(f))
    .sort();

  let totalBefore = 0;
  let totalAfter = 0;

  for (const f of files) {
    const full = path.join(MASCOT_DIR, f);
    const beforeBuf = fs.readFileSync(full);
    const beforeKB = beforeBuf.length / 1024;
    totalBefore += beforeBuf.length;

    const { width, height, rgba } = decodePng(beforeBuf);
    const resized = downscaleRgba(width, height, rgba, TARGET_SIZE);
    const afterBuf = encodePngFiltered(TARGET_SIZE, TARGET_SIZE, resized);
    fs.writeFileSync(full, afterBuf);
    totalAfter += afterBuf.length;

    const afterKB = afterBuf.length / 1024;
    const savedPct = ((1 - afterBuf.length / beforeBuf.length) * 100).toFixed(1);
    console.log(
      `${f.padEnd(22)} ${width}x${height} -> ${TARGET_SIZE}x${TARGET_SIZE}  ${beforeKB.toFixed(1)} KB -> ${afterKB.toFixed(1)} KB  (-${savedPct}%)`
    );
  }

  console.log(
    `\nTotal: ${(totalBefore / 1024).toFixed(1)} KB -> ${(totalAfter / 1024).toFixed(1)} KB  (-${((1 - totalAfter / totalBefore) * 100).toFixed(1)}%)`
  );
}

main();
