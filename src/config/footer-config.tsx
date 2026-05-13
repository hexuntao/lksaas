import type { AnyNavigationItem, TranslationFunction } from "@/config/types";
import { Routes } from "@/routes";

export function getFooterConfig(t: TranslationFunction) {
  return {
    sections: [
      {
        title: t("footer.sections.product"),
        items: [
          { title: t("navigation.pricing"), href: Routes.Pricing },
          { title: t("navigation.docs"), href: Routes.Docs },
          { title: t("navigation.changelog"), href: Routes.Changelog },
        ] satisfies AnyNavigationItem[],
      },
      {
        title: t("footer.sections.company"),
        items: [
          { title: t("navigation.about"), href: Routes.About },
          { title: t("navigation.blog"), href: Routes.Blog },
          { title: t("navigation.contact"), href: Routes.Contact },
        ] satisfies AnyNavigationItem[],
      },
      {
        title: t("footer.sections.legal"),
        items: [
          { title: t("footer.privacyPolicy"), href: Routes.PrivacyPolicy },
          { title: t("footer.termsOfService"), href: Routes.TermsOfService },
          { title: t("footer.refundPolicy"), href: Routes.RefundPolicy },
        ] satisfies AnyNavigationItem[],
      },
    ],
    newsletter: {
      title: t("footer.newsletter.title"),
      description: t("footer.newsletter.description"),
    },
  };
}
