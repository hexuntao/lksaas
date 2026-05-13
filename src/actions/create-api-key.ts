"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";

import { getAuth } from "@/lib/auth";
import { requireUserSession } from "@/lib/auth-session";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const createApiKeySchema = z.object({
  name: z.string().trim().min(1).max(64),
  locale: z.enum(LocaleRoutes.Locales),
});

export interface CreateApiKeyState {
  status: "idle" | "success" | "error";
  message?: string;
  key?: string;
  keyId?: string;
}

export const initialCreateApiKeyState: CreateApiKeyState = {
  status: "idle",
};

export async function createApiKeyAction(
  _state: CreateApiKeyState,
  formData: FormData,
): Promise<CreateApiKeyState> {
  try {
    await requireUserSession();

    const input = createApiKeySchema.parse({
      name: formData.get("name"),
      locale: formData.get("locale"),
    });

    const created = await getAuth().api.createApiKey({
      headers: await headers(),
      body: {
        name: input.name,
        prefix: "lk_",
      },
    });

    revalidatePath(withLocale(input.locale, Routes.ApiKeys));

    return {
      status: "success",
      key: created.key,
      keyId: created.id,
    };
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "CREATE_API_KEY_FAILED",
    };
  }
}
