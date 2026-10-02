import { Subscription, PaymentResponse } from "@/types";
import { BACK_END_URL, endpoints } from "../constants/api";
import { authFetch } from "./authFetch";
import { ApiError } from "./apiError";

export async function getSubscriptions(
  OnlyActive: boolean,
): Promise<Subscription[]> {
  try {
    const res = await authFetch(
      `${BACK_END_URL}/${endpoints.subscriptions}?OnlyActive=${OnlyActive}`,
      {
        headers: {
          "Content-type": "Application/json",
        },
      },
    );
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Get Subscriptions error", res.status, errorBody);
    }
    const data: Subscription[] = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}

export async function postSubscriptions(
  subscriptionPlanId: string,
  secureFormToken: string,
  consentRecurringPayments: boolean,
): Promise<PaymentResponse> {
  try {
    const res = await authFetch(`${BACK_END_URL}/${endpoints.payments}`, {
      method: "POST",
      headers: {
        "Content-type": "Application/json",
      },
      body: JSON.stringify({
        subscriptionPlanId,
        secureFormToken,
        consentRecurringPayments,
      }),
    });
    if (!res.ok) {
      const errorBody = await res.text();
      throw new ApiError("Post Subscriptions error", res.status, errorBody);
    }
    const data: PaymentResponse = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
}
