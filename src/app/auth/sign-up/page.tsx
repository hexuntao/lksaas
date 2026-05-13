import { getTranslations } from "next-intl/server";

import { AuthActionCard } from "@/components/auth/auth-action-card";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

import { getAuthActionCopy, readSearchParam } from "../auth-page-utils";

interface SignUpPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const params = await searchParams;
  const t = await getTranslations("auth.pages.signUp");
  const copy = await getAuthActionCopy("signUp");

  return (
    <AuthPageShell title={t("title")} description={t("description")}>
      <AuthActionCard
        mode="sign-up"
        copy={copy}
        callbackUrl={readSearchParam(params, "callbackUrl")}
        socialProviders={["github", "google"]}
      />
    </AuthPageShell>
  );
}
