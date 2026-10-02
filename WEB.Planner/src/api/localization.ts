import {
  GetCurrentLocalizationResponse,
  GetLocalizationResponse,
} from "@/types/localization.types";
import { BACK_END_URL, endpoints } from "../constants/api";

import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function getLocalization(
  nameQuery: string,
): Promise<GetLocalizationResponse[]> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.localization}?nameQuery=${nameQuery}`,
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Localization error", res.status, errorBody);
    }
    const data: GetLocalizationResponse[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getCurrentLocalization(
  latitude: number,
  longitude: number,
): Promise<GetCurrentLocalizationResponse> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.localization}/${latitude}&${longitude}`,
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError(
        "Get Current Localization error",
        res.status,
        errorBody,
      );
    }
    const data: GetCurrentLocalizationResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
