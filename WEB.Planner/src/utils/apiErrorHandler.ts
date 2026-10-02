import { ApiError } from "@/api/apiError";
import toast from "react-hot-toast";

export const handleApiError = (err: unknown) => {
  if (err instanceof ApiError) {
    switch (err.status) {
      case 400:
        toast.error("Invalid request, try again.", {
          id: "api error",
        });
        return;
      case 401:
        toast.error("Session expired. Please log in again.", {
          id: "api error",
        });
        return;
      case 408:
        toast.error("Request timed out. Try again.", {
          id: "api error",
        });
        return;
      case 500:
        toast.error("Server error. Please try again.", {
          id: "api error",
        });
        return;
      default:
        toast.error(err.body || err.message);
        return;
    }
  }

  toast.error("Network error. Check your internet connection.");
};
