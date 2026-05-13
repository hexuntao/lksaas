import { getTranslations } from "next-intl/server";

import { AuthActionCard } from "@/components/auth/auth-action-card";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

import { getAuthActionCopy, readSearchParam } from "../auth-page-utils";

interface ResetPasswordPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;
  const t = await getTranslations("auth.pages.resetPassword");
  const copy = await getAuthActionCopy("resetPassword");

  return (
    <AuthPageShell title={t("title")} description={t("description")}>
      <AuthActionCard
        mode="reset-password"
        copy={copy}
        token={readSearchParam(params, "token")}
      />
    </AuthPageShell>
  );
}
