import type { AppLocale } from "@/routes";

const messageLoaders = {
  en: () => import("../../messages/en.json").then((module) => module.default),
  zh: () => import("../../messages/zh.json").then((module) => module.default),
} satisfies Record<AppLocale, () => Promise<Record<string, unknown>>>;

export async function loadMessages(locale: AppLocale) {
  return messageLoaders[locale]();
}
