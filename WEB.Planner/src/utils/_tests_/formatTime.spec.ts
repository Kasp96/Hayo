import { formatTime } from "../formatTime";

describe("formatTime", () => {
  test("0 seconds returns 00:00", () => {
    expect(formatTime(0)).toBe("00:00");
  });

  test("59 seconds returns 00:59", () => {
    expect(formatTime(59)).toBe("00:59");
  });

  test("60 seconds returns 01:00", () => {
    expect(formatTime(60)).toBe("01:00");
  });

  test("95 seconds returns 01:35", () => {
    expect(formatTime(95)).toBe("01:35");
  });

  test("3600 seconds returns 60:00", () => {
    expect(formatTime(3600)).toBe("60:00");
  });
});
