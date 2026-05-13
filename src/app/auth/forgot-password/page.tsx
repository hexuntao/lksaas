import { getTranslations } from "next-intl/server";

import { AuthActionCard } from "@/components/auth/auth-action-card";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

import { getAuthActionCopy } from "../auth-page-utils";

export default async function ForgotPasswordPage() {
  const t = await getTranslations("auth.pages.forgotPassword");
  const copy = await getAuthActionCopy("forgotPassword");

  return (
    <AuthPageShell title={t("title")} description={t("description")}>
      <AuthActionCard mode="forgot-password" copy={copy} />
    </AuthPageShell>
  );
}
