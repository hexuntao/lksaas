import type { TranslationFunction } from "@/config/types";
import { websiteConfig } from "@/config/website";

export function getCreditPackages(t: TranslationFunction) {
  return websiteConfig.credits.packages.map((creditPackage) => ({
    ...creditPackage,
    name: t(`credits.packages.${creditPackage.id}.name`),
    description: t(`credits.packages.${creditPackage.id}.description`),
    cta: t(`credits.packages.${creditPackage.id}.cta`),
  }));
}
