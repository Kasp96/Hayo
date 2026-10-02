import { calculateLastMessageTime } from "../calculateLastMessageTime";

describe("calculateLastMessageTime", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-05-05T15:35:00"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("returns undefined if no lastMessageAt", () => {
    expect(calculateLastMessageTime(null)).toBeUndefined();
  });

  test("returns formatted time for the message sent today", () => {
    expect(calculateLastMessageTime("2026-05-05T15:35:00")).toBe("15:35");
  });

  test("returns relative time for the message not sent today", () => {
    expect(calculateLastMessageTime("2026-05-04T15:35:00")).toBe("Yesterday");
  });
});
