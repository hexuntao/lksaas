import Stripe from "stripe";

import type {
  CreateCheckoutSessionInput,
  CreateCustomerPortalInput,
  PaymentRedirectResult,
} from "@/payment/types";

let stripeClient: Stripe | null = null;

export function getStripeClient() {
  if (stripeClient) return stripeClient;

  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }

  stripeClient = new Stripe(secretKey);

  return stripeClient;
}

export async function createStripeCheckoutSession(
  input: CreateCheckoutSessionInput,
): Promise<PaymentRedirectResult> {
  const stripe = getStripeClient();
  const session = await stripe.checkout.sessions.create({
    mode: input.mode,
    customer_email: input.customerEmail ?? undefined,
    line_items: [
      {
        price: input.priceId,
        quantity: 1,
      },
    ],
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    metadata: {
      userId: input.userId,
      ...input.metadata,
    },
  });

  if (!session.url) {
    throw new Error("STRIPE_CHECKOUT_URL_MISSING");
  }

  return {
    id: session.id,
    url: session.url,
  };
}

export async function createStripeCustomerPortalSession(
  input: CreateCustomerPortalInput,
): Promise<PaymentRedirectResult> {
  const stripe = getStripeClient();
  const session = await stripe.billingPortal.sessions.create({
    customer: input.stripeCustomerId,
    return_url: input.returnUrl,
  });

  return {
    id: session.id,
    url: session.url,
  };
}

export function constructStripeWebhookEvent(
  payload: string,
  signature: string,
) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    throw new Error("STRIPE_WEBHOOK_SECRET is not configured");
  }

  return getStripeClient().webhooks.constructEvent(
    payload,
    signature,
    webhookSecret,
  );
}
