import type { Route } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound, redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminUsersTable } from "@/components/dashboard/admin-users-table";
import { ProtectedShell } from "@/components/dashboard/protected-shell";
import { listAdminUsers } from "@/db/queries/admin-users";
import { routing } from "@/i18n/routing";
import { requireAdminSession } from "@/lib/auth-session";
import { type AppLocale, Routes, withLocale } from "@/routes";

export const dynamic = "force-dynamic";

interface AdminUsersPageProps {
  params: Promise<{
    locale: string;
  }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function readSearchParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
) {
  const value = params[key];

  return Array.isArray(value) ? value[0] : value;
}

export default async function AdminUsersPage({
  params,
  searchParams,
}: AdminUsersPageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const appLocale = locale as AppLocale;
  setRequestLocale(appLocale);

  try {
    await requireAdminSession();
  } catch {
    redirect(withLocale(appLocale, Routes.Dashboard) as Route);
  }

  const resolvedSearchParams = await searchParams;
  const search = readSearchParam(resolvedSearchParams, "search") ?? "";
  const t = await getTranslations("admin.users");
  const result = await listAdminUsers({
    search,
  });

  return (
    <ProtectedShell
      title={t("title")}
      description={t("description")}
      actions={
        <form className="flex w-full gap-2 sm:w-auto">
          <Input
            name="search"
            defaultValue={search}
            placeholder={t("searchPlaceholder")}
            className="sm:w-64"
          />
          <Button type="submit" variant="outline">
            {t("search")}
          </Button>
        </form>
      }
    >
      <div className="space-y-4">
        <p className="text-muted-foreground text-sm">
          {t("resultCount", { total: result.total })}
        </p>
        <AdminUsersTable
          locale={appLocale}
          users={result.rows}
          copy={{
            email: t("table.email"),
            role: t("table.role"),
            status: t("table.status"),
            subscription: t("table.subscription"),
            credits: t("table.credits"),
            createdAt: t("table.createdAt"),
            verified: t("table.verified"),
            unverified: t("table.unverified"),
            banned: t("table.banned"),
            active: t("table.active"),
            noSubscription: t("table.noSubscription"),
            saveRole: t("table.saveRole"),
            ban: t("table.ban"),
            unban: t("table.unban"),
            banReasonPlaceholder: t("table.banReasonPlaceholder"),
            empty: t("table.empty"),
          }}
        />
      </div>
    </ProtectedShell>
  );
}
