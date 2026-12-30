// Style numbers from the plan's make.py notes (prd section 2, item 4).
// Speed and pitch are multipliers. Delay is counted in beats at 140 BPM
// (one beat is about 429 ms). Reverb is tail length in seconds, then mix.
// Stutter's delay and reverb never arrived: both stay at zero and the page says so.
// Walkie-Talkie is the sixth style, specified by the owner: bm_george, speed 1.00,
// 500 Hz high-pass, 2800 Hz low-pass, +6 dB, 7-bit crush mixed at 40%, compression
// 8:1, makeup 3, 0.5-beat alternating delay, feedback 0.35, 3 echoes, no reverb.

export type StyleId = "deep-male" | "whisper-female" | "high-female" | "robot" | "stutter" | "walkie-talkie";
export type AccentId = "none" | "kick" | "siren";
export type LineFormId = "on-the-beat" | "prod-by" | "made-this" | "on-the-track" | "custom";

export type StyleSpec = {
  id: StyleId;
  voice: string;
  speed: number;
  pitch: number;
  /** 0 means the plan named no high-pass for this style. */
  highpassHz: number;
  /** 0 means the plan named no low-pass for this style. */
  lowpassHz: number;
  /** Shelf or presence boost in dB. 0 means none was named. */
  presenceDb: number;
  /** Where the presence boost sits, when one was named. */
  presenceHz: number;
  /** Linear gain. 1 means the plan named no extra gain. */
  gain: number;
  /** Bit depth of the crush. 0 means none. */
  bitCrush: number;
  bitMix: number;
  /** Hold every Nth vocoder frame. 0 means no hold. */
  frameHold: number;
  compressionRatio: number;
  makeupDb: number;
  /** 0 with delayEchoes 0 means the plan left delay unset. */
  delayBeats: number;
  delayFeedback: number;
  delayEchoes: number;
  /** Stereo alternating taps. The other styles stay mono-tap. */
  delayPingPong: boolean;
  /** 0 with reverbMix 0 means the plan left reverb unset. */
  reverbTail: number;
  reverbMix: number;
  stutter: boolean;
  /** True when delay or reverb was not in the notes that arrived. */
  spaceUnset: boolean;
};

export const BPM = 140;
export const BEAT_SECONDS = 60 / BPM;

export const STYLES: StyleSpec[] = [
  {
    id: "deep-male",
    voice: "am_fenrir",
    speed: 0.95,
    pitch: 0.78,
    highpassHz: 0,
    lowpassHz: 0,
    presenceDb: 6,
    presenceHz: 140,
    gain: 1,
    bitCrush: 0,
    bitMix: 0,
    frameHold: 0,
    compressionRatio: 4,
    makeupDb: 2,
    delayBeats: 0.75,
    delayFeedback: 0.4,
    delayEchoes: 3,
    delayPingPong: false,
    reverbTail: 1.8,
    reverbMix: 0.35,
    stutter: false,
    spaceUnset: false,
  },
  {
    id: "whisper-female",
    voice: "af_nicole",
    speed: 0.9,
    pitch: 1,
    highpassHz: 180,
    lowpassHz: 0,
    presenceDb: 4,
    presenceHz: 6000,
    gain: 1,
    bitCrush: 0,
    bitMix: 0,
    frameHold: 0,
    compressionRatio: 4,
    makeupDb: 3,
    delayBeats: 1,
    delayFeedback: 0.45,
    delayEchoes: 4,
    delayPingPong: false,
    reverbTail: 2.4,
    reverbMix: 0.45,
    stutter: false,
    spaceUnset: false,
  },
  {
    id: "high-female",
    voice: "af_bella",
    speed: 1.1,
    pitch: 1.19,
    highpassHz: 200,
    lowpassHz: 0,
    presenceDb: 3,
    presenceHz: 8000,
    gain: 1,
    bitCrush: 0,
    bitMix: 0,
    frameHold: 0,
    compressionRatio: 5,
    makeupDb: 2,
    delayBeats: 0.5,
    delayFeedback: 0.5,
    delayEchoes: 4,
    delayPingPong: false,
    reverbTail: 1.2,
    reverbMix: 0.25,
    stutter: false,
    spaceUnset: false,
  },
  {
    id: "robot",
    voice: "am_onyx",
    speed: 0.95,
    pitch: 1,
    highpassHz: 0,
    lowpassHz: 0,
    presenceDb: 0,
    presenceHz: 0,
    gain: 2,
    bitCrush: 9,
    bitMix: 0.3,
    frameHold: 3,
    compressionRatio: 1,
    makeupDb: 0,
    delayBeats: 0.75,
    delayFeedback: 0.35,
    delayEchoes: 2,
    delayPingPong: false,
    reverbTail: 0.8,
    reverbMix: 0.2,
    stutter: false,
    spaceUnset: false,
  },
  {
    id: "stutter",
    voice: "am_puck",
    speed: 1.05,
    pitch: 0.9,
    highpassHz: 0,
    lowpassHz: 0,
    presenceDb: 0,
    presenceHz: 0,
    gain: 1,
    bitCrush: 0,
    bitMix: 0,
    frameHold: 0,
    compressionRatio: 4,
    makeupDb: 2,
    delayBeats: 0,
    delayFeedback: 0,
    delayEchoes: 0,
    delayPingPong: false,
    reverbTail: 0,
    reverbMix: 0,
    stutter: true,
    spaceUnset: true,
  },
  {
    id: "walkie-talkie",
    voice: "bm_george",
    speed: 1,
    pitch: 1,
    highpassHz: 500,
    lowpassHz: 2800,
    presenceDb: 0,
    presenceHz: 0,
    gain: Math.pow(10, 6 / 20),
    bitCrush: 7,
    bitMix: 0.4,
    frameHold: 0,
    compressionRatio: 8,
    makeupDb: 3,
    delayBeats: 0.5,
    delayFeedback: 0.35,
    delayEchoes: 3,
    delayPingPong: true,
    reverbTail: 0,
    reverbMix: 0,
    stutter: false,
    spaceUnset: false,
  },
];

export const LINE_FORMS: { id: LineFormId; template: string }[] = [
  { id: "on-the-beat", template: "{name} on the beat" },
  { id: "prod-by", template: "Prod by {name}" },
  { id: "made-this", template: "{name} made this beat" },
  { id: "on-the-track", template: "{name} on the track" },
];

export const NAME_MAX = 40;
export const LINE_MAX = 50;

export function styleById(id: string): StyleSpec {
  return STYLES.find((style) => style.id === id) ?? STYLES[0];
}

export function spokenLine(name: string, form: LineFormId, custom: string): string {
  const cleanName = name.replace(/\s+/g, " ").trim().slice(0, NAME_MAX);
  if (form === "custom") return custom.replace(/\s+/g, " ").trim();
  const template = LINE_FORMS.find((item) => item.id === form)?.template ?? LINE_FORMS[0].template;
  return template.replace("{name}", cleanName);
}
