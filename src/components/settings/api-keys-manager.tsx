"use client";

import { useActionState } from "react";

import {
  createApiKeyAction,
  initialCreateApiKeyState,
} from "@/actions/create-api-key";
import { deleteApiKeyAction } from "@/actions/delete-api-key";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AppLocale } from "@/routes";

export interface ApiKeyListItem {
  id: string;
  name: string | null;
  start: string | null;
  prefix: string | null;
  enabled: boolean;
  createdAt: string;
  expiresAt: string | null;
  lastRequest: string | null;
}

interface ApiKeysManagerCopy {
  createTitle: string;
  createDescription: string;
  nameLabel: string;
  namePlaceholder: string;
  createButton: string;
  creatingButton: string;
  createdKeyTitle: string;
  createdKeyDescription: string;
  listTitle: string;
  listDescription: string;
  empty: string;
  active: string;
  disabled: string;
  expiresAt: string;
  neverExpires: string;
  lastRequest: string;
  neverUsed: string;
  delete: string;
  errorPrefix: string;
}

interface ApiKeysManagerProps {
  locale: AppLocale;
  apiKeys: ApiKeyListItem[];
  copy: ApiKeysManagerCopy;
}

function maskApiKey(apiKey: ApiKeyListItem) {
  const visibleStart = apiKey.start ?? apiKey.prefix ?? "lk_";

  return `${visibleStart}${"*".repeat(16)}`;
}

function formatDate(locale: AppLocale, value: string | null) {
  if (!value) return null;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function ApiKeysManager({ locale, apiKeys, copy }: ApiKeysManagerProps) {
  const [state, formAction, isPending] = useActionState(
    createApiKeyAction,
    initialCreateApiKeyState,
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>{copy.createTitle}</CardTitle>
          <CardDescription>{copy.createDescription}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <form action={formAction} className="space-y-4">
            <input type="hidden" name="locale" value={locale} />
            <div className="space-y-2">
              <Label htmlFor="api-key-name">{copy.nameLabel}</Label>
              <Input
                id="api-key-name"
                name="name"
                placeholder={copy.namePlaceholder}
                required
              />
            </div>
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? copy.creatingButton : copy.createButton}
            </Button>
          </form>

          {state.status === "success" && state.key ? (
            <div className="border-border bg-muted rounded-md border p-4">
              <p className="text-sm font-medium">{copy.createdKeyTitle}</p>
              <p className="text-muted-foreground mt-1 text-xs leading-5">
                {copy.createdKeyDescription}
              </p>
              <code className="bg-background mt-3 block overflow-x-auto rounded-md px-3 py-2 text-xs">
                {state.key}
              </code>
            </div>
          ) : null}

          {state.status === "error" ? (
            <p className="text-destructive text-sm">
              {copy.errorPrefix}
              {state.message}
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{copy.listTitle}</CardTitle>
          <CardDescription>{copy.listDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          {apiKeys.length === 0 ? (
            <p className="text-muted-foreground text-sm">{copy.empty}</p>
          ) : (
            <div className="divide-border divide-y">
              {apiKeys.map((apiKey) => (
                <div
                  key={apiKey.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">
                        {apiKey.name ?? apiKey.id}
                      </span>
                      <Badge variant={apiKey.enabled ? "secondary" : "outline"}>
                        {apiKey.enabled ? copy.active : copy.disabled}
                      </Badge>
                    </div>
                    <code className="text-muted-foreground block text-xs">
                      {maskApiKey(apiKey)}
                    </code>
                    <p className="text-muted-foreground text-xs">
                      {copy.expiresAt}:{" "}
                      {formatDate(locale, apiKey.expiresAt) ??
                        copy.neverExpires}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {copy.lastRequest}:{" "}
                      {formatDate(locale, apiKey.lastRequest) ?? copy.neverUsed}
                    </p>
                  </div>
                  <form action={deleteApiKeyAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="keyId" value={apiKey.id} />
                    <Button type="submit" variant="destructive" size="sm">
                      {copy.delete}
                    </Button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
