import { Code2, MessagesSquare, Radio } from "lucide-react";

import type {
  ExternalNavigationItem,
  TranslationFunction,
} from "@/config/types";
import { websiteConfig } from "@/config/website";

export function getSocialConfig(t: TranslationFunction) {
  const items = [
    {
      title: t("footer.social.github"),
      href: websiteConfig.social.github,
      icon: Code2,
      isExternal: true,
    },
    {
      title: t("footer.social.x"),
      href: websiteConfig.social.x,
      icon: Radio,
      isExternal: true,
    },
    {
      title: t("footer.social.discord"),
      href: websiteConfig.social.discord,
      icon: MessagesSquare,
      isExternal: true,
    },
  ] satisfies ExternalNavigationItem[];

  return {
    items: items.filter((item) => item.href.length > 0),
  };
}
