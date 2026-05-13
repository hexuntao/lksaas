# 架构决策记录

## ADR-001：保持单 Next.js 应用结构

- 状态：已采纳。
- 决策：当前项目不初始化为 Turborepo 或多 app monorepo。
- 原因：方案文档明确要求根目录保持 MkSaaS 风格单 Next.js 应用结构。
- 影响：所有应用代码位于 `src/`，后续 worker 或 cloudflare 变体仅作为说明或预留接缝。

## ADR-002：手动维护 GoalBuddy 等价文件

- 状态：已采纳。
- 决策：在 `docs/goals/mksaas-final-replica` 手动维护 `goal.md`、`state.yaml`、notes 和 receipts。
- 原因：`goalbuddy` 命令可用，但 Codex 原生 `/goal` runtime 未启用；用户明确要求不要等待重新执行 `/goal`。
- 影响：每个任务继续按 GoalBuddy 文件协议记录状态、验收和阻塞。

## ADR-003：Base UI 只隐藏在 UI 抽象层内部

- 状态：已采纳。
- 决策：Base UI 只能在 `src/components/ui/*` 内部导入。
- 原因：保持 shadcn/ui 风格对外 API，不让业务层绑定底层 primitive。
- 影响：页面和业务组件只能使用 `@/components/ui`、`@/components/blocks` 和业务组件目录。

## ADR-004：AI 默认关闭，只预留 Mastra 接缝

- 状态：已采纳。
- 决策：不接入 OpenAI、FAL、Fireworks、Replicate、Gemini、DeepSeek、OpenRouter 等 MkSaaS 官方 AI provider runtime。
- 原因：方案明确禁止复刻 MkSaaS 官方 AI 功能。
- 影响：`websiteConfig.ai.enableAI` 默认为 `false`，`/api/ai` 只能返回安全占位或委托 Mastra provider。

## ADR-005：外部服务采用懒初始化

- 状态：已采纳。
- 决策：数据库、邮件、支付、存储、通知等外部 SDK 不在模块顶层创建真实客户端。
- 原因：Next.js 16 构建期可能求值模块；缺少运行时 env 时不能让构建崩溃。
- 影响：后续 provider 使用 getter 或函数内初始化，并在缺少 env 时返回明确错误。
