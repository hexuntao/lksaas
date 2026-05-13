export type PaymentMode = "subscription" | "payment";

export interface CreateCheckoutSessionInput {
  userId: string;
  customerEmail?: string | null;
  priceId: string;
  mode: PaymentMode;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
}

export interface CreateCustomerPortalInput {
  stripeCustomerId: string;
  returnUrl: string;
}

export interface PaymentRedirectResult {
  id: string;
  url: string;
}

export type SupportedStripeWebhookEvent =
  | "checkout.session.completed"
  | "customer.subscription.created"
  | "customer.subscription.updated"
  | "customer.subscription.deleted"
  | "invoice.payment_succeeded"
  | "invoice.payment_failed";
