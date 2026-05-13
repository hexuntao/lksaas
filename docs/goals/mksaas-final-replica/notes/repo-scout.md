# TASK-001 仓库侦察记录

## 仓库事实

- 当前路径：`/Users/tao/work/develop/lksaas`。
- 当前分支：`main`。
- 当前仓库几乎为空。
- 已存在的可靠输入只有：`docs/MkSaaS 高保真复刻 - 终态落地方案.md`。
- 当前不存在 `package.json`、`pnpm-lock.yaml`、`src/`、`components.json`、`next.config.ts`、`tsconfig.json`、`middleware.ts`、`routes.ts`、`env.example`、`README.md`、`content/`、`messages/`。

## 方案文档读取结果

已读取《MkSaaS 高保真复刻终态落地方案》全文。关键约束如下：

- 根目录保持单 Next.js 应用结构，不默认改成 Turborepo。
- 复刻工程结构、模块边界和公开文档级产品能力，不复制私有源码或商业素材。
- 技术栈固定为 Next.js 16、React 19、TypeScript strict、Tailwind CSS 4、Base UI、Fumadocs、next-intl、Better Auth、Drizzle、Stripe、Trigger.dev 等。
- Base UI 替换只能发生在 `src/components/ui/*` 内部，页面和业务组件不能直接导入 Base UI。
- AI 不复刻 MkSaaS 官方能力，只保留 Mastra provider/runtime 接缝，默认关闭。
- 所有 SaaS 能力必须 provider 化，不能写死在页面或 action 中。

## GoalBuddy 可用性

- `goalbuddy` 命令可用。
- `goalbuddy check-update --json` 显示当前版本 `0.3.0`，最新版本 `0.3.5`。
- `goalbuddy doctor --target codex --goal-ready` 显示 Codex 原生 `/goal` runtime 未启用，GoalBuddy agents 未安装。
- 因用户明确要求不要等待 `/goal`，本项目继续手动维护等价 GoalBuddy 文件。

## 下一步初始化策略

1. 先完成文档化任务状态初始化并提交。
2. 初始化 Next.js 16 + TypeScript strict + Tailwind CSS 4 工程基座。
3. 避免使用 `create-next-app` 覆盖既有文档输入；采用显式文件创建和依赖声明。
4. 先建立可构建的最小生产级应用，再逐步补齐 MkSaaS 风格目录、config、i18n、content、UI、AI 预留层。
