"use server";

import type { Route } from "next";
import { redirect } from "next/navigation";
import { z } from "zod";

import { requireUserSession } from "@/lib/auth-session";
import { createCheckoutSession } from "@/payment";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const createCheckoutSessionSchema = z.object({
  priceId: z.string().min(1),
  mode: z.enum(["subscription", "payment"]),
  locale: z.enum(LocaleRoutes.Locales),
});

function getAppUrl() {
  return (
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000"
  );
}

export async function createCheckoutSessionAction(formData: FormData) {
  const session = await requireUserSession();
  const input = createCheckoutSessionSchema.parse({
    priceId: formData.get("priceId"),
    mode: formData.get("mode"),
    locale: formData.get("locale"),
  });
  const appUrl = getAppUrl();
  const checkout = await createCheckoutSession({
    userId: session.user.id,
    customerEmail: session.user.email,
    priceId: input.priceId,
    mode: input.mode,
    successUrl: `${appUrl}${withLocale(input.locale, Routes.Billing)}?checkout=success`,
    cancelUrl: `${appUrl}${withLocale(input.locale, Routes.Pricing)}?checkout=cancelled`,
  });

  redirect(checkout.url as Route);
}
