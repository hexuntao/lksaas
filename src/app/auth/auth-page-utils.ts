import { getTranslations } from "next-intl/server";

import type { AuthActionCopy } from "@/components/auth/auth-action-card";

type SearchParams = Record<string, string | string[] | undefined>;

export function readSearchParam(params: SearchParams, key: string) {
  const value = params[key];

  return Array.isArray(value) ? value[0] : value;
}

export async function getAuthActionCopy(
  pageKey:
    | "signIn"
    | "signUp"
    | "forgotPassword"
    | "resetPassword"
    | "verifyEmail",
): Promise<AuthActionCopy> {
  const common = await getTranslations("auth.common");
  const page = await getTranslations(`auth.pages.${pageKey}`);

  return {
    nameLabel: common("nameLabel"),
    emailLabel: common("emailLabel"),
    passwordLabel: common("passwordLabel"),
    newPasswordLabel: common("newPasswordLabel"),
    tokenLabel: common("tokenLabel"),
    submitLabel: page("submitLabel"),
    submittingLabel: common("submittingLabel"),
    successMessage: page("successMessage"),
    errorMessage: common("errorMessage"),
    tokenMissingMessage: common("tokenMissingMessage"),
    socialDivider: common("socialDivider"),
    githubLabel: common("githubLabel"),
    googleLabel: common("googleLabel"),
    signInLink: common("signInLink"),
    signUpLink: common("signUpLink"),
    forgotPasswordLink: common("forgotPasswordLink"),
  };
}
