import { BACK_END_URL, endpoints } from "@/constants/api";
import { authFetch } from "./authFetch";
import { GetLanguagesResponse } from "@/types/languages.types";
import { ApiError } from "./apiError";

export async function getLanguages(): Promise<GetLanguagesResponse> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.languages}`);
    const data: GetLanguagesResponse = await res.json();
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Localization error", res.status, errorBody);
    }
    return data;
  } catch (err) {
    throw err;
  }
}
