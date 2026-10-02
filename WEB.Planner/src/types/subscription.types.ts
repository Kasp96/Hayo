export interface Subscription {
  id: string;
  name: string;
  description: string;
  price: number;
  currencyCode: string;
  durationDays: number;
  isActive: boolean;
}

export interface GetSubscriptionsResponse {
  items: Subscription[];
  total: number;
}

export interface PostSubscriptionsRequest {
  subscriptionPlanId: string;
  secureFormToken: string;
  consentRecurringPayments: boolean;
}

export interface PaymentResponse {
  payStatusCode: string;
  redirectUri: string;
  orderId: string;
  extOrderId: string | null;
}
