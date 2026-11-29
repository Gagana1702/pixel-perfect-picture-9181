import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AppCopy } from "@/lib/app-copy";
import type { WageEntryDraft } from "@/lib/wage-records";

interface WorkEntryFormProps {
  initialValues: WageEntryDraft;
  copy: AppCopy;
  onSubmit: (draft: WageEntryDraft) => void;
  onCancel: () => void;
}

export function WorkEntryForm({ initialValues, copy, onSubmit, onCancel }: WorkEntryFormProps) {
  const [draft, setDraft] = useState(initialValues);
  const [error, setError] = useState("");

  function updateField(field: keyof WageEntryDraft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hours = Number(draft.hours);
    const earned = Number(draft.earned);
    const received = Number(draft.received);

    if (
      !draft.date ||
      !Number.isFinite(hours) ||
      hours < 1 ||
      hours > 24 ||
      !Number.isFinite(earned) ||
      earned < 0 ||
      !Number.isFinite(received) ||
      received < 0 ||
      received > earned
    ) {
      setError(copy.validation);
      return;
    }

    onSubmit(draft);
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="work-date">{copy.date}</Label>
          <Input
            id="work-date"
            type="date"
            required
            value={draft.date}
            onChange={(event) => updateField("date", event.target.value)}
            className="h-12 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="work-hours">{copy.hoursWorked}</Label>
          <Input
            id="work-hours"
            type="number"
            min="1"
            max="24"
            step="0.25"
            inputMode="decimal"
            required
            value={draft.hours}
            onChange={(event) => updateField("hours", event.target.value)}
            className="h-12 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="work-earned">{copy.wagesEarned}</Label>
          <Input
            id="work-earned"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            required
            value={draft.earned}
            onChange={(event) => updateField("earned", event.target.value)}
            className="h-12 bg-background"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="work-received">{copy.paymentReceived}</Label>
          <Input
            id="work-received"
            type="number"
            min="0"
            max={draft.earned || undefined}
            step="1"
            inputMode="numeric"
            required
            value={draft.received}
            onChange={(event) => updateField("received", event.target.value)}
            className="h-12 bg-background"
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" className="h-12" onClick={onCancel}>
          {copy.cancel}
        </Button>
        <Button type="submit" className="h-12 px-6">
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}