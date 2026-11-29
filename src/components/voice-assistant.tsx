import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Mic, Pencil, RotateCcw, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AppCopy, Language } from "@/lib/app-copy";
import { SPEECH_LOCALES } from "@/lib/app-copy";
import { formatCurrency, getDateKey, type WageEntryDraft } from "@/lib/wage-records";

type VoiceStep = "hours" | "earned" | "received" | "confirm";
type VoiceStatus = "idle" | "listening" | "processing" | "speaking" | "error";

interface VoiceAssistantProps {
  language: Language;
  copy: AppCopy;
  onSave: (draft: WageEntryDraft) => void;
  onEdit: (draft: WageEntryDraft) => void;
  onCancel: () => void;
}

interface SpeechAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<ArrayLike<SpeechAlternativeLike>>;
}

interface SpeechRecognitionErrorLike extends Event {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorLike) => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

const STEP_ORDER: VoiceStep[] = ["hours", "earned", "received", "confirm"];

export function VoiceAssistant({ language, copy, onSave, onEdit, onCancel }: VoiceAssistantProps) {
  const [step, setStep] = useState<VoiceStep>("hours");
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [supported, setSupported] = useState(false);
  const [error, setError] = useState("");
  const [transcript, setTranscript] = useState("");
  const [draft, setDraft] = useState<WageEntryDraft>({
    date: getDateKey(new Date()),
    hours: "",
    earned: "",
    received: "",
  });
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const prompt =
    step === "hours"
      ? copy.hoursPrompt
      : step === "earned"
        ? copy.earnedPrompt
        : step === "received"
          ? copy.receivedPrompt
          : `${copy.reviewPrompt} ${copy.hoursWorked}: ${draft.hours}. ${copy.wagesEarned}: ${draft.earned}. ${copy.paymentReceived}: ${draft.received}.`;

  const speak = useCallback(
    (message: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = SPEECH_LOCALES[language];
      utterance.onstart = () => setStatus("speaking");
      utterance.onend = () => setStatus("idle");
      utterance.onerror = () => setStatus("idle");
      window.speechSynthesis.speak(utterance);
    },
    [language],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupported(Boolean(window.SpeechRecognition ?? window.webkitSpeechRecognition));
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    speak(prompt);
    return () => {
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, [prompt, speak]);

  const acceptNumber = useCallback(
    (spokenText: string) => {
      setStatus("processing");
      setTranscript(spokenText);
      const amount = parseSpokenNumber(spokenText);
      if (amount === null) {
        setError(copy.repeat);
        setStatus("error");
        return;
      }

      if (step === "hours" && (amount < 1 || amount > 24)) {
        setError(copy.validation);
        setStatus("error");
        return;
      }

      if (step === "received" && amount > Number(draft.earned)) {
        setError(copy.validation);
        setStatus("error");
        return;
      }

      setError("");
      if (step === "hours") setDraft((current) => ({ ...current, hours: String(amount) }));
      if (step === "earned") setDraft((current) => ({ ...current, earned: String(amount) }));
      if (step === "received") setDraft((current) => ({ ...current, received: String(amount) }));
      const currentIndex = STEP_ORDER.indexOf(step);
      const nextStep = STEP_ORDER[currentIndex + 1];
      if (nextStep) setStep(nextStep);
    },
    [copy, draft.earned, step],
  );

  const listen = useCallback(() => {
    if (status === "listening") {
      recognitionRef.current?.stop();
      setStatus("idle");
      return;
    }

    const Constructor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Constructor) {
      setError(copy.unsupported);
      setStatus("error");
      return;
    }

    const recognition = new Constructor();
    recognition.lang = SPEECH_LOCALES[language];
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const result = event.results[0]?.[0]?.transcript;
      if (!result) {
        setError(copy.repeat);
        setStatus("error");
        return;
      }
      acceptNumber(result);
    };
    recognition.onerror = (event) => {
      setError(
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? copy.micDenied
          : event.error === "audio-capture"
            ? copy.micDenied
            : copy.repeat,
      );
      setStatus("error");
    };

    recognitionRef.current = recognition;
    setError("");
    setTranscript("");
    setStatus("listening");
    try {
      recognition.start();
    } catch {
      setError(copy.repeat);
      setStatus("error");
    }
  }, [acceptNumber, copy, language, status]);

  const statusText =
    status === "listening"
      ? copy.statusListening
      : status === "processing"
        ? copy.statusProcessing
        : status === "speaking"
          ? copy.statusSpeaking
          : error;

  return (
    <section className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">{copy.recordWork}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-foreground">{copy.voiceTitle}</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{copy.voiceHint}</p>
        </div>
        <Button variant="ghost" size="icon" aria-label={copy.cancel} title={copy.cancel} onClick={onCancel}>
          <RotateCcw />
        </Button>
      </div>

      <div className="rounded-md border border-border bg-card px-5 py-7 shadow-sm sm:px-8 sm:py-9">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary" aria-hidden="true">
            {status === "speaking" ? <Volume2 className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {step === "confirm" ? copy.reviewPrompt : `${copy.stepLabel ?? ""}`}
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-snug text-foreground">{promptForStep(step, copy)}</h2>

          {step !== "confirm" ? (
            <Button
              type="button"
              size="icon"
              className={`mt-7 h-20 w-20 rounded-full shadow-sm ${status === "listening" ? "animate-pulse" : ""}`}
              aria-label={status === "listening" ? copy.statusListening : copy.speak}
              title={status === "listening" ? copy.statusListening : copy.speak}
              disabled={!supported || status === "processing"}
              onClick={listen}
            >
              <Mic className="h-8 w-8" />
            </Button>
          ) : null}

          {statusText ? (
            <p className="mt-4 min-h-6 text-sm text-muted-foreground" role="status" aria-live="polite">
              {statusText}
            </p>
          ) : null}

          {!supported ? (
            <p className="mt-4 max-w-md rounded-md border border-accent bg-secondary px-4 py-3 text-sm leading-6 text-secondary-foreground" role="status">
              {copy.unsupported}
            </p>
          ) : null}

          {transcript ? (
            <p className="mt-3 text-sm text-muted-foreground">
              {copy.yourTranscript}: <span className="font-medium text-foreground">“{transcript}”</span>
            </p>
          ) : null}

          {error ? (
            <div className="mt-4 flex flex-col items-center gap-2">
              <p className="max-w-md text-sm leading-6 text-destructive" role="alert">{error}</p>
              {supported && step !== "confirm" ? (
                <Button variant="outline" className="h-11" onClick={listen}>
                  <RotateCcw />
                  {copy.speak}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>

        {step === "confirm" ? (
          <div className="mx-auto mt-8 max-w-lg border-t border-border pt-6">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
              <ReviewLine label={copy.date} value={draft.date} />
              <ReviewLine label={copy.hoursWorked} value={`${draft.hours} h`} />
              <ReviewLine label={copy.wagesEarned} value={formatCurrency(Number(draft.earned))} />
              <ReviewLine label={copy.paymentReceived} value={formatCurrency(Number(draft.received))} />
              <ReviewLine
                label={copy.pending}
                value={formatCurrency(Number(draft.earned) - Number(draft.received))}
              />
            </dl>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button className="h-12 flex-1" onClick={() => onSave(draft)}>
                <CheckCircle2 />
                {copy.saveRecord}
              </Button>
              <Button variant="outline" className="h-12 flex-1" onClick={() => onEdit(draft)}>
                <Pencil />
                {copy.editDetails}
              </Button>
            </div>
          </div>
        ) : null}

        <div className="mt-6 border-t border-border pt-5 text-center">
          <Button variant="link" className="h-auto whitespace-normal text-sm" onClick={() => onEdit(draft)}>
            <Pencil />
            {copy.manualEntry}
          </Button>
        </div>
      </div>
    </section>
  );
}

function ReviewLine({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-1 break-words font-semibold text-foreground">{value}</dd>
    </div>
  );
}

function promptForStep(step: VoiceStep, copy: AppCopy): string {
  if (step === "hours") return copy.hoursPrompt;
  if (step === "earned") return copy.earnedPrompt;
  if (step === "received") return copy.receivedPrompt;
  return copy.reviewPrompt;
}

function parseSpokenNumber(transcript: string): number | null {
  const normalized = Array.from(transcript, (character) => {
    const code = character.codePointAt(0);
    if (code === undefined) return character;
    const starts = [0x0966, 0x0be6, 0x0c66, 0x0ce6];
    const start = starts.find((value) => code >= value && code <= value + 9);
    return start === undefined ? character : String(code - start);
  }).join("");
  const numeric = normalized.match(/\d[\d,]*(?:\.\d+)?/);
  if (numeric?.[0]) {
    const value = Number(numeric[0].replaceAll(",", ""));
    return Number.isFinite(value) ? value : null;
  }

  const tokens = normalized.toLowerCase().match(/\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/g);
  if (!tokens?.length) return null;

  const words: Record<string, number> = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
  };
  let total = 0;
  let current = 0;
  for (const token of tokens) {
    if (token === "hundred") current = Math.max(1, current) * 100;
    else if (token === "thousand") {
      total += Math.max(1, current) * 1000;
      current = 0;
    } else current += words[token] ?? 0;
  }
  return total + current;
}