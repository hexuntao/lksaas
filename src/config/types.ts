import type { LucideIcon } from "lucide-react";

import type { AppRoute } from "@/routes";

export type TranslationFunction = (key: string) => string;

export interface NavigationItem {
  title: string;
  href: AppRoute;
  icon?: LucideIcon;
  isExternal?: false;
  isDisabled?: boolean;
}

export interface ExternalNavigationItem {
  title: string;
  href: string;
  icon?: LucideIcon;
  isExternal: true;
  isDisabled?: boolean;
}

export type AnyNavigationItem = NavigationItem | ExternalNavigationItem;

export interface RoleAwareNavigationItem extends NavigationItem {
  roles?: readonly string[];
}
