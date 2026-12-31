"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { UiStrings } from "@/lib/ui-strings";
import { LINE_FORMS, LINE_MAX, NAME_MAX, STYLES, spokenLine, type AccentId, type LineFormId, type StyleId } from "@/lib/tag-styles";
import { LEO_LINE, renderLeoPairs, renderTag, revokePreview, type PairSide, type TagResult } from "@/lib/tag-engine";

type Stage = "idle" | "load" | "speak" | "shape" | "accent" | "encode" | "done" | "error";

const STYLE_KEYS: { id: StyleId; key: keyof UiStrings }[] = [
  { id: "deep-male", key: "styleDeepMale" },
  { id: "whisper-female", key: "styleWhisperFemale" },
  { id: "high-female", key: "styleHighFemale" },
  { id: "robot", key: "styleRobot" },
  { id: "stutter", key: "styleStutter" },
  { id: "walkie-talkie", key: "styleWalkie" },
];

const FORM_KEYS: { id: LineFormId; key: keyof UiStrings }[] = [
  { id: "on-the-beat", key: "lineFormOnBeat" },
  { id: "prod-by", key: "lineFormProdBy" },
  { id: "made-this", key: "lineFormMade" },
  { id: "on-the-track", key: "lineFormTrack" },
  { id: "custom", key: "lineFormCustom" },
];

const SAMPLE = { name: "Leo", lineForm: "on-the-beat" as LineFormId, styleId: "deep-male" as StyleId };

export function ProducerTagTool({ strings, showSample = true }: { strings: UiStrings; showSample?: boolean }) {
  const baseId = useId();
  const [name, setName] = useState("");
  const [lineForm, setLineForm] = useState<LineFormId>("on-the-beat");
  const [customLine, setCustomLine] = useState("");
  const [styleId, setStyleId] = useState<StyleId>("deep-male");
  const [accent, setAccent] = useState<AccentId>("none");
  const [more, setMore] = useState(false);
  const [stage, setStage] = useState<Stage>("idle");
  const [fraction, setFraction] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TagResult | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [sampleOn, setSampleOn] = useState(false);
  const [beforeSample, setBeforeSample] = useState<{ name: string; lineForm: LineFormId; styleId: StyleId } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const customRef = useRef<HTMLInputElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const hasInput = lineForm === "custom" ? customLine.trim().length > 0 : name.trim().length > 0;
  // A line over 50 characters is still pressable: generate() reports the limit.
  // Only an empty name or custom line keeps the button quiet.
  const ready = hasInput;
  const buttonLabel = !hasInput
    ? lineForm === "custom"
      ? strings.generateNeedLine
      : strings.generateNeedName
    : strings.generate;

  const stageLabel = useMemo(() => {
    if (stage === "load") return strings.workingLoad;
    if (stage === "speak") return strings.workingSpeak;
    if (stage === "shape") return strings.workingShape;
    if (stage === "accent") return strings.workingAccent;
    if (stage === "encode") return strings.workingEncode;
    return strings.workingSpeak;
  }, [stage, strings]);

  useEffect(() => () => revokePreview(result?.previewUrl ?? null), [result]);

  function pointAtMissing() {
    const field = lineForm === "custom" ? customRef.current : nameRef.current;
    field?.focus();
    field?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  async function generate() {
    if (!ready) {
      pointAtMissing();
      return;
    }
    const spokenNow = spokenLine(name, lineForm, customLine);
    if (spokenNow.length > LINE_MAX) {
      setError(strings.errorLong);
      setStage("error");
      return;
    }
    setError("");
    setStage("load");
    setFraction(0.02);
    setPlaying(false);
    try {
      const next = await renderTag(
        { name, lineForm, customLine, styleId, accent },
        (nextStage, nextFraction) => {
          setStage(nextStage);
          setFraction(nextFraction);
        },
      );
      setResult((previous) => {
        revokePreview(previous?.previewUrl ?? null);
        return next;
      });
      setTime(0);
      setStage("done");
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    } catch (caught) {
      const code = caught instanceof Error ? caught.message : "speak";
      const detail = caught instanceof Error ? `${caught.name}: ${caught.message}` : String(caught);
      console.error("tag-generate", detail);
      const loadFailed = /load|fetch|network|onnx|wasm|backend|ort/i.test(detail);
      setError(code === "empty" ? strings.errorEmpty : code === "long" ? strings.errorLong : loadFailed ? strings.errorLoad : strings.errorSpeak);
      setStage("error");
    }
  }

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
      setPlaying(true);
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  function download(kind: "wav" | "mp3") {
    if (!result) return;
    const blob = kind === "wav" ? result.wav : result.mp3;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `producer-tag-${result.line.slice(0, 24).replace(/\\s+/g, "-").toLowerCase() || "tag"}.${kind}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function useSample() {
    setBeforeSample({ name, lineForm, styleId });
    setName(SAMPLE.name);
    setLineForm(SAMPLE.lineForm);
    setStyleId(SAMPLE.styleId);
    setSampleOn(true);
  }

  function undoSample() {
    if (!beforeSample) return;
    setName(beforeSample.name);
    setLineForm(beforeSample.lineForm);
    setStyleId(beforeSample.styleId);
    setBeforeSample(null);
    setSampleOn(false);
  }

  const working = stage === "load" || stage === "speak" || stage === "shape" || stage === "accent" || stage === "encode";
  const state = working ? "working" : stage === "done" ? "success" : stage === "error" ? "error" : "idle";

  return (
    <>
    <section className="tag-tool ss-tool" id="producer-tag-tool" aria-label={strings.generate} data-tool="producer-tag" data-capability="producer-tag" data-operation="generate" data-state={state} data-shipsite-manual-tasks="true">
      <form
        className="tag-board"
        onSubmit={(event) => {
          event.preventDefault();
          void generate();
        }}
      >
        <div className="tag-row">
        <div className="tag-field tag-name">
          <label htmlFor={`${baseId}-name`}>{strings.nameLabel}</label>
          <input
            id={`${baseId}-name`}
            ref={nameRef}
            data-tool-input="name"
            maxLength={NAME_MAX}
            value={name}
            autoComplete="off"
            spellCheck={false}
            placeholder="Leo"
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div className="tag-field tag-line">
          <label htmlFor={`${baseId}-line`}>{strings.lineFormLabel}</label>
          <select
            id={`${baseId}-line`}
            data-tool-input="line"
            value={lineForm}
            onChange={(event) => setLineForm(event.target.value as LineFormId)}
          >
            {FORM_KEYS.map((form) => (
              <option key={form.id} value={form.id}>
                {strings[form.key]}
              </option>
            ))}
          </select>
        </div>

        {lineForm === "custom" ? (
          <div className="tag-field">
            <label htmlFor={`${baseId}-custom`}>{strings.customLabel}</label>
            <input
              id={`${baseId}-custom`}
              ref={customRef}
              data-tool-input="custom"
              maxLength={LINE_MAX}
              value={customLine}
              onChange={(event) => setCustomLine(event.target.value)}
            />
            <p className="tag-hint">{strings.customHint}</p>
          </div>
        ) : null}

        <fieldset className="tag-choice tag-style">
          <legend>{strings.styleLabel}</legend>
          <div className="tag-styles" role="radiogroup" aria-label={strings.styleLabel}>
            <input type="hidden" data-tool-input="style" value={styleId} readOnly />
            {STYLE_KEYS.map((style) => (
              <label key={style.id} className={styleId === style.id ? "is-on" : undefined}>
                <input
                  type="radio"
                  name={`${baseId}-style`}
                  value={style.id}
                  checked={styleId === style.id}
                  onChange={() => setStyleId(style.id)}
                />
                {strings[style.key]}
              </label>
            ))}
          </div>
          <p className="tag-hint">{strings.stylesHint}</p>
        </fieldset>
        </div>

        <div className="tag-more">
          <button type="button" className="tag-quiet" aria-expanded={more} onClick={() => setMore((open) => !open)}>
            {more ? strings.lessOptions : strings.moreOptions}
          </button>
          {more ? (
          <div className="tag-field">
            <label htmlFor={`${baseId}-accent`}>{strings.accentLabel}</label>
            <select
              id={`${baseId}-accent`}
              data-tool-input="accent"
              value={accent}
              onChange={(event) => setAccent(event.target.value as AccentId)}
            >
              <option value="none">{strings.accentNone}</option>
              <option value="kick">{strings.accentKick}</option>
              <option value="siren">{strings.accentSiren}</option>
            </select>
          </div>
          ) : null}
        </div>

        <button
          type="submit"
          className="tag-go"
          data-tool-start
          data-tool-primary
          data-tool-action="generate"
          aria-disabled={!ready || working}
          aria-busy={working}
        >
          {buttonLabel}
        </button>


        {working ? (
          <div className="tag-wait" role="status" aria-live="polite">
            <p>{stageLabel}</p>
            <div className="tag-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(fraction * 100)} aria-label={stageLabel}>
              <span style={{ transform: `scaleX(${Math.max(0.04, fraction)})` }} />
            </div>
            {stage === "load" ? <p className="tag-hint">{strings.modelSize}</p> : null}
          </div>
        ) : null}

        {stage === "error" ? (
          <div className="tag-error" role="alert" data-tool-output="tag">
            <p>{error || strings.errorSpeak}</p>
            {error !== strings.errorLong && error !== strings.errorEmpty ? (
              <button type="button" className="tag-go" onClick={() => void generate()}>{strings.retry}</button>
            ) : null}
          </div>
        ) : null}
      </form>

      {result ? (
        <div className="tag-result" ref={resultRef} data-tool-output="tag">
          <p className="tag-result-line">{result.line}</p>
          <p className="tag-meta" data-tool-style={result.styleId}>
            {strings[STYLE_KEYS.find((item) => item.id === result.styleId)?.key || "styleDeepMale"]}
            <span>{strings.duration}</span> {result.duration.toFixed(1)} {strings.seconds}
          </p>
          <audio
            ref={audioRef}
            src={result.previewUrl}
            preload="auto"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          />
          <div className="tag-transport">
            <button type="button" className="tag-play" data-tool-action="play" aria-label={playing ? strings.pause : strings.play} aria-pressed={playing} onClick={togglePlay}>
              {playing ? strings.pause : strings.play}
            </button>
            <label className="tag-seek">
              <span className="ss-sr">{strings.seek}</span>
              <input
                type="range"
                min={0}
                max={Math.max(0.1, result.duration)}
                step={0.01}
                value={Math.min(time, result.duration)}
                aria-label={strings.seek}
                data-tool-action="seek"
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setTime(next);
                  if (audioRef.current) audioRef.current.currentTime = next;
                }}
              />
              <output>{time.toFixed(1)}</output>
            </label>
          </div>
          <div className="tag-downloads">
            <button type="button" className="tag-file" data-tool-action="download-wav" onClick={() => download("wav")}>{strings.downloadWav}</button>
            <button type="button" className="tag-file" data-tool-action="download-mp3" onClick={() => download("mp3")}>{strings.downloadMp3}</button>
          </div>
        </div>
      ) : null}

    </section>
    <StyleComparisons strings={strings} />
  </>
  );
}

type Pair = { styleId: StyleId; dry: PairSide; wet: PairSide };

function StyleComparisons({ strings }: { strings: UiStrings }) {
  const [error, setError] = useState("");
  const [pairs, setPairs] = useState<Pair[] | null>(null);
  const [loading, setLoading] = useState("");
  const [playing, setPlaying] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadingRef = useRef(false);

  useEffect(() => () => {
    audioRef.current?.pause();
    pairs?.forEach((pair) => {
      revokePreview(pair.dry.previewUrl);
      revokePreview(pair.wet.previewUrl);
    });
  }, [pairs]);

  async function ensurePairs() {
    if (pairs) return pairs;
    if (loadingRef.current) return null;
    loadingRef.current = true;
    setError("");
    try {
      const next = await renderLeoPairs();
      const usable = next?.length && next.every((pair) => pair.dry.previewUrl && pair.wet.previewUrl);
      if (!usable) {
        setError(strings.errorSpeak);
        return null;
      }
      setPairs(next);
      return next;
    } catch (caught) {
      const detail = caught instanceof Error ? `${caught.name}: ${caught.message}` : String(caught);
      const loadFailed = /load|fetch|network|onnx|wasm|backend|ort/i.test(detail);
      setError(loadFailed ? strings.errorLoad : strings.errorSpeak);
      return null;
    } finally {
      loadingRef.current = false;
    }
  }

  async function toggle(id: string) {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing === id) {
      audio.pause();
      setPlaying("");
      return;
    }
    setLoading(id);
    const ready = await ensurePairs();
    const styleId = id.replace(/-(dry|wet)$/, "") as StyleId;
    const pair = ready?.find((item) => item.styleId === styleId);
    const url = id.endsWith("-wet") ? pair?.wet.previewUrl : pair?.dry.previewUrl;
    setLoading("");
    if (!url) {
      setError((current) => current || strings.errorSpeak);
      return;
    }
    audio.onpause = null;
    audio.src = url;
    audio.onpause = () => setPlaying("");
    void audio.play().then(() => setPlaying(id)).catch(() => setPlaying(""));
  }

  return (
    <section className="tag-pairs" data-style-pairs="six" aria-label={strings.compareTitle}>
      <h2>{strings.compareTitle}</h2>
      <p>{strings.compareLead}</p>
      <audio
        ref={audioRef}
        preload="none"
        onEnded={() => setPlaying("")}
      />
      <ul className="tag-pair-list">
        {STYLES.map((style) => {
          const label = strings[STYLE_KEYS.find((item) => item.id === style.id)?.key || "styleDeepMale"];
          const dryId = `${style.id}-dry`;
          const wetId = `${style.id}-wet`;
          return (
            <li key={style.id} data-style-pair={style.id}>
              <p>{label}</p>
              <p className="tag-pair-line">{LEO_LINE}</p>
              <div className="tag-pair-plays">
                <button type="button" aria-pressed={playing === dryId} onClick={() => void toggle(dryId)} disabled={loading === dryId}>
                  {playing === dryId ? strings.pause : loading === dryId ? strings.compareBusy : strings.play} {strings.compareDry}
                </button>
                <button type="button" aria-pressed={playing === wetId} onClick={() => void toggle(wetId)} disabled={loading === wetId}>
                  {playing === wetId ? strings.pause : loading === wetId ? strings.compareBusy : strings.play} {strings.compareWet}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      {error ? <p role="alert">{error}</p> : null}
    </section>
  );
}
