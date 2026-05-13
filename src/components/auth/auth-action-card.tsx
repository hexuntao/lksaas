"use client";

import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { Routes } from "@/routes";

type AuthMode =
  | "sign-in"
  | "sign-up"
  | "forgot-password"
  | "reset-password"
  | "verify-email";

type SocialProvider = "github" | "google";

export interface AuthActionCopy {
  nameLabel: string;
  emailLabel: string;
  passwordLabel: string;
  newPasswordLabel: string;
  tokenLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successMessage: string;
  errorMessage: string;
  tokenMissingMessage: string;
  socialDivider: string;
  githubLabel: string;
  googleLabel: string;
  signInLink: string;
  signUpLink: string;
  forgotPasswordLink: string;
}

interface AuthActionCardProps {
  mode: AuthMode;
  copy: AuthActionCopy;
  callbackUrl?: string;
  token?: string;
  socialProviders?: SocialProvider[];
}

function readFormString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value : "";
}

function getResultErrorMessage(result: unknown) {
  if (typeof result !== "object" || result === null || !("error" in result)) {
    return null;
  }

  const error = (result as { error?: { message?: unknown } | null }).error;

  return typeof error?.message === "string" ? error.message : null;
}

function resolveSafeCallbackUrl(callbackUrl: string | undefined) {
  // callbackUrl 只允许站内绝对路径，避免登录后跳转被外部 URL 滥用。
  if (callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//")) {
    return callbackUrl;
  }

  return Routes.Dashboard;
}

export function AuthActionCard({
  mode,
  copy,
  callbackUrl,
  token,
  socialProviders = [],
}: AuthActionCardProps) {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const showPassword = mode === "sign-in" || mode === "sign-up";
  const showName = mode === "sign-up";
  const showEmail =
    mode === "sign-in" ||
    mode === "sign-up" ||
    mode === "forgot-password" ||
    mode === "verify-email";
  const showNewPassword = mode === "reset-password";
  const resolvedCallbackUrl = resolveSafeCallbackUrl(callbackUrl);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    setIsError(false);

    const formData = new FormData(event.currentTarget);

    try {
      const result = await submitAuthAction(formData);
      const errorMessage = getResultErrorMessage(result);

      if (errorMessage) {
        setIsError(true);
        setMessage(errorMessage);
        return;
      }

      setMessage(copy.successMessage);

      if (
        mode === "sign-in" ||
        mode === "sign-up" ||
        mode === "reset-password"
      ) {
        router.push(resolvedCallbackUrl as Route);
        router.refresh();
      }
    } catch {
      setIsError(true);
      setMessage(copy.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function submitAuthAction(formData: FormData) {
    const email = readFormString(formData, "email");
    const password = readFormString(formData, "password");
    const name = readFormString(formData, "name");
    const newPassword = readFormString(formData, "newPassword");
    const formToken = readFormString(formData, "token") || token;

    if (mode === "sign-in") {
      return authClient.signIn.email({
        email,
        password,
        callbackURL: resolvedCallbackUrl,
      });
    }

    if (mode === "sign-up") {
      return authClient.signUp.email({
        email,
        password,
        name,
        callbackURL: resolvedCallbackUrl,
      });
    }

    if (mode === "forgot-password") {
      return authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}${Routes.ResetPassword}`,
      });
    }

    if (mode === "reset-password") {
      if (!formToken) {
        throw new Error(copy.tokenMissingMessage);
      }

      return authClient.resetPassword({
        token: formToken,
        newPassword,
      });
    }

    return authClient.sendVerificationEmail({
      email,
      callbackURL: resolvedCallbackUrl,
    });
  }

  async function handleSocialSignIn(provider: SocialProvider) {
    setIsSubmitting(true);
    setMessage(null);
    setIsError(false);

    const result = await authClient.signIn.social({
      provider,
      callbackURL: resolvedCallbackUrl,
    });
    const errorMessage = getResultErrorMessage(result);

    if (errorMessage) {
      setIsError(true);
      setMessage(errorMessage);
    }

    setIsSubmitting(false);
  }

  return (
    <div className="space-y-6">
      {mode === "reset-password" && !token ? (
        <p className="text-muted-foreground text-sm">
          {copy.tokenMissingMessage}
        </p>
      ) : null}
      {socialProviders.length > 0 ? (
        <div className="space-y-3">
          {socialProviders.map((provider) => (
            <Button
              key={provider}
              type="button"
              variant="outline"
              className="w-full"
              disabled={isSubmitting}
              onClick={() => void handleSocialSignIn(provider)}
            >
              {provider === "github" ? copy.githubLabel : copy.googleLabel}
            </Button>
          ))}
          <p className="text-muted-foreground text-center text-xs">
            {copy.socialDivider}
          </p>
        </div>
      ) : null}
      <form className="space-y-4" onSubmit={handleSubmit}>
        {showName ? (
          <div className="space-y-2">
            <Label htmlFor="name">{copy.nameLabel}</Label>
            <Input id="name" name="name" autoComplete="name" required />
          </div>
        ) : null}
        {showEmail ? (
          <div className="space-y-2">
            <Label htmlFor="email">{copy.emailLabel}</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>
        ) : null}
        {showPassword ? (
          <div className="space-y-2">
            <Label htmlFor="password">{copy.passwordLabel}</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={
                mode === "sign-in" ? "current-password" : "new-password"
              }
              required
            />
          </div>
        ) : null}
        {showNewPassword ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="newPassword">{copy.newPasswordLabel}</Label>
              <Input
                id="newPassword"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                required
              />
            </div>
            {!token ? (
              <div className="space-y-2">
                <Label htmlFor="token">{copy.tokenLabel}</Label>
                <Input id="token" name="token" required />
              </div>
            ) : null}
          </>
        ) : null}
        <Button className="w-full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? copy.submittingLabel : copy.submitLabel}
        </Button>
      </form>
      {message ? (
        <p
          className={
            isError
              ? "text-destructive text-sm"
              : "text-muted-foreground text-sm"
          }
        >
          {message}
        </p>
      ) : null}
      <AuthLinks mode={mode} copy={copy} />
    </div>
  );
}

function AuthLinks({ mode, copy }: { mode: AuthMode; copy: AuthActionCopy }) {
  if (mode === "sign-in") {
    return (
      <div className="flex items-center justify-between text-sm">
        <Link href={Routes.ForgotPassword as Route}>
          {copy.forgotPasswordLink}
        </Link>
        <Link href={Routes.SignUp as Route}>{copy.signUpLink}</Link>
      </div>
    );
  }

  if (mode === "sign-up") {
    return (
      <p className="text-muted-foreground text-sm">
        <Link href={Routes.SignIn as Route}>{copy.signInLink}</Link>
      </p>
    );
  }

  return (
    <p className="text-muted-foreground text-sm">
      <Link href={Routes.SignIn as Route}>{copy.signInLink}</Link>
    </p>
  );
}
