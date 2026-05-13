import type { Route } from "next";
import { headers } from "next/headers";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { ApiKeysManager } from "@/components/settings/api-keys-manager";
import { routing } from "@/i18n/routing";
import { getAuth } from "@/lib/auth";
import { requireUserSession } from "@/lib/auth-session";
import { type AppLocale, Routes } from "@/routes";

export const dynamic = "force-dynamic";

interface ApiKeysPageProps {
  params: Promise<{
    locale: string;
  }>;
}

function toIsoString(value: Date | string | null) {
  if (!value) return null;

  return value instanceof Date ? value.toISOString() : value;
}

export default async function ApiKeysPage({ params }: ApiKeysPageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const appLocale = locale as AppLocale;
  setRequestLocale(appLocale);

  try {
    await requireUserSession();
  } catch {
    redirect(Routes.SignIn as Route);
  }

  const t = await getTranslations("settings.apiKeys");
  const result = await getAuth().api.listApiKeys({
    headers: await headers(),
    query: {
      limit: 100,
      offset: 0,
      sortBy: "createdAt",
      sortDirection: "desc",
    },
  });

  return (
    <ProtectedShell title={t("title")} description={t("description")}>
      <ApiKeysManager
        locale={appLocale}
        apiKeys={result.apiKeys.map((apiKey) => ({
          id: apiKey.id,
          name: apiKey.name,
          start: apiKey.start,
          prefix: apiKey.prefix,
          enabled: apiKey.enabled,
          createdAt: toIsoString(apiKey.createdAt) ?? "",
          expiresAt: toIsoString(apiKey.expiresAt),
          lastRequest: toIsoString(apiKey.lastRequest),
        }))}
        copy={{
          createTitle: t("createTitle"),
          createDescription: t("createDescription"),
          nameLabel: t("nameLabel"),
          namePlaceholder: t("namePlaceholder"),
          createButton: t("createButton"),
          creatingButton: t("creatingButton"),
          createdKeyTitle: t("createdKeyTitle"),
          createdKeyDescription: t("createdKeyDescription"),
          listTitle: t("listTitle"),
          listDescription: t("listDescription"),
          empty: t("empty"),
          active: t("active"),
          disabled: t("disabled"),
          expiresAt: t("expiresAt"),
          neverExpires: t("neverExpires"),
          lastRequest: t("lastRequest"),
          neverUsed: t("neverUsed"),
          delete: t("delete"),
          errorPrefix: t("errorPrefix"),
        }}
      />
    </ProtectedShell>
  );
}
