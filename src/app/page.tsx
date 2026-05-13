import type { Route } from "next";
import { redirect } from "next/navigation";

import { LocaleRoutes, Routes, withLocale } from "@/routes";

export default function RootPage() {
  redirect(withLocale(LocaleRoutes.DefaultLocale, Routes.Home) as Route);
}
