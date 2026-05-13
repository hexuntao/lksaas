# TASK-010 Receipt：建立 Better Auth 身份验证基础

## 任务目标

建立 Better Auth 服务端配置、Next.js Route Handler、客户端 helper、认证页面骨架和 API Key 插件接入边界。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `src/db/schema.ts`
- `src/lib/auth.ts`
- `src/lib/auth-client.ts`
- `src/app/api/auth/[...all]/route.ts`
- `src/app/auth/auth-page-utils.ts`
- `src/app/auth/sign-in/page.tsx`
- `src/app/auth/sign-up/page.tsx`
- `src/app/auth/forgot-password/page.tsx`
- `src/app/auth/reset-password/page.tsx`
- `src/app/auth/verify-email/page.tsx`
- `src/components/auth/auth-page-shell.tsx`
- `src/components/auth/auth-action-card.tsx`
- `messages/en.json`
- `messages/zh.json`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-009.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-010.md`

## 关键实现说明

- 引入 `better-auth` 与 `@better-auth/api-key`，建立 Better Auth 服务端配置。
- `src/lib/auth.ts` 使用懒初始化，只有请求认证 API 时才创建 auth 实例，避免构建阶段访问未配置数据库。
- Better Auth Drizzle adapter 使用 `apikey -> api_key` 映射，数据库物理表保持项目 `api_key` 命名，同时兼容 API Key 插件字段。
- 创建 `src/lib/auth-client.ts`，集中暴露客户端认证 helper，并接入 admin client 与 API Key client。
- 创建 `/api/auth/[...all]` Route Handler，统一承接 Better Auth 的 GET/POST/PATCH/PUT/DELETE 请求。
- 创建登录、注册、忘记密码、重置密码、验证邮箱页面；页面文案来自 `messages`，认证交互走 `authClient`，不在页面写 provider SDK。
- OAuth provider 仅在对应 env 存在时启用；邮件发送当前只调用认证邮件边界，真实 Resend/React Email provider 留给后续 mail 任务接入。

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
- `pnpm build`：通过，生产构建包含 `/api/auth/[...all]` 与 5 个认证页面。

## 阻塞说明

无代码阻塞。真实 GitHub/Google OAuth、邮件发送与数据库运行需要在部署环境提供 env 和 PostgreSQL 连接，当前任务只建立可构建的生产级接入边界。

## commit hash

db8cc87
