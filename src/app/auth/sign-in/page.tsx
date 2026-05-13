import { getTranslations } from "next-intl/server";

import { AuthActionCard } from "@/components/auth/auth-action-card";
import { AuthPageShell } from "@/components/auth/auth-page-shell";

import { getAuthActionCopy, readSearchParam } from "../auth-page-utils";

interface SignInPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const params = await searchParams;
  const t = await getTranslations("auth.pages.signIn");
  const copy = await getAuthActionCopy("signIn");

  return (
    <AuthPageShell title={t("title")} description={t("description")}>
      <AuthActionCard
        mode="sign-in"
        copy={copy}
        callbackUrl={readSearchParam(params, "callbackUrl")}
        socialProviders={["github", "google"]}
      />
    </AuthPageShell>
  );
}
