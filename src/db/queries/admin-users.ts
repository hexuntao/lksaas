import { count, desc, eq, ilike, or } from "drizzle-orm";

import { getDb } from "@/db";
import { creditBalance, subscription, user, userRoleEnum } from "@/db/schema";

export const ADMIN_USERS_PAGE_SIZE = 20;

export type UserRole = (typeof userRoleEnum.enumValues)[number];

export interface ListAdminUsersInput {
  search?: string;
  page?: number;
  pageSize?: number;
}

export async function listAdminUsers(input: ListAdminUsersInput = {}) {
  const db = getDb();
  const pageSize = input.pageSize ?? ADMIN_USERS_PAGE_SIZE;
  const page = input.page ?? 1;
  const search = input.search?.trim();
  const where = search
    ? or(ilike(user.email, `%${search}%`), ilike(user.name, `%${search}%`))
    : undefined;

  // 后台用户列表只返回展示所需字段，避免把认证表敏感列泄漏到组件层。
  const rows = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image,
      role: user.role,
      banned: user.banned,
      banReason: user.banReason,
      banExpires: user.banExpires,
      createdAt: user.createdAt,
      subscriptionStatus: subscription.status,
      credits: creditBalance.balance,
    })
    .from(user)
    .leftJoin(subscription, eq(subscription.userId, user.id))
    .leftJoin(creditBalance, eq(creditBalance.userId, user.id))
    .where(where)
    .orderBy(desc(user.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const [total] = await db
    .select({
      value: count(),
    })
    .from(user)
    .where(where);

  return {
    rows,
    total: total?.value ?? 0,
    page,
    pageSize,
  };
}

export async function updateUserRole(input: {
  userId: string;
  role: UserRole;
}) {
  const db = getDb();

  await db
    .update(user)
    .set({
      role: input.role,
      updatedAt: new Date(),
    })
    .where(eq(user.id, input.userId));
}

export async function setUserBanStatus(input: {
  userId: string;
  banned: boolean;
  banReason?: string | null;
}) {
  const db = getDb();

  await db
    .update(user)
    .set({
      banned: input.banned,
      banReason: input.banned ? (input.banReason ?? null) : null,
      banExpires: null,
      updatedAt: new Date(),
    })
    .where(eq(user.id, input.userId));
}
