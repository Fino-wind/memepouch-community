/**
 * Zero-dependency, 100% client-side GIF89a decoder, median-cut color quantizer,
 * LZW GIF89a encoder, and HTML5 video-to-GIF frame sampler.
 * All processing runs strictly in browser memory — files never leave the device.
 */

export type RgbaFrame = {
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
  delayCs: number; // centiseconds (1/100s), >= 2
};

export type CompressPreset = "sticker_500kb" | "imessage_10mb" | "custom";

export type CompressOptions = {
  preset: CompressPreset;
  maxWidth: number;
  frameSkip: number; // 1 = keep all, 2 = keep every 2nd, 3 = keep every 3rd
  maxColors: number; // 32..256
  preserveTransparency: boolean;
  onProgress?: (pct: number, label: string) => void;
};

export type CompressResult = {
  bytes: Uint8Array;
  width: number;
  height: number;
  frameCount: number;
  durationSec: number;
  avgFps: number;
  colorsUsed: number;
  hitTarget: boolean;
  targetBytes: number | null;
};

export const STICKER_LIMIT_BYTES = 500 * 1024;
export const IMESSAGE_LIMIT_BYTES = 10 * 1024 * 1024;

// ─── Browser-native ImageDecoder fast path + pure-JS GIF87a/89a fallback ────

type BrowserImageDecoder = {
  tracks: {
    ready: Promise<void>;
    selectedTrack: { frameCount: number } | null;
  };
  decode(options?: { frameIndex?: number }): Promise<{
    image: VideoFrame;
  }>;
  close(): void;
};

type BrowserImageDecoderCtor = new (init: {
  type: string;
  data: BufferSource;
}) => BrowserImageDecoder;

export async function decodeGifFrames(
  buffer: ArrayBuffer,
  onProgress?: (pct: number, label: string) => void,
): Promise<RgbaFrame[]> {
  onProgress?.(5, "Decoding GIF frames…");
  const ctor =
    typeof window !== "undefined"
      ? (window as unknown as { ImageDecoder?: BrowserImageDecoderCtor }).ImageDecoder
      : undefined;

  if (ctor) {
    try {
      const frames = await decodeWithImageDecoder(ctor, buffer, onProgress);
      if (frames.length > 0) return frames;
    } catch {
      // Fall through to pure-JS GIF89a decoder
    }
  }
  return decodeGifPureJS(new Uint8Array(buffer), onProgress);
}

async function decodeWithImageDecoder(
  Ctor: BrowserImageDecoderCtor,
  buffer: ArrayBuffer,
  onProgress?: (pct: number, label: string) => void,
): Promise<RgbaFrame[]> {
  const decoder = new Ctor({ type: "image/gif", data: buffer.slice(0) });
  try {
    await decoder.tracks.ready;
    const count = Math.min(decoder.tracks.selectedTrack?.frameCount ?? 1, 300);
    const out: RgbaFrame[] = [];
    let canvas: HTMLCanvasElement | null = null;
    let ctx: CanvasRenderingContext2D | null = null;

    for (let i = 0; i < count; i++) {
      const { image } = await decoder.decode({ frameIndex: i });
      const w = image.displayWidth;
      const h = image.displayHeight;
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        ctx = canvas.getContext("2d", { willReadFrequently: true });
      }
      if (!ctx || !canvas) {
        image.close();
        break;
      }
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(image, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      const durationUs = image.duration ?? 100_000;
      const rawCs = Math.round(durationUs / 10_000);
      const delayCs = rawCs >= 2 ? rawCs : 10;
      image.close();
      out.push({ rgba: new Uint8ClampedArray(data), width: w, height: h, delayCs });
      if (i % 5 === 0 || i === count - 1) {
        onProgress?.(5 + Math.round(((i + 1) / count) * 35), `Decoded ${i + 1}/${count} frames…`);
      }
    }
    return out;
  } finally {
    decoder.close();
  }
}

function lzwDecode(minCodeSize: number, encoded: Uint8Array, pixelCount: number): Uint8Array {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;

  const prefix = new Int32Array(4096);
  const suffix = new Uint8Array(4096);
  const stack = new Uint8Array(4096);

  for (let i = 0; i < clearCode; i++) {
    prefix[i] = -1;
    suffix[i] = i;
  }

  const out = new Uint8Array(pixelCount);
  let outPos = 0;
  let bitPos = 0;
  const totalBits = encoded.length * 8;

  const readCode = (): number => {
    if (bitPos + codeSize > totalBits) return eoiCode;
    let code = 0;
    for (let b = 0; b < codeSize; b++) {
      const byteIdx = (bitPos + b) >> 3;
      const bitIdx = (bitPos + b) & 7;
      if ((encoded[byteIdx] >> bitIdx) & 1) {
        code |= 1 << b;
      }
    }
    bitPos += codeSize;
    return code;
  };

  let prevCode = -1;
  let firstChar = 0;

  while (outPos < pixelCount) {
    const code = readCode();
    if (code === eoiCode) break;
    if (code === clearCode) {
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
      prevCode = -1;
      continue;
    }

    let inCode = code;
    let sp = 0;
    if (code >= nextCode) {
      if (prevCode === -1) break;
      stack[sp++] = firstChar;
      inCode = prevCode;
    }

    while (inCode >= clearCode && sp < 4096) {
      stack[sp++] = suffix[inCode];
      inCode = prefix[inCode];
    }
    if (inCode < 0 || inCode >= 4096) break;
    firstChar = suffix[inCode];
    stack[sp++] = firstChar;

    while (sp > 0 && outPos < pixelCount) {
      out[outPos++] = stack[--sp];
    }

    if (prevCode !== -1 && nextCode < 4096) {
      prefix[nextCode] = prevCode;
      suffix[nextCode] = firstChar;
      nextCode++;
      if (nextCode === 1 << codeSize && codeSize < 12) {
        codeSize++;
      }
    }
    prevCode = code;
  }
  return out;
}

function decodeGifPureJS(
  bytes: Uint8Array,
  onProgress?: (pct: number, label: string) => void,
): RgbaFrame[] {
  if (bytes.length < 14) throw new Error("File is too small to be a valid GIF.");
  const sig = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3], bytes[4], bytes[5]);
  if (sig !== "GIF87a" && sig !== "GIF89a") {
    throw new Error("Unsupported file: expected a GIF87a or GIF89a image.");
  }

  const width = bytes[6] | (bytes[7] << 8);
  const height = bytes[8] | (bytes[9] << 8);
  const packed = bytes[10];
  let offset = 13;

  let gct: Uint8Array | null = null;
  if (packed & 0x80) {
    const gctBytes = 3 * (1 << ((packed & 0x07) + 1));
    gct = bytes.subarray(offset, offset + gctBytes);
    offset += gctBytes;
  }

  const readSubBlocks = (): Uint8Array => {
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (offset < bytes.length) {
      const len = bytes[offset++];
      if (len === 0) break;
      const slice = bytes.subarray(offset, Math.min(offset + len, bytes.length));
      chunks.push(slice);
      total += slice.length;
      offset += len;
    }
    const merged = new Uint8Array(total);
    let pos = 0;
    for (const c of chunks) {
      merged.set(c, pos);
      pos += c.length;
    }
    return merged;
  };

  const canvas = new Uint8ClampedArray(width * height * 4);
  const frames: RgbaFrame[] = [];
  let delayCs = 10;
  let disposal = 0;
  let transparentIdx = -1;

  while (offset < bytes.length && frames.length < 300) {
    const introducer = bytes[offset++];
    if (introducer === 0x3b) break;
    if (introducer === 0x21) {
      if (offset >= bytes.length) break;
      const label = bytes[offset++];
      if (label === 0xf9 && offset + 5 < bytes.length) {
        const blockSize = bytes[offset++];
        if (blockSize >= 4) {
          const gceFlags = bytes[offset];
          disposal = (gceFlags >> 2) & 0x07;
          const hasTrans = (gceFlags & 0x01) !== 0;
          const rawDelay = bytes[offset + 1] | (bytes[offset + 2] << 8);
          delayCs = rawDelay >= 2 ? rawDelay : 10;
          transparentIdx = hasTrans ? bytes[offset + 3] : -1;
        }
        offset += blockSize;
        if (offset < bytes.length && bytes[offset] === 0) offset++;
      } else {
        readSubBlocks();
      }
    } else if (introducer === 0x2c) {
      if (offset + 9 > bytes.length) break;
      const left = bytes[offset] | (bytes[offset + 1] << 8);
      const top = bytes[offset + 2] | (bytes[offset + 3] << 8);
      const fw = bytes[offset + 4] | (bytes[offset + 5] << 8);
      const fh = bytes[offset + 6] | (bytes[offset + 7] << 8);
      const imgFlags = bytes[offset + 8];
      offset += 9;

      const interlaced = (imgFlags & 0x40) !== 0;
      let palette = gct;
      if (imgFlags & 0x80) {
        const lctBytes = 3 * (1 << ((imgFlags & 0x07) + 1));
        palette = bytes.subarray(offset, offset + lctBytes);
        offset += lctBytes;
      }
      if (offset >= bytes.length) break;
      const minCodeSize = bytes[offset++];
      const lzwData = readSubBlocks();
      const indices = lzwDecode(minCodeSize, lzwData, fw * fh);
      const prevCanvas = disposal === 3 ? new Uint8ClampedArray(canvas) : null;

      if (palette) {
        const passStarts = [0, 4, 2, 1];
        const passSteps = [8, 8, 4, 2];
        let srcRow = 0;
        const paintRow = (rowY: number, idxOffset: number) => {
          const dstY = top + rowY;
          if (dstY < 0 || dstY >= height) return;
          for (let x = 0; x < fw; x++) {
            const colorIdx = indices[idxOffset + x];
            if (colorIdx === transparentIdx) continue;
            const dstX = left + x;
            if (dstX < 0 || dstX >= width) continue;
            const p = colorIdx * 3;
            const d = (dstY * width + dstX) * 4;
            canvas[d] = palette[p];
            canvas[d + 1] = palette[p + 1];
            canvas[d + 2] = palette[p + 2];
            canvas[d + 3] = 255;
          }
        };

        if (interlaced) {
          for (let pass = 0; pass < 4; pass++) {
            for (let y = passStarts[pass]; y < fh; y += passSteps[pass]) {
              paintRow(y, srcRow * fw);
              srcRow++;
            }
          }
        } else {
          for (let y = 0; y < fh; y++) {
            paintRow(y, y * fw);
          }
        }
      }

      frames.push({
        rgba: new Uint8ClampedArray(canvas),
        width,
        height,
        delayCs,
      });

      if (disposal === 2) {
        for (let y = top; y < Math.min(height, top + fh); y++) {
          for (let x = left; x < Math.min(width, left + fw); x++) {
            const d = (y * width + x) * 4;
            canvas[d] = 0;
            canvas[d + 1] = 0;
            canvas[d + 2] = 0;
            canvas[d + 3] = 0;
          }
        }
      } else if (disposal === 3 && prevCanvas) {
        canvas.set(prevCanvas);
      }

      delayCs = 10;
      disposal = 0;
      transparentIdx = -1;
      if (frames.length % 10 === 0) {
        onProgress?.(Math.min(40, 10 + frames.length), `Decoded ${frames.length} frames…`);
      }
    } else {
      break;
    }
  }
  return frames;
}

// ─── Video (MP4 / MOV / WebM) Frame Sampler ─────────────────────────────────

export async function extractVideoFrames(
  file: File,
  startSec: number,
  endSec: number,
  fps: number,
  maxEdge: number,
  onProgress?: (pct: number, label: string) => void,
): Promise<RgbaFrame[]> {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";

  try {
    await new Promise<void>((resolve, reject) => {
      const done = () => {
        video.removeEventListener("loadedmetadata", done);
        resolve();
      };
      video.addEventListener("loadedmetadata", done);
      video.onerror = () => reject(new Error("This browser could not decode the video track."));
      video.src = url;
      video.load();
    });

    const totalDur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 1;
    const safeStart = Math.max(0, Math.min(startSec, Math.max(0, totalDur - 0.1)));
    const safeEnd = Math.max(safeStart + 0.1, Math.min(endSec, safeStart + 10, totalDur));
    const span = safeEnd - safeStart;
    const clampedFps = Math.max(5, Math.min(50, fps));
    const delayCs = Math.max(2, Math.round(100 / clampedFps));
    const stepSec = delayCs / 100;
    const targetCount = Math.max(1, Math.min(200, Math.floor(span / stepSec) + 1));

    const srcW = video.videoWidth || 320;
    const srcH = video.videoHeight || 320;
    const scale = Math.min(1, maxEdge / Math.max(srcW, srcH));
    const dstW = Math.max(16, Math.round((srcW * scale) / 2) * 2);
    const dstH = Math.max(16, Math.round((srcH * scale) / 2) * 2);

    const canvas = document.createElement("canvas");
    canvas.width = dstW;
    canvas.height = dstH;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas 2D context unavailable.");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const seekTo = (t: number) =>
      new Promise<void>((resolve) => {
        // Nudge t=0 to 0.001 when readyState < HAVE_CURRENT_DATA so Safari/Chrome
        // actually decode the first frame and fire `seeked` instead of no-oping.
        const maxT = Math.max(0.001, totalDur - 0.01);
        const rawTarget = Math.min(t, maxT);
        const target = rawTarget === 0 && video.readyState < 2 ? Math.min(0.001, maxT) : rawTarget;
        if (Math.abs(video.currentTime - target) < 0.0005 && video.readyState >= 2) {
          resolve();
          return;
        }
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          video.removeEventListener("seeked", done);
          resolve();
        };
        video.addEventListener("seeked", done);
        video.currentTime = target;
        setTimeout(done, 400);
      });

    const frames: RgbaFrame[] = [];
    for (let i = 0; i < targetCount; i++) {
      const t = safeStart + i * stepSec;
      await seekTo(t);
      ctx.drawImage(video, 0, 0, dstW, dstH);
      const data = ctx.getImageData(0, 0, dstW, dstH).data;
      frames.push({
        rgba: new Uint8ClampedArray(data),
        width: dstW,
        height: dstH,
        delayCs,
      });
      onProgress?.(
        5 + Math.round(((i + 1) / targetCount) * 45),
        `Captured video frame ${i + 1}/${targetCount}…`,
      );
    }
    return frames;
  } finally {
    video.src = "";
    URL.revokeObjectURL(url);
  }
}

// ─── Frame Resizing & Median-Cut Quantization + GIF89a LZW Encoder ──────────

function resizeFrames(frames: RgbaFrame[], targetMaxEdge: number): RgbaFrame[] {
  if (frames.length === 0) return [];
  const srcW = frames[0].width;
  const srcH = frames[0].height;
  const longest = Math.max(srcW, srcH);
  if (longest <= targetMaxEdge) return frames;

  const scale = targetMaxEdge / longest;
  const dstW = Math.max(16, Math.round((srcW * scale) / 2) * 2);
  const dstH = Math.max(16, Math.round((srcH * scale) / 2) * 2);

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = srcW;
  srcCanvas.height = srcH;
  const srcCtx = srcCanvas.getContext("2d");

  const dstCanvas = document.createElement("canvas");
  dstCanvas.width = dstW;
  dstCanvas.height = dstH;
  const dstCtx = dstCanvas.getContext("2d", { willReadFrequently: true });
  if (!srcCtx || !dstCtx) return frames;
  dstCtx.imageSmoothingEnabled = true;
  dstCtx.imageSmoothingQuality = "high";

  return frames.map((f) => {
    const imgData = new ImageData(new Uint8ClampedArray(f.rgba), srcW, srcH);
    srcCtx.clearRect(0, 0, srcW, srcH);
    srcCtx.putImageData(imgData, 0, 0);
    dstCtx.clearRect(0, 0, dstW, dstH);
    dstCtx.drawImage(srcCanvas, 0, 0, dstW, dstH);
    return {
      rgba: new Uint8ClampedArray(dstCtx.getImageData(0, 0, dstW, dstH).data),
      width: dstW,
      height: dstH,
      delayCs: f.delayCs,
    };
  });
}

function subsampleFrames(frames: RgbaFrame[], stride: number): RgbaFrame[] {
  if (stride <= 1 || frames.length <= 1) return frames;
  const out: RgbaFrame[] = [];
  for (let i = 0; i < frames.length; i += stride) {
    let mergedDelay = 0;
    for (let j = i; j < Math.min(frames.length, i + stride); j++) {
      mergedDelay += frames[j].delayCs;
    }
    out.push({
      rgba: frames[i].rgba,
      width: frames[i].width,
      height: frames[i].height,
      delayCs: Math.max(2, mergedDelay),
    });
  }
  return out;
}

type ColorBucket = {
  rSum: number;
  gSum: number;
  bSum: number;
  count: number;
  rMin: number;
  rMax: number;
  gMin: number;
  gMax: number;
  bMin: number;
  bMax: number;
  colors: number[];
};

function buildBucket(colors: number[], hist: Uint32Array): ColorBucket {
  let rMin = 31;
  let rMax = 0;
  let gMin = 31;
  let gMax = 0;
  let bMin = 31;
  let bMax = 0;
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  for (let i = 0; i < colors.length; i++) {
    const c = colors[i];
    const w = hist[c];
    const r = (c >> 10) & 31;
    const g = (c >> 5) & 31;
    const b = c & 31;
    if (r < rMin) rMin = r;
    if (r > rMax) rMax = r;
    if (g < gMin) gMin = g;
    if (g > gMax) gMax = g;
    if (b < bMin) bMin = b;
    if (b > bMax) bMax = b;
    rSum += r * w;
    gSum += g * w;
    bSum += b * w;
    count += w;
  }
  return { rSum, gSum, bSum, count, rMin, rMax, gMin, gMax, bMin, bMax, colors };
}

function quantizeFrame(
  rgba: Uint8ClampedArray,
  maxColors: number,
  preserveTransparency: boolean,
): {
  palette: Uint8Array;
  paletteBits: number; // 1..8 (table size = 1 << paletteBits)
  indices: Uint8Array;
  transparentIndex: number;
} {
  const pixelCount = rgba.length >> 2;
  const hist = new Uint32Array(32768);
  let hasAlpha = false;

  for (let p = 0; p < pixelCount; p++) {
    const off = p << 2;
    if (preserveTransparency && rgba[off + 3] < 128) {
      hasAlpha = true;
      continue;
    }
    const key = ((rgba[off] >> 3) << 10) | ((rgba[off + 1] >> 3) << 5) | (rgba[off + 2] >> 3);
    hist[key]++;
  }

  const uniqueColors: number[] = [];
  for (let i = 0; i < 32768; i++) {
    if (hist[i] > 0) uniqueColors.push(i);
  }

  const reserved = hasAlpha ? 1 : 0;
  const targetColors = Math.max(2, Math.min(256, maxColors) - reserved);
  const buckets: ColorBucket[] =
    uniqueColors.length > 0 ? [buildBucket(uniqueColors, hist)] : [];

  while (buckets.length < targetColors) {
    let bestIdx = -1;
    let bestScore = -1;
    for (let i = 0; i < buckets.length; i++) {
      const b = buckets[i];
      if (b.colors.length < 2) continue;
      const span = Math.max(b.rMax - b.rMin, b.gMax - b.gMin, b.bMax - b.bMin);
      const score = span * Math.sqrt(b.count);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    if (bestIdx === -1) break;

    const bucket = buckets[bestIdx];
    const rSpan = bucket.rMax - bucket.rMin;
    const gSpan = bucket.gMax - bucket.gMin;
    const bSpan = bucket.bMax - bucket.bMin;
    const shift = rSpan >= gSpan && rSpan >= bSpan ? 10 : gSpan >= bSpan ? 5 : 0;

    bucket.colors.sort((a, b) => ((a >> shift) & 31) - ((b >> shift) & 31));
    const half = bucket.count / 2;
    let acc = 0;
    let split = 1;
    for (let i = 0; i < bucket.colors.length - 1; i++) {
      acc += hist[bucket.colors[i]];
      if (acc >= half) {
        split = i + 1;
        break;
      }
    }
    const left = bucket.colors.slice(0, split);
    const right = bucket.colors.slice(split);
    buckets.splice(bestIdx, 1, buildBucket(left, hist), buildBucket(right, hist));
  }

  const usedEntries = Math.max(2, buckets.length + reserved);
  let paletteBits = 1;
  while (1 << paletteBits < usedEntries && paletteBits < 8) paletteBits++;
  const tableSize = 1 << paletteBits;
  const palette = new Uint8Array(tableSize * 3);
  const palR = new Int32Array(buckets.length);
  const palG = new Int32Array(buckets.length);
  const palB = new Int32Array(buckets.length);

  for (let i = 0; i < buckets.length; i++) {
    const b = buckets[i];
    const r = Math.min(255, Math.round((b.rSum / Math.max(1, b.count)) * 8 + 4));
    const g = Math.min(255, Math.round((b.gSum / Math.max(1, b.count)) * 8 + 4));
    const bl = Math.min(255, Math.round((b.bSum / Math.max(1, b.count)) * 8 + 4));
    palette[i * 3] = r;
    palette[i * 3 + 1] = g;
    palette[i * 3 + 2] = bl;
    palR[i] = r;
    palG[i] = g;
    palB[i] = bl;
  }

  const transparentIndex = hasAlpha ? buckets.length : -1;
  const lut = new Int16Array(32768).fill(-1);
  const indices = new Uint8Array(pixelCount);

  for (let p = 0; p < pixelCount; p++) {
    const off = p << 2;
    if (hasAlpha && rgba[off + 3] < 128) {
      indices[p] = transparentIndex;
      continue;
    }
    const r = rgba[off];
    const g = rgba[off + 1];
    const b = rgba[off + 2];
    const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
    let mapped = lut[key];
    if (mapped === -1) {
      let bestDist = 0x7fffffff;
      let bestIdx = 0;
      for (let i = 0; i < buckets.length; i++) {
        const dr = r - palR[i];
        const dg = g - palG[i];
        const db = b - palB[i];
        const dist = dr * dr * 2 + dg * dg * 4 + db * db;
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
          if (dist === 0) break;
        }
      }
      mapped = bestIdx;
      lut[key] = mapped;
    }
    indices[p] = mapped;
  }

  return { palette, paletteBits, indices, transparentIndex };
}

class ByteWriter {
  private buf: Uint8Array;
  private pos = 0;

  constructor(initialCapacity = 65536) {
    this.buf = new Uint8Array(initialCapacity);
  }

  private ensure(extra: number) {
    if (this.pos + extra <= this.buf.length) return;
    let next = this.buf.length * 2;
    while (next < this.pos + extra) next *= 2;
    const grown = new Uint8Array(next);
    grown.set(this.buf.subarray(0, this.pos));
    this.buf = grown;
  }

  writeByte(b: number) {
    this.ensure(1);
    this.buf[this.pos++] = b & 0xff;
  }

  writeUInt16LE(v: number) {
    this.ensure(2);
    this.buf[this.pos++] = v & 0xff;
    this.buf[this.pos++] = (v >> 8) & 0xff;
  }

  writeBytes(bytes: ArrayLike<number>) {
    this.ensure(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      this.buf[this.pos++] = bytes[i] & 0xff;
    }
  }

  writeAscii(str: string) {
    this.ensure(str.length);
    for (let i = 0; i < str.length; i++) {
      this.buf[this.pos++] = str.charCodeAt(i) & 0xff;
    }
  }

  toUint8Array(): Uint8Array {
    return this.buf.slice(0, this.pos);
  }
}

function writeLzwData(writer: ByteWriter, indices: Uint8Array, minCodeSize: number) {
  const safeMin = Math.max(2, Math.min(8, minCodeSize));
  writer.writeByte(safeMin);

  const clearCode = 1 << safeMin;
  const eoiCode = clearCode + 1;
  let codeSize = safeMin + 1;
  let nextCode = eoiCode + 1;

  // Open-addressed hash table (size 8192) for fast (prefix << 8 | suffix) -> code lookup
  const tableSize = 8192;
  const keys = new Int32Array(tableSize).fill(-1);
  const vals = new Uint16Array(tableSize);

  const block = new Uint8Array(255);
  let blockLen = 0;
  let bitAcc = 0;
  let bitCount = 0;

  const flushBlock = () => {
    if (blockLen === 0) return;
    writer.writeByte(blockLen);
    writer.writeBytes(block.subarray(0, blockLen));
    blockLen = 0;
  };

  const emitCode = (code: number) => {
    bitAcc |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      block[blockLen++] = bitAcc & 0xff;
      bitAcc >>= 8;
      bitCount -= 8;
      if (blockLen === 255) flushBlock();
    }
  };

  const resetTable = () => {
    keys.fill(-1);
    codeSize = safeMin + 1;
    nextCode = eoiCode + 1;
  };

  emitCode(clearCode);
  if (indices.length > 0) {
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      let slot = ((key * 2654435761) >>> 19) & (tableSize - 1);
      let found = -1;
      while (keys[slot] !== -1) {
        if (keys[slot] === key) {
          found = vals[slot];
          break;
        }
        slot = (slot + 1) & (tableSize - 1);
      }
      if (found !== -1) {
        prefix = found;
      } else {
        emitCode(prefix);
        if (nextCode < 4096) {
          keys[slot] = key;
          vals[slot] = nextCode++;
          if (nextCode > 1 << codeSize && codeSize < 12) {
            codeSize++;
          }
        } else {
          emitCode(clearCode);
          resetTable();
        }
        prefix = k;
      }
    }
    emitCode(prefix);
  }
  emitCode(eoiCode);
  if (bitCount > 0) {
    block[blockLen++] = bitAcc & 0xff;
  }
  flushBlock();
  writer.writeByte(0x00); // Block terminator
}

export function encodeGif(
  frames: RgbaFrame[],
  maxColors: number,
  preserveTransparency: boolean,
): Uint8Array {
  if (frames.length === 0) throw new Error("No frames to encode.");
  const width = frames[0].width;
  const height = frames[0].height;
  const writer = new ByteWriter(Math.max(32768, frames.length * width * height * 0.25));

  // Header
  writer.writeAscii("GIF89a");
  // Logical Screen Descriptor (no global color table; each frame carries a tailored LCT)
  writer.writeUInt16LE(width);
  writer.writeUInt16LE(height);
  writer.writeByte(0x70); // 8-bit color resolution, no GCT
  writer.writeByte(0);
  writer.writeByte(0);

  // NETSCAPE2.0 Infinite Loop Application Extension
  if (frames.length > 1) {
    writer.writeBytes([0x21, 0xff, 0x0b]);
    writer.writeAscii("NETSCAPE2.0");
    writer.writeBytes([0x03, 0x01, 0x00, 0x00, 0x00]);
  }

  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    const q = quantizeFrame(f.rgba, maxColors, preserveTransparency);
    const hasTrans = q.transparentIndex >= 0;
    const disposal = hasTrans ? 2 : 1;

    // Graphic Control Extension
    writer.writeBytes([0x21, 0xf9, 0x04]);
    writer.writeByte((disposal << 2) | (hasTrans ? 0x01 : 0x00));
    writer.writeUInt16LE(Math.max(2, f.delayCs));
    writer.writeByte(hasTrans ? q.transparentIndex : 0);
    writer.writeByte(0x00);

    // Image Descriptor
    writer.writeByte(0x2c);
    writer.writeUInt16LE(0);
    writer.writeUInt16LE(0);
    writer.writeUInt16LE(width);
    writer.writeUInt16LE(height);
    writer.writeByte(0x80 | (q.paletteBits - 1));

    // Local Color Table
    writer.writeBytes(q.palette);
    // Image Data
    writeLzwData(writer, q.indices, Math.max(2, q.paletteBits));
  }

  writer.writeByte(0x3b); // Trailer
  return writer.toUint8Array();
}

export async function compressFramesForIMessage(
  sourceFrames: RgbaFrame[],
  options: CompressOptions,
): Promise<CompressResult> {
  if (sourceFrames.length === 0) {
    throw new Error("No frames found to compress.");
  }

  const targetBytes =
    options.preset === "sticker_500kb"
      ? STICKER_LIMIT_BYTES
      : options.preset === "imessage_10mb"
        ? IMESSAGE_LIMIT_BYTES
        : null;

  type Rung = { maxWidth: number; frameSkip: number; colors: number };
  const ladder: Rung[] =
    options.preset === "sticker_500kb"
      ? [
          { maxWidth: Math.min(options.maxWidth, 360), frameSkip: Math.max(1, options.frameSkip), colors: 128 },
          { maxWidth: 300, frameSkip: Math.max(1, options.frameSkip), colors: 96 },
          { maxWidth: 260, frameSkip: Math.max(2, options.frameSkip), colors: 64 },
          { maxWidth: 220, frameSkip: Math.max(2, options.frameSkip), colors: 48 },
          { maxWidth: 180, frameSkip: Math.max(3, options.frameSkip), colors: 32 },
        ]
      : options.preset === "imessage_10mb"
        ? [
            { maxWidth: Math.min(options.maxWidth, 600), frameSkip: Math.max(1, options.frameSkip), colors: 256 },
            { maxWidth: 480, frameSkip: Math.max(1, options.frameSkip), colors: 192 },
            { maxWidth: 400, frameSkip: Math.max(2, options.frameSkip), colors: 128 },
            { maxWidth: 320, frameSkip: Math.max(2, options.frameSkip), colors: 96 },
          ]
        : [
            {
              maxWidth: options.maxWidth,
              frameSkip: options.frameSkip,
              colors: options.maxColors,
            },
          ];

  let bestBytes: Uint8Array | null = null;
  let bestFrames: RgbaFrame[] = sourceFrames;
  let bestColors = options.maxColors;

  for (let i = 0; i < ladder.length; i++) {
    const rung = ladder[i];
    options.onProgress?.(
      50 + Math.round(((i + 0.5) / ladder.length) * 45),
      `Encoding pass ${i + 1}/${ladder.length} (${rung.maxWidth}px, ${rung.colors} colors)…`,
    );
    // Yield to browser paint loop between passes
    await new Promise((r) => setTimeout(r, 0));

    const sampled = subsampleFrames(sourceFrames, rung.frameSkip);
    const resized = resizeFrames(sampled, rung.maxWidth);
    const encoded = encodeGif(resized, rung.colors, options.preserveTransparency);

    bestBytes = encoded;
    bestFrames = resized;
    bestColors = rung.colors;

    if (targetBytes === null || encoded.byteLength <= targetBytes) {
      break;
    }
  }

  const finalBytes = bestBytes!;
  const totalCs = bestFrames.reduce((sum, f) => sum + f.delayCs, 0);
  const durationSec = totalCs / 100;
  const avgFps = bestFrames.length > 1 && durationSec > 0 ? bestFrames.length / durationSec : 0;

  options.onProgress?.(100, "Done");
  return {
    bytes: finalBytes,
    width: bestFrames[0].width,
    height: bestFrames[0].height,
    frameCount: bestFrames.length,
    durationSec,
    avgFps,
    colorsUsed: bestColors,
    hitTarget: targetBytes === null || finalBytes.byteLength <= targetBytes,
    targetBytes,
  };
}
