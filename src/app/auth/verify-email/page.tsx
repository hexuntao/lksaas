import { getTranslations } from "next-intl/server";

import { AuthActionCard } from "@/components/auth/auth-action-card";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

import { getAuthActionCopy, readSearchParam } from "../auth-page-utils";

interface VerifyEmailPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const params = await searchParams;
  const t = await getTranslations("auth.pages.verifyEmail");
  const copy = await getAuthActionCopy("verifyEmail");

  return (
    <AuthPageShell title={t("title")} description={t("description")}>
      <AuthActionCard
        mode="verify-email"
        copy={copy}
        callbackUrl={readSearchParam(params, "callbackUrl")}
      />
    </AuthPageShell>
  );
}
