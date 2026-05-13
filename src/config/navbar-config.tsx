import { BookOpen, CreditCard, FileText, Home, Newspaper } from "lucide-react";

import type { AnyNavigationItem, TranslationFunction } from "@/config/types";
import { Routes } from "@/routes";

export function getNavbarConfig(t: TranslationFunction) {
  return {
    main: [
      {
        title: t("navigation.home"),
        href: Routes.Home,
        icon: Home,
      },
      {
        title: t("navigation.pricing"),
        href: Routes.Pricing,
        icon: CreditCard,
      },
      {
        title: t("navigation.blog"),
        href: Routes.Blog,
        icon: Newspaper,
      },
      {
        title: t("navigation.docs"),
        href: Routes.Docs,
        icon: BookOpen,
      },
      {
        title: t("navigation.changelog"),
        href: Routes.Changelog,
        icon: FileText,
      },
    ] satisfies AnyNavigationItem[],
  };
}
