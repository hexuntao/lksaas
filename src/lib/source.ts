import { defineI18n } from "fumadocs-core/i18n";
import { loader } from "fumadocs-core/source";
import { docs } from "fumadocs-mdx:collections/server";

import { LocaleRoutes } from "@/routes";

export const docsI18n = defineI18n({
  languages: [...LocaleRoutes.Locales],
  defaultLanguage: LocaleRoutes.DefaultLocale,
  parser: "dot",
  fallbackLanguage: LocaleRoutes.DefaultLocale,
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: "/docs",
  i18n: docsI18n,
  url(slugs, locale) {
    const activeLocale = locale ?? docsI18n.defaultLanguage;
    const suffix = slugs.length > 0 ? `/${slugs.join("/")}` : "";

    return `/${activeLocale}/docs${suffix}`;
  },
});
