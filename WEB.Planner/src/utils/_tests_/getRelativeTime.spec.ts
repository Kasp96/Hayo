import { getRelativeTime } from "../getRelativeTime";

describe("getRelativeTime", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-05T12:00:00Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("return empty value when parameter is not given", () => {
    expect(getRelativeTime(null)).toBe("");
    expect(getRelativeTime("")).toBe("");
  });

  test('returns "Today"', () => {
    expect(getRelativeTime("2026-05-05")).toBe("Today");
  });

  test('returns "Yesterday', () => {
    expect(getRelativeTime("2026-05-04")).toBe("Yesterday");
  });

  test('returns "4 days ago"', () => {
    expect(getRelativeTime("2026-05-01")).toBe(`4 days ago`);
  });

  test('returns "1 week ago"', () => {
    expect(getRelativeTime("2026-04-28")).toBe("1 week ago");
  });

  test('returns "3 weeks ago"', () => {
    expect(getRelativeTime("2026-04-14")).toBe("3 weeks ago");
  });

  test('returns "1 month ago"', () => {
    expect(getRelativeTime("2026-04-05")).toBe("1 month ago");
  });

  test('return "5 months ago"', () => {
    expect(getRelativeTime("2025-12-05")).toBe("5 months ago");
  });

  test('returns "Over 6 months ago"', () => {
    expect(getRelativeTime("2025-10-05")).toBe("Over 6 months ago");
  });
});
