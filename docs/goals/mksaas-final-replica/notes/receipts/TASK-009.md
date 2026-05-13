# TASK-009 Receipt：建立 Drizzle PostgreSQL 数据库基础

## 任务目标

建立 Drizzle + PostgreSQL 数据库基础，创建核心 schema、懒初始化数据库连接、seed 入口、基础查询 helper 和 Drizzle Kit 配置。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `drizzle.config.ts`
- `src/db/index.ts`
- `src/db/schema.ts`
- `src/db/seed.ts`
- `src/db/queries/index.ts`
- `src/db/queries/users.ts`
- `src/db/queries/credits.ts`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-009.md`

## 关键实现说明

- 引入 `drizzle-orm`、`postgres`、`drizzle-kit`，并补齐 `db:generate`、`db:migrate`、`db:push`、`db:studio` 脚本。
- 创建 PostgreSQL schema，覆盖 Better Auth 核心表和业务表：订阅、支付、价格计划、积分余额、积分流水、积分包购买、Newsletter 订阅、文件、通知日志、联系消息。
- `src/db/index.ts` 使用懒初始化数据库连接，避免构建阶段或未配置 `DATABASE_URL` 时提前触发外部连接。
- 基础查询逻辑放入 `src/db/queries`，页面和组件后续不得直接散落数据库访问。
- `src/db/seed.ts` 只提供安全 seed 入口，不伪造真实生产数据。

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
- `pnpm build`：通过，生产构建完成；仍存在 Next 16 对 `middleware.ts` 文件约定的弃用提示，因当前任务要求保留 `src/middleware.ts`，记录为既有兼容警告。

## 阻塞说明

无外部阻塞。当前任务未运行数据库迁移，因为本地没有真实 `DATABASE_URL`，且任务范围是建立 schema 与连接基础。

## commit hash

67416ef
