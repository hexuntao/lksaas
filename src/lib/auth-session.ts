import { headers } from "next/headers";

import { websiteConfig } from "@/config/website";
import { getAuth } from "@/lib/auth";

export async function getCurrentSession() {
  return getAuth().api.getSession({
    headers: await headers(),
  });
}

export async function requireUserSession() {
  const session = await getCurrentSession();

  if (!session?.user) {
    throw new Error("USER_SESSION_REQUIRED");
  }

  return session;
}

export async function requireAdminSession() {
  const session = await requireUserSession();

  // middleware 只能做乐观流量保护，后台页面和 action 必须在服务端复验真实角色。
  if (
    !session?.user ||
    session.user.role !== websiteConfig.auth.roles.adminRole
  ) {
    throw new Error("ADMIN_SESSION_REQUIRED");
  }

  return session;
}
