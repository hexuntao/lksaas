"use server";

import type { Route } from "next";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getActiveSubscriptionByUserId } from "@/db/queries/payments";
import { requireUserSession } from "@/lib/auth-session";
import { createCustomerPortalSession } from "@/payment";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const createCustomerPortalSchema = z.object({
  locale: z.enum(LocaleRoutes.Locales),
});

function getAppUrl() {
  return (
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000"
  );
}

export async function createCustomerPortalAction(formData: FormData) {
  const session = await requireUserSession();
  const input = createCustomerPortalSchema.parse({
    locale: formData.get("locale"),
  });
  const subscription = await getActiveSubscriptionByUserId(session.user.id);

  if (!subscription?.stripeCustomerId) {
    throw new Error("STRIPE_CUSTOMER_NOT_FOUND");
  }

  const portal = await createCustomerPortalSession({
    stripeCustomerId: subscription.stripeCustomerId,
    returnUrl: `${getAppUrl()}${withLocale(input.locale, Routes.Billing)}`,
  });

  redirect(portal.url as Route);
}
