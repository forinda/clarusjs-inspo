// Voice input: dictation via SpeechRecognition, voice notes via MediaRecorder with a live level
// from an AnalyserNode. Each reports "unsupported" / "denied" so the UI can fall back cleanly.
import { browser } from "clarusjs/runtime";
export type VoiceError = "unsupported" | "denied" | "no-mic" | "error";

type Rec = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult:
    | ((e: {
        resultIndex: number;
        results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }>;
      }) => void)
    | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
const SR = (): (new () => Rec) | undefined =>
  !browser
    ? undefined
    : ((window as unknown as Record<string, new () => Rec>).SpeechRecognition ??
      (window as unknown as Record<string, new () => Rec>)
        .webkitSpeechRecognition);

export const canDictate = () => !!SR();
export const canRecord = () =>
  typeof navigator !== "undefined" &&
  !!navigator.mediaDevices?.getUserMedia &&
  typeof MediaRecorder !== "undefined";

/** Live dictation. `onText(final, interim)` fires as words arrive; `onEnd(err?)` once. Returns stop(). */
export function dictate(
  onText: (final: string, interim: string) => void,
  onEnd: (err?: VoiceError) => void,
  lang = "en-US",
) {
  const C = SR();
  if (!C) {
    onEnd("unsupported");
    return () => {};
  }
  const rec = new C();
  rec.lang = lang;
  rec.continuous = true;
  rec.interimResults = true;
  let final = "";
  let err: VoiceError | undefined;
  rec.onresult = (e) => {
    let interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) final += r[0].transcript;
      else interim += r[0].transcript;
    }
    onText(final, interim);
  };
  rec.onerror = (e) =>
    (err =
      e.error === "not-allowed" || e.error === "service-not-allowed"
        ? "denied"
        : e.error === "audio-capture"
          ? "no-mic"
          : e.error === "aborted" || e.error === "no-speech"
            ? undefined
            : "error");
  rec.onend = () => onEnd(err);
  try {
    rec.start();
  } catch {
    onEnd("error");
  }
  return () => rec.stop();
}

const mediaError = (e: unknown): VoiceError => {
  const n = (e as DOMException)?.name;
  return n === "NotAllowedError" || n === "SecurityError"
    ? "denied"
    : n === "NotFoundError" || n === "OverconstrainedError"
      ? "no-mic"
      : "error";
};

/** Start a voice note. `onLevel(0..1)` per animation frame. Resolves to controls, or rejects with a VoiceError. */
export async function record(onLevel: (level: number) => void) {
  if (!canRecord()) throw "unsupported" satisfies VoiceError;
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    throw mediaError(e);
  }
  const ctx = new AudioContext();
  const an = ctx.createAnalyser();
  an.fftSize = 512;
  ctx.createMediaStreamSource(stream).connect(an);
  const buf = new Uint8Array(an.fftSize);
  let raf = 0;
  const loop = () => {
    an.getByteTimeDomainData(buf);
    let sum = 0;
    for (const v of buf) sum += ((v - 128) / 128) ** 2;
    onLevel(Math.min(1, Math.sqrt(Math.sqrt(sum / buf.length)) * 1.4)); // sqrt of RMS: quiet speech still moves the bars
    raf = requestAnimationFrame(loop);
  };
  loop();
  const rec = new MediaRecorder(stream);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.start();
  const started = Date.now();
  const end = () => {
    cancelAnimationFrame(raf);
    stream.getTracks().forEach((t) => t.stop());
    void ctx.close();
  };
  return {
    /** Stop and get the clip. */
    stop: () =>
      new Promise<{ blob: Blob; ms: number }>((ok) => {
        rec.onstop = () =>
          ok({
            blob: new Blob(chunks, { type: rec.mimeType || "audio/webm" }),
            ms: Date.now() - started,
          });
        rec.stop();
        end();
      }),
    cancel: () => {
      rec.onstop = null;
      if (rec.state !== "inactive") rec.stop();
      end();
    },
  };
}

export const voiceMessage: Record<VoiceError, string> = {
  unsupported:
    "Voice input isn't available in this browser. Type instead, or try a Chromium-based browser.",
  denied:
    "Microphone access is blocked. Allow it in the site settings to use voice.",
  "no-mic": "No microphone found. Plug one in and try again.",
  error: "Voice input stopped unexpectedly. Try again.",
};
