# TASK-008 Receipt：增加 Mastra AI 预留接入层

## 任务目标

建立 AI 目录和 `/api/ai` 安全占位，默认关闭 AI，只预留 Mastra provider 接缝，不接入 MkSaaS 官方 AI provider。

## 修改文件

- `src/ai/index.ts`
- `src/ai/types.ts`
- `src/ai/provider/mastra.ts`
- `src/ai/provider/index.ts`
- `src/ai/agents/README.md`
- `src/ai/tools/README.md`
- `src/ai/workflows/README.md`
- `src/ai/runtime/README.md`
- `src/app/api/ai/route.ts`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-007.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-008.md`

## 关键实现说明

- 创建 AI 请求、响应、provider 类型。
- 创建 Mastra provider 接缝，采用懒读取 env 的方式，不在模块顶层初始化外部 SDK。
- 创建 `handleAiRequest()`，当 `websiteConfig.ai.enableAI` 为 `false` 时返回安全关闭响应。
- 创建 `/api/ai`，GET 返回启用状态，POST 在 AI 关闭时返回 503 安全占位。
- 创建 agents、tools、workflows、runtime README，明确禁止默认接入 MkSaaS 官方 AI provider runtime。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：通过。
- `pnpm lint`：通过。
- `pnpm build`：通过，构建结果包含 `/api/ai` 动态路由。

## 阻塞说明

- 无阻塞。
- 已知警告：Next 16 仍提示 `middleware.ts` 文件约定已弃用；该警告来自 TASK-004 的硬性文件要求。

## commit hash

`dc8baba`
