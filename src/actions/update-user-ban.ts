"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { setUserBanStatus } from "@/db/queries/admin-users";
import { requireAdminSession } from "@/lib/auth-session";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const updateUserBanSchema = z.object({
  userId: z.string().min(1),
  banned: z.enum(["true", "false"]).transform((value) => value === "true"),
  banReason: z.string().max(280).optional(),
  locale: z.enum(LocaleRoutes.Locales),
});

export async function updateUserBanAction(formData: FormData) {
  const session = await requireAdminSession();
  const input = updateUserBanSchema.parse({
    userId: formData.get("userId"),
    banned: formData.get("banned"),
    banReason: formData.get("banReason") || undefined,
    locale: formData.get("locale"),
  });

  // 封禁操作必须拒绝自封，避免后台只剩当前管理员时被锁死。
  if (input.userId === session.user.id && input.banned) {
    throw new Error("ADMIN_CANNOT_BAN_SELF");
  }

  await setUserBanStatus({
    userId: input.userId,
    banned: input.banned,
    banReason: input.banReason,
  });

  revalidatePath(withLocale(input.locale, Routes.AdminUsers));
}
