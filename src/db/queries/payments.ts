import { and, desc, eq, inArray } from "drizzle-orm";

import { getDb } from "@/db";
import { payment, subscription } from "@/db/schema";

export type AppSubscriptionStatus =
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "unpaid"
  | "incomplete";

export async function getActiveSubscriptionByUserId(userId: string) {
  const db = getDb();

  const [row] = await db
    .select()
    .from(subscription)
    .where(
      and(
        inArray(subscription.status, ["trialing", "active", "past_due"]),
        eq(subscription.userId, userId),
      ),
    )
    .orderBy(desc(subscription.updatedAt))
    .limit(1);

  return row ?? null;
}

export async function upsertStripeSubscription(input: {
  stripeSubscriptionId: string;
  userId: string;
  stripeCustomerId?: string | null;
  status: AppSubscriptionStatus;
  currentPeriodStart?: Date | null;
  currentPeriodEnd?: Date | null;
  cancelAtPeriodEnd?: boolean;
}) {
  const db = getDb();

  await db
    .insert(subscription)
    .values({
      id: input.stripeSubscriptionId,
      userId: input.userId,
      stripeCustomerId: input.stripeCustomerId,
      stripeSubscriptionId: input.stripeSubscriptionId,
      status: input.status,
      currentPeriodStart: input.currentPeriodStart,
      currentPeriodEnd: input.currentPeriodEnd,
      cancelAtPeriodEnd: input.cancelAtPeriodEnd ?? false,
    })
    .onConflictDoUpdate({
      target: subscription.stripeSubscriptionId,
      set: {
        status: input.status,
        stripeCustomerId: input.stripeCustomerId,
        currentPeriodStart: input.currentPeriodStart,
        currentPeriodEnd: input.currentPeriodEnd,
        cancelAtPeriodEnd: input.cancelAtPeriodEnd ?? false,
        updatedAt: new Date(),
      },
    });
}

export async function recordStripePayment(input: {
  id: string;
  userId?: string | null;
  subscriptionId?: string | null;
  stripePaymentIntentId?: string | null;
  stripeCheckoutSessionId?: string | null;
  amount: string;
  currency: string;
  status: "pending" | "succeeded" | "failed" | "refunded";
  metadata?: Record<string, unknown>;
}) {
  const db = getDb();

  await db
    .insert(payment)
    .values({
      id: input.id,
      userId: input.userId,
      subscriptionId: input.subscriptionId,
      stripePaymentIntentId: input.stripePaymentIntentId,
      stripeCheckoutSessionId: input.stripeCheckoutSessionId,
      amount: input.amount,
      currency: input.currency,
      status: input.status,
      metadata: input.metadata ?? {},
    })
    .onConflictDoNothing();
}
