# TASK-012 Receipt：建立 API Keys 管理基础

## 任务目标

建立用户 API Key 设置页、创建后只展示一次完整密钥、masked key 列表、删除 action 和 `/api/test/apikey` 验证接口。

## 修改文件

- `src/lib/auth-session.ts`
- `src/actions/create-api-key.ts`
- `src/actions/delete-api-key.ts`
- `src/components/settings/api-keys-manager.tsx`
- `src/app/[locale]/(protected)/settings/api-keys/page.tsx`
- `src/app/api/test/apikey/route.ts`
- `messages/en.json`
- `messages/zh.json`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-011.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-012.md`

## 关键实现说明

- 扩展 `auth-session`，增加普通登录用户 session 复验入口。
- `create-api-key` server action 通过 Better Auth API Key 插件创建密钥，完整 key 只返回到当前客户端 action state。
- `delete-api-key` server action 通过 Better Auth API Key 插件删除密钥，不在页面或组件中直接访问数据库。
- `/[locale]/settings/api-keys` 动态页面读取当前用户 API Key 列表，只向客户端传递脱敏展示字段。
- `ApiKeysManager` 展示创建表单、一次性完整 key 提示、masked key 列表和删除入口。
- `/api/test/apikey` 使用 `x-api-key` header 调用 Better Auth `verifyApiKey`，只返回验证结果和非敏感标识。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：通过，`fumadocs-mdx` 生成文件后 `tsc --noEmit` 无错误。
- `pnpm lint`：通过。
- `pnpm build`：通过，生产构建新增 `/[locale]/settings/api-keys` 和 `/api/test/apikey`。

## 阻塞说明

无代码阻塞。运行时创建、删除和验证 API Key 需要真实 `DATABASE_URL`、Better Auth secret 和登录会话。

## commit hash

3809fc8
