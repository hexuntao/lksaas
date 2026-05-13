import {
  CreditCard,
  KeyRound,
  LogOut,
  UserRound,
  WalletCards,
} from "lucide-react";

import type { AnyNavigationItem, TranslationFunction } from "@/config/types";
import { Routes } from "@/routes";

export function getAvatarConfig(t: TranslationFunction) {
  return {
    menu: [
      {
        title: t("dashboard.navigation.profile"),
        href: Routes.Profile,
        icon: UserRound,
      },
      {
        title: t("dashboard.navigation.billing"),
        href: Routes.Billing,
        icon: CreditCard,
      },
      {
        title: t("dashboard.navigation.apiKeys"),
        href: Routes.ApiKeys,
        icon: KeyRound,
      },
      {
        title: t("dashboard.navigation.credits"),
        href: Routes.Credits,
        icon: WalletCards,
      },
    ] satisfies AnyNavigationItem[],
    actions: {
      signOut: {
        title: t("auth.signOut"),
        icon: LogOut,
      },
    },
  };
}
