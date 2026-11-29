import { describe, expect, it } from "vitest";

import { summarizeRecords, type WageRecord } from "@/lib/wage-records";

describe("wage summaries", () => {
  it("calculates days, hours, earnings, payments, and unpaid wages from saved records", () => {
    const records: WageRecord[] = [
      {
        id: "work-a",
        date: "2026-11-02",
        hours: 8,
        earned: 1200,
        received: 500,
        isDemo: false,
      },
      {
        id: "work-b",
        date: "2026-11-03",
        hours: 6.5,
        earned: 1000,
        received: 800,
        isDemo: false,
      },
    ];

    const summary = summarizeRecords(records);

    expect(summary.workingDays).toBe(2);
    expect(summary.totalHours).toBe(14.5);
    expect(summary.earnings).toBe(2200);
    expect(summary.received).toBe(1300);
    expect(summary.pending).toBe(900);
  });
});