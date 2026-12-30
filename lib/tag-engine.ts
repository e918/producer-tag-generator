// In-browser producer tag: Kokoro 82M speaks the line, Web Audio shapes one of
// six styles, then the buffer is encoded to WAV and MP3. The model is fetched
// from Hugging Face the first time a visitor generates (about 88 MB) and cached
// by the browser. Nothing is uploaded.

import { styleById, spokenLine, STYLES, BEAT_SECONDS, type AccentId, type LineFormId, type StyleId, type StyleSpec } from "./tag-styles";

export const MODEL_ID = "onnx-community/Kokoro-82M-v1.0-ONNX";
export const MODEL_DTYPE = "q8" as const;

export type TagRequest = {
  name: string;
  lineForm: LineFormId;
  customLine: string;
  styleId: StyleId;
  accent: AccentId;
};

export type TagResult = {
  line: string;
  styleId: StyleId;
  accent: AccentId;
  duration: number;
  peakDb: number;
  wav: Blob;
  mp3: Blob;
  previewUrl: string;
};

export type ProgressFn = (stage: "load" | "speak" | "shape" | "accent" | "encode", fraction: number) => void;

type KokoroModule = typeof import("kokoro-js");
type KokoroInstance = {
  generate: (text: string, options: { voice: string; speed: number }) => Promise<{ audio: Float32Array; sampling_rate: number }>;
};

let kokoroPromise: Promise<KokoroInstance> | null = null;

const LOAD_IDLE_MS = 90_000;

type WasmThreadEnv = { numThreads?: number; proxy?: boolean };

declare module "onnxruntime-web" {
  export const env: { wasm?: WasmThreadEnv };
}

function asLoadError(error: unknown): Error {
  if (error instanceof Error && /load/i.test(error.message)) return error;
  const message = error instanceof Error ? error.message : String(error);
  return new Error(message ? `load failed: ${message}` : "load failed");
}

function pinSingleThread(wasm: WasmThreadEnv | undefined | null): void {
  if (!wasm) return;
  wasm.numThreads = 1;
  wasm.proxy = false;
}

let wasmPinned: Promise<void> | null = null;

type TransformersEnv = {
  wasm?: WasmThreadEnv;
  backends?: { onnx?: { wasm?: WasmThreadEnv } };
};

/** Once, before the first Kokoro import: WASM must not wait on SharedArrayBuffer workers. */
function pinWasmOnce(): Promise<void> {
  if (!wasmPinned) {
    wasmPinned = (async () => {
      const transformers = await import("@huggingface/transformers");
      const env = transformers.env as TransformersEnv;
      pinSingleThread(env.wasm);
      pinSingleThread(env.backends?.onnx?.wasm);
      try {
        const ort = await import("onnxruntime-web");
        pinSingleThread(ort.env?.wasm);
      } catch {
        // Package not resolvable from this bundle; transformers backends.onnx.wasm is already pinned.
      }
    })().catch((error) => {
      wasmPinned = null;
      throw asLoadError(error);
    });
  }
  return wasmPinned;
}

function idleRace<T>(work: (touch: () => void) => Promise<T>, idleMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let timer: ReturnType<typeof setTimeout>;
    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(asLoadError(error));
    };
    const arm = () => {
      clearTimeout(timer);
      timer = setTimeout(() => fail(new Error("load timed out")), idleMs);
    };
    arm();
    work(arm).then(
      (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      },
      fail,
    );
  });
}

export function loadVoice(onProgress?: (fraction: number) => void): Promise<KokoroInstance> {
  if (!kokoroPromise) {
    kokoroPromise = (async () => {
      await pinWasmOnce();
      const mod: KokoroModule = await import("kokoro-js");
      const tts = await idleRace(
        (touch) => mod.KokoroTTS.from_pretrained(MODEL_ID, {
          dtype: MODEL_DTYPE,
          device: "wasm",
          progress_callback: (info: { status?: string; progress?: number }) => {
            touch();
            if (typeof info?.progress === "number") onProgress?.(Math.max(0, Math.min(1, info.progress)));
          },
        }),
        LOAD_IDLE_MS,
      );
      return tts as unknown as KokoroInstance;
    })().catch((error) => {
      kokoroPromise = null;
      throw asLoadError(error);
    });
  }
  return kokoroPromise;
}

function dbToGain(db: number): number {
  return Math.pow(10, db / 20);
}

function peakOf(buffer: AudioBuffer): number {
  let peak = 0;
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) peak = Math.max(peak, Math.abs(data[i]));
  }
  return peak;
}

function normalize(buffer: AudioBuffer, target = 0.89): void {
  const peak = peakOf(buffer);
  if (peak < 1e-6) return;
  const gain = Math.min(target / peak, 4);
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] *= gain;
  }
}

function stutterCopy(input: AudioBuffer, rate: number): AudioBuffer {
  const source = input.getChannelData(0);
  const slice = Math.floor(rate * 0.09);
  const gap = Math.floor(rate * 0.04);
  const repeats = 3;
  const outLength = Math.min(source.length, slice) * repeats + gap * (repeats - 1) + Math.max(0, source.length - slice);
  const context = new OfflineAudioContext(1, outLength, rate);
  const output = context.createBuffer(1, outLength, rate);
  const data = output.getChannelData(0);
  const chunk = source.subarray(0, Math.min(slice, source.length));
  let write = 0;
  for (let pass = 0; pass < repeats; pass += 1) {
    data.set(chunk, write);
    write += chunk.length + gap;
  }
  if (source.length > slice) data.set(source.subarray(slice), write);
  return output;
}

function makeImpulse(context: BaseAudioContext, seconds: number, rate: number): AudioBuffer {
  const length = Math.max(1, Math.floor(seconds * rate));
  const impulse = context.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.4);
    }
  }
  return impulse;
}

function accentBuffer(kind: AccentId, rate: number): AudioBuffer | null {
  if (kind === "none") return null;
  const seconds = kind === "kick" ? 0.28 : 0.55;
  const length = Math.floor(rate * seconds);
  const context = new OfflineAudioContext(1, length, rate);
  const buffer = context.createBuffer(1, length, rate);
  const data = buffer.getChannelData(0);
  if (kind === "kick") {
    for (let i = 0; i < length; i += 1) {
      const t = i / rate;
      const freq = 140 * Math.exp(-t * 18) + 42;
      const env = Math.exp(-t * 9);
      data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.9;
    }
  } else {
    for (let i = 0; i < length; i += 1) {
      const t = i / rate;
      const freq = 740 + Math.sin(t * 18) * 180;
      const env = Math.min(1, t * 30) * Math.exp(-t * 2.2);
      data[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.35;
    }
  }
  return buffer;
}

async function renderStyle(speech: Float32Array, rate: number, style: StyleSpec, accent: AccentId): Promise<AudioBuffer> {
  const voiced = style.stutter
    ? stutterCopy(floatToBuffer(speech, rate), rate)
    : floatToBuffer(speech, rate);
  const tail = style.reverbTail + style.delayBeats * BEAT_SECONDS * style.delayEchoes + (accent === "none" ? 0.15 : 0.55);
  const length = Math.ceil(voiced.duration * rate + tail * rate);
  const context = new OfflineAudioContext(2, length, rate);
  const source = context.createBufferSource();
  source.buffer = voiced;
  source.playbackRate.value = style.pitch;

  const highpass = context.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = style.highpassHz > 0 ? style.highpassHz : 20;
  const presence = context.createBiquadFilter();
  presence.type = style.presenceHz > 0 && style.presenceHz < 400 ? "lowshelf" : "highshelf";
  presence.frequency.value = style.presenceHz > 0 ? style.presenceHz : 1000;
  presence.gain.value = style.presenceDb;
  const lowpass = context.createBiquadFilter();
  lowpass.type = "lowpass";
  // Nyquist is rate/2. Kokoro speaks at 24 kHz, so 18 kHz is illegal and throws.
  const nyquist = rate / 2 - 100;
  lowpass.frequency.value = Math.min(style.lowpassHz > 0 ? style.lowpassHz : nyquist, nyquist);
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -18;
  compressor.knee.value = 8;
  compressor.ratio.value = style.compressionRatio;
  compressor.attack.value = 0.004;
  compressor.release.value = 0.12;

  const voiceGain = context.createGain();
  voiceGain.gain.value = style.gain * dbToGain(style.makeupDb);
  const dry = context.createGain();
  dry.gain.value = 1 - style.reverbMix * 0.5;
  const wet = context.createGain();
  wet.gain.value = style.reverbMix;

  source.connect(highpass);
  highpass.connect(presence);
  presence.connect(lowpass);
  lowpass.connect(compressor);
  compressor.connect(voiceGain);
  voiceGain.connect(dry);
  dry.connect(context.destination);

  if (style.delayEchoes > 0 && style.delayBeats > 0) {
    const seconds = style.delayBeats * BEAT_SECONDS;
    const delayOut = context.createGain();
    delayOut.gain.value = 0.55;
    if (style.delayPingPong) {
      // Stereo alternating delay, finite: echo n swaps channel and stops at delayEchoes.
      // Walkie-Talkie is 0.5 beats, feedback 0.35, 3 echoes, no reverb.
      const echoes = Math.max(1, Math.round(style.delayEchoes));
      for (let echo = 1; echo <= echoes; echo += 1) {
        const tap = context.createDelay(2);
        tap.delayTime.value = seconds * echo;
        const tapGain = context.createGain();
        tapGain.gain.value = Math.pow(style.delayFeedback, echo);
        const pan = context.createStereoPanner();
        pan.pan.value = echo % 2 === 1 ? 1 : -1;
        voiceGain.connect(tap);
        tap.connect(tapGain);
        tapGain.connect(pan);
        pan.connect(delayOut);
      }
    } else {
      const delay = context.createDelay(2);
      delay.delayTime.value = seconds;
      const feedback = context.createGain();
      feedback.gain.value = style.delayFeedback;
      voiceGain.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(delayOut);
    }
    delayOut.connect(dry);
  }

  if (style.reverbMix > 0 && style.reverbTail > 0) {
    const convolver = context.createConvolver();
    convolver.buffer = makeImpulse(context, style.reverbTail, rate);
    voiceGain.connect(convolver);
    convolver.connect(wet);
    wet.connect(context.destination);
  }

  const hit = accentBuffer(accent, rate);
  if (hit) {
    const accentSource = context.createBufferSource();
    accentSource.buffer = hit;
    const accentGain = context.createGain();
    accentGain.gain.value = accent === "kick" ? 0.72 : 0.42;
    accentSource.connect(accentGain);
    accentGain.connect(context.destination);
    accentSource.start(0.02);
  }

  source.start(0.04);
  const rendered = await context.startRendering();
  if (style.bitCrush > 0 && style.bitMix > 0) crushInPlace(rendered, style.bitCrush, style.bitMix);
  normalize(rendered, 0.89);
  return rendered;
}

function floatToBuffer(samples: Float32Array, rate: number): AudioBuffer {
  const context = new OfflineAudioContext(1, samples.length, rate);
  const buffer = context.createBuffer(1, samples.length, rate);
  buffer.copyToChannel(samples.slice(), 0);
  return buffer;
}

function crushInPlace(buffer: AudioBuffer, bits: number, mix: number): void {
  const steps = Math.pow(2, Math.max(2, bits));
  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) {
      const crushed = Math.round(data[i] * steps) / steps;
      data[i] = data[i] * (1 - mix) + crushed * mix;
    }
  }
}

function encodeWav(buffer: AudioBuffer): Blob {
  const channels = buffer.numberOfChannels;
  const rate = buffer.sampleRate;
  const frames = buffer.length;
  const bytes = new ArrayBuffer(44 + frames * channels * 2);
  const view = new DataView(bytes);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + frames * channels * 2, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, frames * channels * 2, true);
  const channelData = Array.from({ length: channels }, (_, index) => buffer.getChannelData(index));
  let offset = 44;
  for (let frame = 0; frame < frames; frame += 1) {
    for (let channel = 0; channel < channels; channel += 1) {
      const sample = Math.max(-1, Math.min(1, channelData[channel][frame]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([bytes], { type: "audio/wav" });
}

async function encodeMp3(buffer: AudioBuffer): Promise<Blob> {
  // lamejs 1.2.1 throws "MPEGMode is not defined" on encode. @breezystack/lamejs
  // is the maintained build of the same encoder and exports Mp3Encoder.
  const lame = await import("@breezystack/lamejs");
  const Mp3Encoder = lame.Mp3Encoder;
  const rate = buffer.sampleRate;
  const channels = Math.min(2, buffer.numberOfChannels);
  const encoder = new Mp3Encoder(channels, rate, 160);
  const left = buffer.getChannelData(0);
  const right = channels > 1 ? buffer.getChannelData(1) : left;
  const block = 1152;
  const parts: Uint8Array[] = [];
  const leftI = new Int16Array(block);
  const rightI = new Int16Array(block);
  for (let start = 0; start < left.length; start += block) {
    const count = Math.min(block, left.length - start);
    for (let i = 0; i < count; i += 1) {
      const l = Math.max(-1, Math.min(1, left[start + i]));
      const r = Math.max(-1, Math.min(1, right[start + i]));
      leftI[i] = l < 0 ? l * 0x8000 : l * 0x7fff;
      rightI[i] = r < 0 ? r * 0x8000 : r * 0x7fff;
    }
    const chunk = encoder.encodeBuffer(leftI.subarray(0, count), rightI.subarray(0, count));
    if (chunk.length) parts.push(new Uint8Array(chunk));
  }
  const end = encoder.flush();
  if (end.length) parts.push(new Uint8Array(end));
  return new Blob(parts as BlobPart[], { type: "audio/mpeg" });
}

export async function renderTag(request: TagRequest, onProgress?: ProgressFn): Promise<TagResult> {
  const line = spokenLine(request.name, request.lineForm, request.customLine);
  if (!line) throw new Error("empty");
  if (line.length > 50) throw new Error("long");
  onProgress?.("load", 0.02);
  const voice = await loadVoice((fraction) => onProgress?.("load", 0.02 + fraction * 0.7));
  onProgress?.("speak", 0.74);
  const style = styleById(request.styleId);
  const spoken = await voice.generate(line, { voice: style.voice, speed: style.speed });
  onProgress?.("shape", 0.84);
  const shaped = await renderStyle(spoken.audio, spoken.sampling_rate, style, "none");
  onProgress?.("accent", 0.9);
  const withAccent = request.accent === "none"
    ? shaped
    : await renderStyle(spoken.audio, spoken.sampling_rate, style, request.accent);
  onProgress?.("encode", 0.94);
  const wav = encodeWav(withAccent);
  const mp3 = await encodeMp3(withAccent);
  onProgress?.("encode", 1);
  const peak = peakOf(withAccent);
  return {
    line,
    styleId: style.id,
    accent: request.accent,
    duration: withAccent.duration,
    peakDb: peak > 0 ? 20 * Math.log10(peak) : -Infinity,
    wav,
    mp3,
    previewUrl: URL.createObjectURL(wav),
  };
}

export function revokePreview(url: string | null): void {
  if (url) URL.revokeObjectURL(url);
}

export const LEO_LINE = "Leo on the beat";
export const LEO_VOICE = "bm_george";
export const LEO_SPEED = 1;

export type PairSide = { previewUrl: string; duration: number };

/** One Kokoro take of the fictional Leo line, then each style's wet chain on that same take. */
export async function renderLeoPairs(
  onProgress?: (done: number, total: number) => void,
): Promise<{ styleId: StyleId; dry: PairSide; wet: PairSide }[]> {
  const voice = await loadVoice();
  const spoken = await voice.generate(LEO_LINE, { voice: LEO_VOICE, speed: LEO_SPEED });
  // One dry reference: the same Kokoro take, lightly shaped once, shared by every pair.
  const dryStyle = drySpec(STYLES[0]);
  const dryBuffer = await renderStyle(spoken.audio, spoken.sampling_rate, dryStyle, "none");
  const dryUrl = URL.createObjectURL(encodeWav(dryBuffer));
  const dry: PairSide = { previewUrl: dryUrl, duration: dryBuffer.duration };
  const pairs: { styleId: StyleId; dry: PairSide; wet: PairSide }[] = [];
  const total = STYLES.length;
  for (let index = 0; index < total; index += 1) {
    const style = STYLES[index];
    const wetBuffer = await renderStyle(spoken.audio, spoken.sampling_rate, style, "none");
    pairs.push({
      styleId: style.id,
      dry,
      wet: { previewUrl: URL.createObjectURL(encodeWav(wetBuffer)), duration: wetBuffer.duration },
    });
    onProgress?.(index + 1, total);
  }
  return pairs;
}

function drySpec(style: StyleSpec): StyleSpec {
  return {
    ...style,
    highpassHz: 0,
    lowpassHz: 0,
    presenceDb: 0,
    gain: 1,
    bitCrush: 0,
    bitMix: 0,
    frameHold: 0,
    compressionRatio: 1,
    makeupDb: 0,
    delayBeats: 0,
    delayFeedback: 0,
    delayEchoes: 0,
    delayPingPong: false,
    reverbTail: 0,
    reverbMix: 0,
    stutter: false,
    pitch: 1,
  };
}
