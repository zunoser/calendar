import { isoDate } from "@zunoser/utils";
import { describe, expect, it } from "vite-plus/test";
import { toIcs, type IcsEvent } from "../src/index";

const event = (overrides: Partial<IcsEvent> = {}): IcsEvent => ({
  id: "PVTI_1",
  title: "映画まどマギ 公開日",
  body: "",
  url: "https://github.com/zunoser/calendar/issues/7",
  startDate: isoDate("2026-08-28"),
  endDate: isoDate("2026-08-28"),
  updatedAt: "2026-08-18T18:52:54Z",
  ...overrides,
});

describe("toIcs", () => {
  it("イベントを全日 VEVENT に対応付ける (DTSTAMP は updatedAt)", () => {
    const ics = toIcs([event()], "calendar");
    expect(ics).toContain("NAME:calendar\r\n");
    expect(ics).toContain("UID:PVTI_1\r\n");
    expect(ics).toContain("DTSTART;VALUE=DATE:20260828\r\n");
    expect(ics).toContain("DTSTAMP:20260818T185254Z\r\n");
    expect(ics).toContain("SUMMARY:映画まどマギ 公開日\r\n");
    expect(ics).toContain("DESCRIPTION:https://github.com/zunoser/calendar/issues/7\r\n");
  });

  it("本文があれば DESCRIPTION は本文 + リンクになる", () => {
    const ics = toIcs([event({ body: "10時開場" })], "calendar");
    expect(ics).toContain("DESCRIPTION:10時開場\\n\\nhttps://github.com/zunoser/calendar/issues/7\r\n");
  });

  it("場所があれば LOCATION に対応付ける", () => {
    const ics = toIcs([event({ location: "新宿ピカデリー" })], "calendar");
    expect(ics).toContain("LOCATION:新宿ピカデリー\r\n");
  });

  it("場所がなければ LOCATION を省略する", () => {
    expect(toIcs([event()], "calendar")).not.toContain("LOCATION");
  });

  it("Priority があれば PRIORITY に対応付ける", () => {
    expect(toIcs([event({ priority: "Urgent" })], "calendar")).toContain("PRIORITY:1\r\n");
    expect(toIcs([event({ priority: "Low" })], "calendar")).toContain("PRIORITY:9\r\n");
  });

  it("Priority がない、または未知の選択肢なら PRIORITY を省略する", () => {
    expect(toIcs([event()], "calendar")).not.toContain("PRIORITY");
    expect(toIcs([event({ priority: "Unknown" })], "calendar")).not.toContain("PRIORITY");
  });

  it("単日イベントは DTEND を省略する", () => {
    expect(toIcs([event()], "calendar")).not.toContain("DTEND");
  });

  it("期間イベントの DTEND は終了日の翌日 (非包含) になる", () => {
    const ics = toIcs([event({ startDate: isoDate("2026-12-29"), endDate: isoDate("2026-12-31") })], "calendar");
    expect(ics).toContain("DTSTART;VALUE=DATE:20261229\r\n");
    expect(ics).toContain("DTEND;VALUE=DATE:20270101\r\n");
  });
});
