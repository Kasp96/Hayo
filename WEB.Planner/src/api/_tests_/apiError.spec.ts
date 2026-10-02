import { ApiError } from "../apiError";

describe("ApiError", () => {
  const error = new ApiError("ApiError", 404, "test");

  test("message field returns correct string", () => {
    expect(error.message).toBe("ApiError");
  });

  test("status field returns correct number", () => {
    expect(error.status).toBe(404);
  });

  test("body field returns a correct string", () => {
    expect(error.body).toBe("test");
  });

  test("name field is set to ApiError", () => {
    expect(error.name).toBe("ApiError");
  });

  test("status field is instanceOf APiError", () => {
    expect(error).toBeInstanceOf(ApiError);
  });

  test("status is undefined when not provided", () => {
    const minimalError = new ApiError("only message");
    expect(minimalError.status).toBeUndefined();
    expect(minimalError.body).toBeUndefined();
  });
});
