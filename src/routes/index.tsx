import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CircleAlert,
  Clock3,
  History,
  IndianRupee,
  Mic,
  Pencil,
  Plus,
  Sprout,
  Trash2,
  Wallet,
  WifiOff,
} from "lucide-react";

import { VoiceAssistant } from "@/components/voice-assistant";
import { WorkEntryForm } from "@/components/work-entry-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { APP_COPY, isLanguage, LANGUAGE_OPTIONS, type AppCopy, type Language } from "@/lib/app-copy";
import {
  formatCurrency,
  getDateKey,
  getMonthChartData,
  getMonthKey,
  isWageRecord,
  makeDemoRecords,
  summarizeRecords,
  type WageEntryDraft,
  type WageRecord,
} from "@/lib/wage-records";

const RECORDS_KEY = "mazdoori-saathi-records-v1";
const SETTINGS_KEY = "mazdoori-saathi-settings-v1";

type AppPage = "welcome" | "dashboard" | "history" | "manual" | "voice";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mazdoori Saathi | Work & Wage Assistant" },
      {
        name: "description",
        content: "Record work hours, wages, payments, and pending amounts by voice or by hand.",
      },
      { property: "og:title", content: "Mazdoori Saathi | Work & Wage Assistant" },
      {
        property: "og:description",
        content: "A private, offline-friendly work and wage notebook for daily-wage workers in India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [records, setRecords] = useState<WageRecord[]>([]);
  const [ready, setReady] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [page, setPage] = useState<AppPage>("welcome");
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [online, setOnline] = useState(true);
  const [storageWarning, setStorageWarning] = useState(false);
  const [notice, setNotice] = useState("");
  const [editingRecord, setEditingRecord] = useState<WageRecord | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [confirmClearDemo, setConfirmClearDemo] = useState(false);
  const [manualDraft, setManualDraft] = useState<WageEntryDraft | null>(null);

  const copy = APP_COPY[language];

  useEffect(() => {
    try {
      const rawRecords = window.localStorage.getItem(RECORDS_KEY);
      if (rawRecords === null) {
        setRecords(makeDemoRecords(new Date()));
      } else {
        const parsed: unknown = JSON.parse(rawRecords);
        setRecords(Array.isArray(parsed) ? parsed.filter(isWageRecord) : []);
      }

      const rawSettings = window.localStorage.getItem(SETTINGS_KEY);
      if (rawSettings) {
        const settings: unknown = JSON.parse(rawSettings);
        if (typeof settings === "object" && settings !== null) {
          const values = settings as Record<string, unknown>;
          if (isLanguage(values["language"])) setLanguage(values["language"]);
          if (values["visited"] === true) {
            setHasSeenWelcome(true);
            setPage("dashboard");
          }
        }
      }
    } catch {
      setStorageWarning(true);
      setRecords(makeDemoRecords(new Date()));
    }
    setSelectedMonth(getMonthKey(new Date()));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  }, [records, ready]);

  useEffect(() => {
    const updateOnline = () => setOnline(navigator.onLine);
    updateOnline();
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  function persistSettings(nextLanguage: Language, visited: boolean) {
    try {
      window.localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ language: nextLanguage, visited }),
      );
    } catch {
      setStorageWarning(true);
    }
  }

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    persistSettings(nextLanguage, hasSeenWelcome);
  }

  function finishWelcome(nextPage: "voice" | "manual") {
    setHasSeenWelcome(true);
    persistSettings(language, true);
    setPage(nextPage);
  }

  function openManual(record?: WageRecord) {
    setEditingRecord(record ?? null);
    setManualDraft(
      record
        ? {
            date: record.date,
            hours: String(record.hours),
            earned: String(record.earned),
            received: String(record.received),
          }
        : { date: getDateKey(new Date()), hours: "", earned: "", received: "" },
    );
    if (!hasSeenWelcome) {
      setHasSeenWelcome(true);
      persistSettings(language, true);
    }
    setPage("manual");
  }

  function handleSave(draft: WageEntryDraft) {
    const record: WageRecord = {
      id: editingRecord?.id ?? crypto.randomUUID(),
      date: draft.date,
      hours: Number(draft.hours),
      earned: Number(draft.earned),
      received: Number(draft.received),
      isDemo: false,
    };

    setRecords((current) =>
      editingRecord
        ? current.map((item) => (item.id === editingRecord.id ? record : item))
        : [record, ...current],
    );
    setEditingRecord(null);
    setManualDraft(null);
    setNotice(copy.saved);
    setPage("dashboard");
  }

  function handleVoiceEdit(draft: WageEntryDraft) {
    setEditingRecord(null);
    setManualDraft(draft);
    setPage("manual");
  }

  function handleDelete(id: string) {
    setRecords((current) => current.filter((record) => record.id !== id));
    setDeleteId(null);
  }

  function clearDemoRecords() {
    setRecords((current) => current.filter((record) => !record.isDemo));
    setConfirmClearDemo(false);
  }

  if (!ready) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5">
        <p className="text-sm text-muted-foreground">{APP_COPY.en.tagline}</p>
      </main>
    );
  }

  if (page === "welcome") {
    return (
      <WelcomeScreen
        language={language}
        copy={copy}
        onLanguageChange={changeLanguage}
        onStart={() => finishWelcome("voice")}
        onManual={() => finishWelcome("manual")}
        storageWarning={storageWarning}
      />
    );
  }

  const totals = summarizeRecords(records);
  const monthRecords = records.filter((record) => record.date.startsWith(selectedMonth));
  const monthTotals = summarizeRecords(monthRecords);
  const chartData = getMonthChartData(records, selectedMonth);
  const demoCount = records.filter((record) => record.isDemo).length;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader
        page={page}
        copy={copy}
        language={language}
        onLanguageChange={changeLanguage}
        onDashboard={() => setPage("dashboard")}
        onHistory={() => setPage("history")}
        onNew={() => openManual()}
      />

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-7 sm:px-6 lg:px-8 lg:pb-12 lg:pt-9">
        {storageWarning ? (
          <div className="mb-5 flex items-start gap-3 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{copy.storageUnavailable}</p>
          </div>
        ) : null}
        {!online ? (
          <div className="mb-5 flex items-center gap-2 rounded-md border border-border bg-secondary px-4 py-3 text-sm text-secondary-foreground" role="status">
            <WifiOff className="h-4 w-4 shrink-0" />
            {copy.offline}
          </div>
        ) : null}
        {notice ? (
          <div className="mb-5 flex items-center gap-2 rounded-md border border-primary/20 bg-secondary px-4 py-3 text-sm text-secondary-foreground" role="status">
            <Check className="h-4 w-4 shrink-0" />
            {notice}
            <Button className="ml-auto h-8 px-2" variant="ghost" onClick={() => setNotice("")}>
              {copy.cancel}
            </Button>
          </div>
        ) : null}

        {page === "voice" ? (
          <VoiceAssistant
            language={language}
            copy={copy}
            onSave={handleSave}
            onEdit={handleVoiceEdit}
            onCancel={() => setPage("dashboard")}
          />
        ) : null}

        {page === "manual" && manualDraft ? (
          <section className="mx-auto max-w-3xl">
            <div className="mb-6">
              <p className="text-sm font-semibold text-primary">{copy.recordWork}</p>
              <h1 className="mt-2 font-display text-3xl leading-tight text-foreground">
                {editingRecord ? copy.history : copy.newRecord}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">{copy.workHint}</p>
            </div>
            <WorkEntryForm
              key={editingRecord?.id ?? "new-record"}
              initialValues={manualDraft}
              copy={copy}
              onSubmit={handleSave}
              onCancel={() => {
                setEditingRecord(null);
                setManualDraft(null);
                setPage("dashboard");
              }}
            />
          </section>
        ) : null}

        {page === "dashboard" ? (
          <Dashboard
            copy={copy}
            records={records}
            totals={totals}
            monthTotals={monthTotals}
            chartData={chartData}
            selectedMonth={selectedMonth}
            demoCount={demoCount}
            confirmClearDemo={confirmClearDemo}
            onMonthChange={setSelectedMonth}
            onNew={() => openManual()}
            onVoice={() => {
              if (!hasSeenWelcome) finishWelcome("voice");
              else setPage("voice");
            }}
            onHistory={() => setPage("history")}
            onClearDemo={() => setConfirmClearDemo(true)}
            onConfirmClear={clearDemoRecords}
            onCancelClear={() => setConfirmClearDemo(false)}
            onEdit={(record) => openManual(record)}
          />
        ) : null}

        {page === "history" ? (
          <HistoryPage
            copy={copy}
            language={language}
            records={records}
            monthTotals={monthTotals}
            selectedMonth={selectedMonth}
            deleteId={deleteId}
            onMonthChange={setSelectedMonth}
            onNew={() => openManual()}
            onEdit={(record) => openManual(record)}
            onRequestDelete={setDeleteId}
            onDelete={handleDelete}
            onCancelDelete={() => setDeleteId(null)}
          />
        ) : null}
      </main>

      <MobileNav page={page} copy={copy} onDashboard={() => setPage("dashboard")} onHistory={() => setPage("history")} onNew={() => openManual()} />
    </div>
  );
}

function WelcomeScreen({
  language,
  copy,
  onLanguageChange,
  onStart,
  onManual,
  storageWarning,
}: {
  language: Language;
  copy: AppCopy;
  onLanguageChange: (language: Language) => void;
  onStart: () => void;
  onManual: () => void;
  storageWarning: boolean;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Brand copy={copy} />
        <LanguagePicker language={language} copy={copy} onChange={onLanguageChange} />
      </div>
      <main className="mx-auto grid max-w-6xl gap-10 px-5 pb-12 pt-5 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:pb-20 md:pt-12">
        <section>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-primary">
            <Sprout className="h-4 w-4" />
            {copy.tagline}
          </div>
          <h1 className="max-w-xl font-display text-4xl leading-tight text-foreground sm:text-5xl">{copy.welcomeTitle}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{copy.welcomeBody}</p>

          <div className="mt-8 max-w-md space-y-3">
            <Button className="h-14 w-full justify-center text-base" onClick={onStart}>
              <Mic className="h-5 w-5" />
              {copy.startSpeaking}
            </Button>
            <Button variant="outline" className="h-12 w-full" onClick={onManual}>
              <Pencil />
              {copy.manualEntry}
            </Button>
          </div>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">{copy.languageNames}</p>
          {storageWarning ? <p className="mt-3 text-sm text-destructive" role="alert">{copy.storageUnavailable}</p> : null}
        </section>

        <section className="relative overflow-hidden rounded-md bg-primary p-6 text-primary-foreground shadow-sm sm:p-8" aria-label={copy.overview}>
          <div className="flex items-center justify-between gap-4 border-b border-primary-foreground/20 pb-5">
            <div>
              <p className="text-sm text-primary-foreground/75">{copy.thisMonth}</p>
              <p className="mt-2 font-display text-3xl">₹3,850</p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10">
              <BriefcaseBusiness className="h-5 w-5" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-5">
            <div>
              <p className="text-xs text-primary-foreground/70">{copy.totalDays}</p>
              <p className="mt-1 text-xl font-semibold">5</p>
            </div>
            <div>
              <p className="text-xs text-primary-foreground/70">{copy.pending}</p>
              <p className="mt-1 text-xl font-semibold">₹1,000</p>
            </div>
          </div>
          <div className="mt-7 flex items-center gap-3 rounded-md bg-primary-foreground/10 px-4 py-3 text-sm">
            <Mic className="h-4 w-4 shrink-0" />
            <span>{copy.hoursPrompt}</span>
          </div>
        </section>
      </main>
    </div>
  );
}

function Brand({ copy }: { copy: AppCopy }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Sprout className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-base font-bold text-foreground">Mazdoori Saathi</p>
        <p className="truncate text-xs text-muted-foreground">{copy.tagline}</p>
      </div>
    </div>
  );
}

function LanguagePicker({
  language,
  copy,
  onChange,
}: {
  language: Language;
  copy: AppCopy;
  onChange: (language: Language) => void;
}) {
  return (
    <Select value={language} onValueChange={(value) => {
      if (isLanguage(value)) onChange(value);
    }}>
      <SelectTrigger aria-label={copy.chooseLanguage} className="h-11 w-[145px] bg-card sm:w-40">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {LANGUAGE_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function AppHeader({
  page,
  copy,
  language,
  onLanguageChange,
  onDashboard,
  onHistory,
  onNew,
}: {
  page: AppPage;
  copy: AppCopy;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onDashboard: () => void;
  onHistory: () => void;
  onNew: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Brand copy={copy} />
        <nav className="hidden items-center gap-1 md:flex" aria-label={copy.dashboard}>
          <Button variant={page === "dashboard" ? "secondary" : "ghost"} onClick={onDashboard}>
            <BarChart3 />
            {copy.dashboard}
          </Button>
          <Button variant={page === "history" ? "secondary" : "ghost"} onClick={onHistory}>
            <History />
            {copy.history}
          </Button>
          <Button variant="default" onClick={onNew}>
            <Plus />
            {copy.newRecord}
          </Button>
        </nav>
        <LanguagePicker language={language} copy={copy} onChange={onLanguageChange} />
      </div>
    </header>
  );
}

function Dashboard({
  copy,
  records,
  totals,
  monthTotals,
  chartData,
  selectedMonth,
  demoCount,
  confirmClearDemo,
  onMonthChange,
  onNew,
  onVoice,
  onHistory,
  onClearDemo,
  onConfirmClear,
  onCancelClear,
  onEdit,
}: {
  copy: AppCopy;
  records: WageRecord[];
  totals: ReturnType<typeof summarizeRecords>;
  monthTotals: ReturnType<typeof summarizeRecords>;
  chartData: ReturnType<typeof getMonthChartData>;
  selectedMonth: string;
  demoCount: number;
  confirmClearDemo: boolean;
  onMonthChange: (month: string) => void;
  onNew: () => void;
  onVoice: () => void;
  onHistory: () => void;
  onClearDemo: () => void;
  onConfirmClear: () => void;
  onCancelClear: () => void;
  onEdit: (record: WageRecord) => void;
}) {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-primary">{copy.overview}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-foreground">{copy.welcomeTitle}</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{copy.workHint}</p>
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button className="h-12" onClick={onVoice}><Mic />{copy.startSpeaking}</Button>
          <Button variant="outline" className="h-12" onClick={onNew}><Plus />{copy.manualEntry}</Button>
        </div>
      </section>

      {demoCount > 0 ? (
        <div className="flex flex-col gap-3 rounded-md border border-border bg-card px-4 py-3 sm:flex-row sm:items-center">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <CircleAlert className="h-4 w-4 text-primary" />
            {copy.sampleData}: {demoCount}
          </p>
          {confirmClearDemo ? (
            <div className="flex flex-col gap-2 sm:ml-auto sm:flex-row sm:items-center">
              <span className="text-sm text-foreground">{copy.clearSamplesPrompt}</span>
              <Button size="sm" variant="destructive" onClick={onConfirmClear}>{copy.confirmClear}</Button>
              <Button size="sm" variant="outline" onClick={onCancelClear}>{copy.cancel}</Button>
            </div>
          ) : (
            <Button variant="link" className="h-auto justify-start p-0 text-sm sm:ml-auto" onClick={onClearDemo}>
              <Trash2 />
              {copy.clearSamples}
            </Button>
          )}
        </div>
      ) : null}

      <section aria-label={copy.overview}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-foreground">{copy.overview}</h2>
          <span className="text-xs text-muted-foreground">{copy.totalDays}: {totals.workingDays}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <MetricCard icon={CalendarDays} label={copy.totalDays} value={String(totals.workingDays)} />
          <MetricCard icon={Clock3} label={copy.totalHours} value={`${totals.totalHours} h`} />
          <MetricCard icon={IndianRupee} label={copy.earned} value={formatCurrency(totals.earnings)} />
          <MetricCard icon={Wallet} label={copy.received} value={formatCurrency(totals.received)} />
          <MetricCard icon={IndianRupee} label={copy.pending} value={formatCurrency(totals.pending)} emphasized />
        </div>
      </section>

      <section className="border-t border-border pt-7" aria-label={copy.monthlySummary}>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">{copy.thisMonth}</p>
            <h2 className="mt-1 font-display text-2xl text-foreground">{copy.monthlySummary}</h2>
          </div>
          <Input
            aria-label={copy.thisMonth}
            type="month"
            value={selectedMonth}
            onChange={(event) => onMonthChange(event.target.value)}
            className="h-11 w-full bg-card sm:w-48"
          />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.8fr)]">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-chart-1" />{copy.earned}</span>
              <span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-chart-2" />{copy.received}</span>
            </div>
            <div className="h-[230px] w-full" role="img" aria-label={copy.monthlySummary}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                  <Tooltip formatter={(value, name) => [formatCurrency(Number(value ?? 0)), name === "earned" ? copy.earned : copy.received]} />
                  <Bar dataKey="earned" fill="var(--chart-1)" radius={[4, 4, 0, 0]} maxBarSize={28} />
                  <Bar dataKey="received" fill="var(--chart-2)" radius={[4, 4, 0, 0]} maxBarSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <MonthlyMetric label={copy.earned} amount={monthTotals.earnings} />
            <MonthlyMetric label={copy.received} amount={monthTotals.received} />
            <MonthlyMetric label={copy.pending} amount={monthTotals.pending} prominent />
          </div>
        </div>
      </section>

      <section className="border-t border-border pt-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl text-foreground">{copy.recentWork}</h2>
          <Button variant="link" className="h-auto px-0" onClick={onHistory}>{copy.viewAll}</Button>
        </div>
        {records.length === 0 ? (
          <p className="rounded-md border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">{copy.noRecords}</p>
        ) : (
          <div className="space-y-2">
            {[...records].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map((record) => (
              <RecordSummary key={record.id} record={record} copy={copy} onEdit={() => onEdit(record)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  emphasized = false,
}: {
  icon: typeof CalendarDays;
  label: string;
  value: string;
  emphasized?: boolean;
}) {
  return (
    <article className={`min-w-0 rounded-md border border-border bg-card p-4 shadow-sm ${emphasized ? "border-primary/30 bg-secondary" : ""}`}>
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium leading-5 text-muted-foreground">{label}</span>
        <Icon className="h-4 w-4 shrink-0 text-primary" />
      </div>
      <p className="mt-4 break-words text-xl font-semibold text-foreground sm:text-2xl">{value}</p>
    </article>
  );
}

function MonthlyMetric({ label, amount, prominent = false }: { label: string; amount: number; prominent?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-3 border-b border-border py-3 ${prominent ? "text-primary" : ""}`}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-lg font-semibold text-foreground">{formatCurrency(amount)}</span>
    </div>
  );
}

function RecordSummary({ record, copy, onEdit }: { record: WageRecord; copy: AppCopy; onEdit: () => void }) {
  return (
    <article className="flex flex-col gap-3 rounded-md border border-border bg-card px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
          <BriefcaseBusiness className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-semibold text-foreground">{formatRecordDate(record.date, "en-IN")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{record.hours} h · {copy.earned}: {formatCurrency(record.earned)}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{copy.pending}</p>
          <p className="font-semibold text-foreground">{formatCurrency(record.earned - record.received)}</p>
        </div>
        <Button variant="ghost" size="icon" aria-label={copy.editDetails} title={copy.editDetails} onClick={onEdit}><Pencil /></Button>
      </div>
    </article>
  );
}

function HistoryPage({
  copy,
  language,
  records,
  monthTotals,
  selectedMonth,
  deleteId,
  onMonthChange,
  onNew,
  onEdit,
  onRequestDelete,
  onDelete,
  onCancelDelete,
}: {
  copy: AppCopy;
  language: Language;
  records: WageRecord[];
  monthTotals: ReturnType<typeof summarizeRecords>;
  selectedMonth: string;
  deleteId: string | null;
  onMonthChange: (month: string) => void;
  onNew: () => void;
  onEdit: (record: WageRecord) => void;
  onRequestDelete: (id: string) => void;
  onDelete: (id: string) => void;
  onCancelDelete: () => void;
}) {
  const sortedRecords = [...records].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-primary">{copy.overview}</p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-foreground">{copy.history}</h1>
        </div>
        <Button className="h-12" onClick={onNew}><Plus />{copy.newRecord}</Button>
      </div>

      <div className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{copy.monthlySummary}</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{formatCurrency(monthTotals.earnings)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{copy.received}: {formatCurrency(monthTotals.received)} · {copy.pending}: {formatCurrency(monthTotals.pending)}</p>
        </div>
        <Input
          aria-label={copy.thisMonth}
          type="month"
          value={selectedMonth}
          onChange={(event) => onMonthChange(event.target.value)}
          className="h-11 w-full bg-card sm:w-48"
        />
      </div>

      {sortedRecords.length === 0 ? (
        <p className="rounded-md border border-dashed border-border px-4 py-10 text-center text-sm leading-6 text-muted-foreground">{copy.noRecords}<br />{copy.noHistory}</p>
      ) : (
        <div className="space-y-3">
          {sortedRecords.map((record) => (
            <article key={record.id} className="rounded-md border border-border bg-card p-4 shadow-sm sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{formatRecordDate(record.date, localeFor(language))}</p>
                    {record.isDemo ? <p className="mt-1 text-xs font-medium text-primary">{copy.sampleData}</p> : null}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:min-w-[460px] sm:grid-cols-4">
                  <HistoryValue label={copy.hoursWorked} value={`${record.hours} h`} />
                  <HistoryValue label={copy.earned} value={formatCurrency(record.earned)} />
                  <HistoryValue label={copy.received} value={formatCurrency(record.received)} />
                  <HistoryValue label={copy.pending} value={formatCurrency(record.earned - record.received)} />
                </div>
                <div className="flex gap-2 sm:ml-2">
                  <Button variant="outline" size="icon" aria-label={copy.editDetails} title={copy.editDetails} onClick={() => onEdit(record)}><Pencil /></Button>
                  <Button variant="outline" size="icon" aria-label={copy.delete} title={copy.delete} onClick={() => onRequestDelete(record.id)}><Trash2 /></Button>
                </div>
              </div>
              {deleteId === record.id ? (
                <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{copy.confirmDelete}?</p>
                    <p className="mt-1 text-xs text-muted-foreground">{copy.deletePrompt}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="destructive" onClick={() => onDelete(record.id)}><Trash2 />{copy.delete}</Button>
                    <Button variant="outline" onClick={onCancelDelete}>{copy.keepRecord}</Button>
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function HistoryValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}

function MobileNav({
  page,
  copy,
  onDashboard,
  onHistory,
  onNew,
}: {
  page: AppPage;
  copy: AppCopy;
  onDashboard: () => void;
  onHistory: () => void;
  onNew: () => void;
}) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-border bg-background/95 px-3 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur md:hidden" aria-label={copy.dashboard}>
      <Button variant={page === "dashboard" ? "secondary" : "ghost"} className="h-12 flex-col gap-1 text-xs" onClick={onDashboard}>
        <BarChart3 />{copy.dashboard}
      </Button>
      <Button variant="default" className="mx-auto h-11 w-11 rounded-full p-0" aria-label={copy.newRecord} title={copy.newRecord} onClick={onNew}>
        <Plus className="h-5 w-5" />
      </Button>
      <Button variant={page === "history" ? "secondary" : "ghost"} className="h-12 flex-col gap-1 text-xs" onClick={onHistory}>
        <History />{copy.history}
      </Button>
    </nav>
  );
}

function formatRecordDate(date: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(`${date}T12:00:00`),
  );
}

function localeFor(language: Language): string {
  if (language === "hi") return "hi-IN";
  if (language === "kn") return "kn-IN";
  if (language === "ta") return "ta-IN";
  if (language === "te") return "te-IN";
  return "en-IN";
}