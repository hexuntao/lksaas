"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

import { getAuth } from "@/lib/auth";
import { requireUserSession } from "@/lib/auth-session";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const deleteApiKeySchema = z.object({
  keyId: z.string().min(1),
  locale: z.enum(LocaleRoutes.Locales),
});

export async function deleteApiKeyAction(formData: FormData) {
  await requireUserSession();

  const input = deleteApiKeySchema.parse({
    keyId: formData.get("keyId"),
    locale: formData.get("locale"),
  });

  await getAuth().api.deleteApiKey({
    headers: await headers(),
    body: {
      keyId: input.keyId,
    },
  });

  revalidatePath(withLocale(input.locale, Routes.ApiKeys));
}
