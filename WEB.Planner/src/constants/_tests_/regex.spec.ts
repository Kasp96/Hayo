import { PASSWORD_REGEX } from "../regex";

describe("password_regex", () => {
  test('check if password is "weak"', () => {
    const pass = "123";

    expect(PASSWORD_REGEX.weak.test(pass)).toBe(true);
    expect(PASSWORD_REGEX.medium.test(pass)).toBe(false);
    expect(PASSWORD_REGEX.strong.test(pass)).toBe(false);
  });
  test('check if password is "medium"', () => {
    const pass = "password!";

    expect(PASSWORD_REGEX.weak.test(pass)).toBe(true);
    expect(PASSWORD_REGEX.medium.test(pass)).toBe(true);
    expect(PASSWORD_REGEX.strong.test(pass)).toBe(false);
  });
  test('check if password is "strong"', () => {
    const pass = "Password1!";

    expect(PASSWORD_REGEX.weak.test(pass)).toBe(true);
    expect(PASSWORD_REGEX.medium.test(pass)).toBe(true);
    expect(PASSWORD_REGEX.strong.test(pass)).toBe(true);
  });
});
