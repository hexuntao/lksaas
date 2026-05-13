import Stripe from "stripe";

import {
  recordStripePayment,
  upsertStripeSubscription,
  type AppSubscriptionStatus,
} from "@/db/queries/payments";
import { constructStripeWebhookEvent } from "@/payment/provider";
import type { SupportedStripeWebhookEvent } from "@/payment/types";

const supportedEvents = new Set<string>([
  "checkout.session.completed",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "invoice.payment_succeeded",
  "invoice.payment_failed",
]);

function mapSubscriptionStatus(
  status: Stripe.Subscription.Status,
): AppSubscriptionStatus {
  if (status === "active" || status === "trialing" || status === "past_due") {
    return status;
  }

  if (status === "unpaid" || status === "incomplete") {
    return status;
  }

  return "canceled";
}

function toDateFromUnix(value: number | null | undefined) {
  return typeof value === "number" ? new Date(value * 1000) : null;
}

function getStringMetadata(
  metadata: Stripe.Metadata | null | undefined,
  key: string,
) {
  const value = metadata?.[key];

  return typeof value === "string" && value.length > 0 ? value : null;
}

function getStringId(value: string | { id: string } | null | undefined) {
  if (!value) return null;

  return typeof value === "string" ? value : value.id;
}

function getSubscriptionPeriod(subscription: Stripe.Subscription) {
  const firstItem = subscription.items.data[0];

  return {
    currentPeriodStart: toDateFromUnix(firstItem?.current_period_start),
    currentPeriodEnd: toDateFromUnix(firstItem?.current_period_end),
  };
}

export async function handleStripeWebhookPayload(
  payload: string,
  signature: string,
) {
  const event = constructStripeWebhookEvent(payload, signature);

  if (!supportedEvents.has(event.type)) {
    return {
      received: true,
      handled: false,
      type: event.type,
    };
  }

  await handleStripeEvent(event.type as SupportedStripeWebhookEvent, event);

  return {
    received: true,
    handled: true,
    type: event.type,
  };
}

async function handleStripeEvent(
  type: SupportedStripeWebhookEvent,
  event: Stripe.Event,
) {
  if (type === "checkout.session.completed") {
    await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
    return;
  }

  if (
    type === "customer.subscription.created" ||
    type === "customer.subscription.updated" ||
    type === "customer.subscription.deleted"
  ) {
    await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
    return;
  }

  if (
    type === "invoice.payment_succeeded" ||
    type === "invoice.payment_failed"
  ) {
    await handleInvoicePayment(event.data.object as Stripe.Invoice, type);
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const amountTotal = session.amount_total ?? 0;
  const paymentIntentId = getStringId(session.payment_intent);
  const subscriptionId = getStringId(session.subscription);
  const userId = getStringMetadata(session.metadata, "userId");

  await recordStripePayment({
    id: paymentIntentId ?? session.id,
    userId,
    subscriptionId,
    stripePaymentIntentId: paymentIntentId,
    stripeCheckoutSessionId: session.id,
    amount: (amountTotal / 100).toFixed(2),
    currency: session.currency ?? "usd",
    status: "succeeded",
    metadata: {
      mode: session.mode,
      stripeCustomerId: getStringId(session.customer),
    },
  });
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  const userId = getStringMetadata(subscription.metadata, "userId");
  const period = getSubscriptionPeriod(subscription);

  if (!userId) return;

  await upsertStripeSubscription({
    stripeSubscriptionId: subscription.id,
    userId,
    stripeCustomerId: getStringId(subscription.customer),
    status: mapSubscriptionStatus(subscription.status),
    currentPeriodStart: period.currentPeriodStart,
    currentPeriodEnd: period.currentPeriodEnd,
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
  });
}

async function handleInvoicePayment(
  invoice: Stripe.Invoice,
  type: "invoice.payment_succeeded" | "invoice.payment_failed",
) {
  const paymentIntentId = getStringId(
    invoice.payments?.data[0]?.payment.payment_intent,
  );
  const subscriptionId = getStringId(
    invoice.parent?.subscription_details?.subscription,
  );
  const userId = getStringMetadata(invoice.metadata, "userId");

  await recordStripePayment({
    id: paymentIntentId ?? invoice.id,
    userId,
    subscriptionId,
    stripePaymentIntentId: paymentIntentId,
    amount: ((invoice.amount_paid ?? invoice.amount_due ?? 0) / 100).toFixed(2),
    currency: invoice.currency,
    status: type === "invoice.payment_succeeded" ? "succeeded" : "failed",
    metadata: {
      invoiceId: invoice.id,
      hostedInvoiceUrl: invoice.hosted_invoice_url,
    },
  });
}
