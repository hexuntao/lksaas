import type { TranslationFunction } from "@/config/types";
import { websiteConfig } from "@/config/website";

export function getPricePlans(t: TranslationFunction) {
  return websiteConfig.price.plans.map((plan) => ({
    ...plan,
    name: t(`pricing.plans.${plan.id}.name`),
    description: t(`pricing.plans.${plan.id}.description`),
    features: [
      t(`pricing.plans.${plan.id}.features.primary`),
      t(`pricing.plans.${plan.id}.features.secondary`),
    ],
    cta: t(`pricing.plans.${plan.id}.cta`),
  }));
}
