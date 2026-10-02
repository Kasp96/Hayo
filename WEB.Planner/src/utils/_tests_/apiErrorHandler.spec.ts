import toast from "react-hot-toast";
import { ApiError } from "@/api/apiError";
import { handleApiError } from "../apiErrorHandler";

jest.mock("react-hot-toast", () => ({
  __esModule: true,
  default: {
    error: jest.fn(),
  },
}));

describe("handleApiError", () => {
  test("show toast error for status 400", () => {
    const error = new ApiError("APiError", 400, "test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith("Invalid request, try again.", {
      id: "api error",
    });
  });

  test("show toast error for status 401", () => {
    const error = new ApiError("APiError", 401, "test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith(
      "Session expired. Please log in again.",
      { id: "api error" },
    );
  });

  test("show toast error for status 408", () => {
    const error = new ApiError("ApiError", 408, "test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith("Request timed out. Try again.", {
      id: "api error",
    });
  });

  test("show toast error for status 500", () => {
    const error = new ApiError("ApiError", 500, "test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith(
      "Server error. Please try again.",
      { id: "api error" },
    );
  });

  test("show toast error for unknown APiErrorStatus", () => {
    const error = new ApiError("ApiError", 403, "test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith(error.body || error.message);
  });

  test("show toast error when error is not APiError", () => {
    const error = new Error("test");
    handleApiError(error);

    expect(toast.error).toHaveBeenCalledWith(
      "Network error. Check your internet connection.",
    );
  });
});
