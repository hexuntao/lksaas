import {
  CreditCard,
  Gauge,
  KeyRound,
  Settings,
  Shield,
  UserRound,
  UsersRound,
  WalletCards,
} from "lucide-react";

import type {
  RoleAwareNavigationItem,
  TranslationFunction,
} from "@/config/types";
import { Routes } from "@/routes";

export function getSidebarConfig(t: TranslationFunction) {
  return {
    user: [
      {
        title: t("dashboard.navigation.overview"),
        href: Routes.Dashboard,
        icon: Gauge,
      },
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
    ] satisfies RoleAwareNavigationItem[],
    admin: [
      {
        title: t("admin.navigation.overview"),
        href: Routes.Admin,
        icon: Shield,
        roles: ["admin"],
      },
      {
        title: t("admin.navigation.users"),
        href: Routes.AdminUsers,
        icon: UsersRound,
        roles: ["admin"],
      },
      {
        title: t("admin.navigation.payments"),
        href: Routes.AdminPayments,
        icon: CreditCard,
        roles: ["admin"],
      },
      {
        title: t("admin.navigation.credits"),
        href: Routes.AdminCredits,
        icon: WalletCards,
        roles: ["admin"],
      },
      {
        title: t("admin.navigation.settings"),
        href: Routes.AdminSettings,
        icon: Settings,
        roles: ["admin"],
      },
    ] satisfies RoleAwareNavigationItem[],
  };
}
