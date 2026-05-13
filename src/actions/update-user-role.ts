"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { updateUserRole as updateUserRoleRecord } from "@/db/queries/admin-users";
import { userRoleEnum } from "@/db/schema";
import { requireAdminSession } from "@/lib/auth-session";
import { LocaleRoutes, Routes, withLocale } from "@/routes";

const updateUserRoleSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(userRoleEnum.enumValues),
  locale: z.enum(LocaleRoutes.Locales),
});

export async function updateUserRoleAction(formData: FormData) {
  const session = await requireAdminSession();
  const input = updateUserRoleSchema.parse({
    userId: formData.get("userId"),
    role: formData.get("role"),
    locale: formData.get("locale"),
  });

  // 防止管理员误操作把自己降级，避免当前后台会话立即失去管理入口。
  if (input.userId === session.user.id && input.role !== "admin") {
    throw new Error("ADMIN_CANNOT_DOWNGRADE_SELF");
  }

  await updateUserRoleRecord({
    userId: input.userId,
    role: input.role,
  });

  revalidatePath(withLocale(input.locale, Routes.AdminUsers));
}
