export interface WageRecord {
  id: string;
  date: string;
  hours: number;
  earned: number;
  received: number;
  isDemo: boolean;
}

export interface WageSummary {
  workingDays: number;
  totalHours: number;
  earnings: number;
  received: number;
  pending: number;
}

export interface MonthChartBucket {
  label: string;
  earned: number;
  received: number;
}

export interface WageEntryDraft {
  date: string;
  hours: string;
  earned: string;
  received: string;
}

export function summarizeRecords(records: readonly WageRecord[]): WageSummary {
  const totals = records.reduce(
    (result, record) => ({
      totalHours: result.totalHours + record.hours,
      earnings: result.earnings + record.earned,
      received: result.received + record.received,
    }),
    { totalHours: 0, earnings: 0, received: 0 },
  );

  const earnings = roundToTwo(totals.earnings);
  const received = roundToTwo(totals.received);

  return {
    workingDays: records.length,
    totalHours: roundToTwo(totals.totalHours),
    earnings,
    received,
    pending: roundToTwo(earnings - received),
  };
}

export function getMonthKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}

export function getDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function makeDemoRecords(today: Date): WageRecord[] {
  const examples = [
    { daysAgo: 1, hours: 8, earned: 800, received: 500 },
    { daysAgo: 2, hours: 7.5, earned: 750, received: 750 },
    { daysAgo: 4, hours: 9, earned: 900, received: 600 },
    { daysAgo: 5, hours: 8, earned: 800, received: 800 },
    { daysAgo: 7, hours: 6, earned: 600, received: 300 },
  ];

  return examples.map((example, index) => {
    const date = new Date(today);
    date.setDate(date.getDate() - example.daysAgo);
    return {
      id: `demo-${index + 1}`,
      date: getDateKey(date),
      hours: example.hours,
      earned: example.earned,
      received: example.received,
      isDemo: true,
    };
  });
}

export function getMonthChartData(
  records: readonly WageRecord[],
  monthKey: string,
): MonthChartBucket[] {
  const [yearText, monthText] = monthKey.split("-");
  const year = Number(yearText);
  const month = Number(monthText);
  if (!year || month < 1 || month > 12) return [];

  const dayCount = new Date(year, month, 0).getDate();
  const weekCount = Math.ceil(dayCount / 7);
  const buckets = Array.from({ length: weekCount }, (_, index) => {
    const firstDay = index * 7 + 1;
    const lastDay = Math.min(firstDay + 6, dayCount);
    return { label: `${firstDay}–${lastDay}`, earned: 0, received: 0 };
  });

  for (const record of records) {
    if (!record.date.startsWith(monthKey)) continue;
    const day = Number(record.date.slice(-2));
    const bucket = buckets[Math.floor((day - 1) / 7)];
    if (!bucket) continue;
    bucket.earned += record.earned;
    bucket.received += record.received;
  }

  return buckets.map((bucket) => ({
    ...bucket,
    earned: roundToTwo(bucket.earned),
    received: roundToTwo(bucket.received),
  }));
}

export function formatCurrency(amount: number, locale = "en-IN"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isWageRecord(value: unknown): value is WageRecord {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row["id"] === "string" &&
    typeof row["date"] === "string" &&
    typeof row["hours"] === "number" &&
    typeof row["earned"] === "number" &&
    typeof row["received"] === "number" &&
    typeof row["isDemo"] === "boolean"
  );
}

function roundToTwo(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}