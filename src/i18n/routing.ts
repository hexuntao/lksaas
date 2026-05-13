import { defineRouting } from "next-intl/routing";

import { LocaleRoutes } from "@/routes";

export const routing = defineRouting({
  locales: LocaleRoutes.Locales,
  defaultLocale: LocaleRoutes.DefaultLocale,
  // MkSaaS 风格路由显式保留语言前缀，避免多语言内容 canonical 混乱。
  localePrefix: "always",
});
