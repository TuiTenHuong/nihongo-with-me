// Zero-dependency Node.js PNG splitter + 4-border BFS flood-fill background remover
// Auto-detects `public/mascot/genshin chibi.*` and outputs `raiden.png`, `hutao.png`, `furina.png`.
// Keeps interior whites (Furina's hair/outfit, Hu Tao's ghost, Raiden's dango) 100% opaque.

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

  // Convert to unified RGBA Uint8Array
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
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter type None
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
  // Crisp white/near-white low-saturation background only (stops before pink glow/blue hair/lines)
  return r >= 238 && g >= 238 && b >= 238 && maxC - minC <= 14;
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

  // Seed BFS strictly from the 4 outer image borders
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

  // Erase only the border-connected background pixels
  let erased = 0;
  for (let i = 0; i < total; i++) {
    if (isBg[i]) {
      rgba[i * 4 + 3] = 0;
      erased++;
    }
  }

  // Gentle anti-aliased edge feathering + white-fringe decontamination (within 2px of bg)
  const dist = new Int8Array(total).fill(-1);
  const edgeQ = new Int32Array(total);
  let eHead = 0;
  let eTail = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      if (isBg[idx]) {
        dist[idx] = 0;
        // Seed only boundary bg pixels that touch foreground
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

      // Only feather bright neutral halo pixels directly hugging transparent outer edge
      if (lum > 224 && sat <= 20) {
        const strength = dist[i] === 1 ? 1.0 : 0.45;
        const t = Math.min(1, Math.max(0, (lum - 216) / 36)) * strength;
        const newAlpha = Math.round(a * (1 - t));
        rgba[o + 3] = newAlpha;
        // Decontaminate RGB slightly against white matte
        if (newAlpha > 0 && newAlpha < 255) {
          const factor = newAlpha / 255;
          rgba[o] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - factor)) / factor)));
          rgba[o + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - factor)) / factor)));
          rgba[o + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - factor)) / factor)));
        }
      }
    }
  }

  console.log(`   Flood-fill removed ${((erased / total) * 100).toFixed(1)}% outer white background`);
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
    // Find lowest-density column (midpoint of widest empty gutter if any)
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

    if (bestStart !== -1) {
      return Math.round((bestStart + bestEnd) / 2);
    }

    // Fallback: absolute minimum column count in range
    let minX = startX;
    for (let x = startX + 1; x <= endX; x++) {
      if (colCounts[x] < colCounts[minX]) minX = x;
    }
    return minX;
  };

  const split1 = pickBestSplit(0.28, 0.42);
  const split2 = pickBestSplit(0.58, 0.74);
  return [split1, split2];
}

function extractAndResizeCharacter(width, height, rgba, xMin, xMax, canvasSize = 512) {
  // Find tight bounding box inside [xMin, xMax)
  let minX = xMax;
  let maxX = xMin;
  let minY = height;
  let maxY = 0;

  for (let y = 0; y < height; y++) {
    for (let x = xMin; x < xMax; x++) {
      if (rgba[(y * width + x) * 4 + 3] > 16) {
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

  // Proportional area-averaged downscale into 512x512 canvas (bottom-aligned baseline)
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
  const sourceFile = files.find((f) => /^genshin chibi\.(png|jpg|jpeg|webp)$/i.test(f));
  if (!sourceFile) {
    throw new Error(`Could not find "genshin chibi.*" inside ${MASCOT_DIR}`);
  }

  const fullPath = path.join(MASCOT_DIR, sourceFile);
  console.log(`Found source image: ${sourceFile}`);
  if (!sourceFile.toLowerCase().endsWith('.png')) {
    throw new Error(`Expected PNG source for zero-dependency decoder, got ${sourceFile}`);
  }

  const { width, height, rgba } = decodePng(fs.readFileSync(fullPath));
  console.log(`Decoded dimensions: ${width}x${height} RGBA`);

  removeOuterWhiteBackground(width, height, rgba);

  const [split1, split2] = findVerticalSplits(width, height, rgba);
  console.log(`Detected safe character split x-coordinates: ${split1}, ${split2}`);

  const specs = [
    { name: 'raiden.png', xMin: 0, xMax: split1 },
    { name: 'hutao.png', xMin: split1, xMax: split2 },
    { name: 'furina.png', xMin: split2, xMax: width }
  ];

  for (const s of specs) {
    const result = extractAndResizeCharacter(width, height, rgba, s.xMin, s.xMax, 512);
    const outPath = path.join(MASCOT_DIR, s.name);
    fs.writeFileSync(outPath, result.buffer);
    console.log(
      `✅ Wrote ${s.name} (crop ${result.cropW}x${result.cropH} -> 512x512 draw ${result.drawW}x${result.drawH}, ${(result.buffer.length / 1024).toFixed(1)} KB)`
    );
  }
}

main();
