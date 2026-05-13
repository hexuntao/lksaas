# TASK-011 Receipt：建立后台用户管理基础

## 任务目标

建立后台用户管理页面、服务端查询边界、角色修改和 ban/unban server action，并补齐管理员服务端权限复验。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `src/lib/auth-session.ts`
- `src/db/queries/admin-users.ts`
- `src/db/queries/index.ts`
- `src/actions/update-user-role.ts`
- `src/actions/update-user-ban.ts`
- `src/components/dashboard/admin-users-table.tsx`
- `src/components/dashboard/protected-shell.tsx`
- `src/app/[locale]/(protected)/layout.tsx`
- `src/app/[locale]/(protected)/admin/users/page.tsx`
- `messages/en.json`
- `messages/zh.json`
- `src/middleware.ts`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-010.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-011.md`

## 关键实现说明

- 引入 `zod` 作为项目级校验依赖，server action 使用 Zod 解析表单输入。
- 创建 `src/lib/auth-session.ts`，封装当前 session 读取和管理员权限复验。
- 创建 `src/db/queries/admin-users.ts`，后台用户列表、搜索、角色更新、ban/unban 都通过查询层访问数据库。
- 创建 `/[locale]/admin/users` 动态后台页面，展示用户邮箱、角色、邮箱验证状态、封禁状态、订阅状态、积分余额和创建时间。
- 创建角色修改与封禁/解封 server action，并阻止管理员降级自己或封禁自己。
- 调整 middleware 的 admin guard：middleware 只使用轻量 cookie 做乐观拦截，真实管理员权限在页面和 action 中通过 Better Auth session 复验。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过，最终无新增格式化改动。
- `pnpm typecheck`：通过，`fumadocs-mdx` 生成文件后 `tsc --noEmit` 无错误。
- `pnpm lint`：通过。
- `pnpm build`：通过，生产构建新增 `/[locale]/admin/users` 动态页面。

## 阻塞说明

无代码阻塞。用户管理页面和 action 需要真实 `DATABASE_URL`、Better Auth secret 与管理员账号才能在运行时执行真实数据操作。

## commit hash

5babe1f
