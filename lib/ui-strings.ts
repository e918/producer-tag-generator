// The words the site's own code writes, in every language the site serves.
// Page copy lives in content/*.json. Tool labels, states, errors and aria-labels
// come from here. A client component never writes a sentence inline and never
// imports lib/site-config.

const primary = {
  skip: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  nameLabel: "Artist name",
  nameHint: "The name spoken in the tag. Up to 40 characters.",
  lineFormLabel: "Line",
  lineFormOnBeat: "[Name] on the beat",
  lineFormProdBy: "Prod by [Name]",
  lineFormMade: "[Name] made this beat",
  lineFormTrack: "[Name] on the track",
  lineFormCustom: "Custom line",
  customLabel: "Custom line",
  customHint: "Write the whole line yourself. Up to 50 characters.",
  styleLabel: "Style",
  styleDeepMale: "Deep Male",
  styleWhisperFemale: "Whisper Female",
  styleHighFemale: "High Female",
  styleRobot: "Robot",
  styleStutter: "Stutter",
  styleWalkie: "Walkie-Talkie",
  accentLabel: "Accent",
  accentNone: "None",
  accentKick: "Kick",
  accentSiren: "Siren",
  moreOptions: "More options",
  lessOptions: "Fewer options",
  generate: "Generate tag",
  generateNeedName: "Type an artist name",
  generateNeedLine: "Write a custom line",
  workingLoad: "Loading the voice model",
  workingSpeak: "Speaking the line",
  workingShape: "Shaping the style",
  workingAccent: "Adding the accent",
  workingEncode: "Encoding the file",
  modelSize: "About 88 MB the first time, then kept on this device.",
  resultLabel: "Your tag",
  play: "Play",
  pause: "Pause",
  seek: "Seek",
  downloadWav: "Download WAV",
  downloadMp3: "Download MP3",
  again: "Make another",
  duration: "Length",
  seconds: "seconds",
  sampleTitle: "Sample: Leo, Deep Male, on the beat",
  sampleNote: "A synthetic example. Press it to hear Leo, then edit the name and generate your own.",
  sampleHear: "Hear the Leo sample",
  sampleUse: "Use this sample",
  sampleUndo: "Undo sample",
  samplePlaying: "Sample playing",
  compareTitle: "Hear each style, dry then wet",
  compareLead: "One fictional line, Leo on the beat, spoken once. Each pair plays that take dry, then the same take through one style.",
  compareDry: "Dry",
  compareWet: "With style",
  compareBusy: "Speaking Leo once",
  compareReady: "Ready to play",
  errorEmpty: "Type a name or a line first.",
  errorLong: "Keep the line to 50 characters.",
  errorLoad: "The voice model did not load. Check your connection and try again.",
  errorSpeak: "The line could not be spoken. Try a shorter line.",
  errorEncode: "The file could not be encoded. Try again.",
  retry: "Try again",
  contactEmail: "Email",
  contactMessage: "Message",
  contactSend: "Send message",
  contactSending: "Sending",
  contactSent: "Message stored. The owner reads it and replies by email.",
  contactFailed: "The message was not stored. Try again in a moment.",
  contactNeedEmail: "Add an email so the owner can reply.",
  contactNeedMessage: "Write a message first.",
  freeLine: "Free in your browser. No sign-in. WAV and MP3.",
  stylesHint: "Six styles. Pick one, then generate.",
  backToTool: "Generate a tag",
  whatIs: "What a tag is",
  contact: "Contact",
  navGuides: "Guides",
  footerCredit: "Built with ShipSite",
  faqTitle: "Questions",
  contactName: "Name",
  contactStored: "Message stored. A reply comes to the email you gave.",
  contactTitle: "Write to the owner",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

const translations: Record<string, Partial<UiStrings>> = {};

export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}
