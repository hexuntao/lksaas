# MkSaaS 终态复刻目标

## 项目总目标

将当前几乎为空的仓库构建为一个结构级高保真参考 MkSaaS 的生产级 SaaS 模板。目标不是复制 MkSaaS 私有源码，而是在公开文档和本仓库《MkSaaS 高保真复刻终态落地方案》的约束内，落地同类工程骨架、模块边界和 SaaS 能力系统。

## 终态范围

- Next.js 16、React、TypeScript strict、Tailwind CSS 4 应用基座。
- Base UI 作为底层 headless primitive，保持 shadcn/ui 风格的 `@/components/ui/*` 抽象。
- Fumadocs + MDX 内容系统，覆盖 Docs、Blog、Pages、Changelog。
- next-intl 国际化体系，支持中文和英文，并保留 locale prefix。
- Better Auth、Drizzle + PostgreSQL、Stripe、Credits、API Keys、用户管理、邮件、Newsletter、存储、通知、验证码、统计、Crisp、Trigger.dev jobs。
- Mastra AI Agent 预留层，默认关闭，不接入 MkSaaS 官方 AI provider runtime。
- Vercel、Docker、Cloudflare 部署准备，完整 `env.example` 和 `README.md`。

## 非目标

- 不复制 MkSaaS 私有仓库源码、商业素材、Logo、图片和落地页文案。
- 不声称源码级 100% 一致。
- 不引入 Radix UI runtime。
- 不默认开启 AI。
- 不实现 MkSaaS 官方 AI 文本、图像或聊天功能。
- 不将项目改造成 Turborepo 或多 app 结构，除非后续任务明确需要。

## 技术栈

- Framework：Next.js 16、React、TypeScript strict。
- Package Manager：pnpm。
- UI：Tailwind CSS 4、Base UI、shadcn/ui 风格组件抽象、lucide-react、class-variance-authority、clsx、tailwind-merge。
- Content：Fumadocs、MDX、`content/docs`、`content/blog`、`content/pages`、`content/changelog`。
- Auth：Better Auth、Email/password、GitHub OAuth、Google OAuth、Session、Role、API Key plugin。
- Database：PostgreSQL、Drizzle ORM、Drizzle Kit。
- Payment：Stripe Checkout、Customer Portal、Webhooks。
- Jobs：Trigger.dev。
- Email：Resend、React Email。
- Newsletter：Resend provider，Beehiiv provider 预留。
- Storage：S3-compatible storage，Cloudflare R2 优先。
- Analytics：Vercel Analytics、Speed Insights、Google Analytics、Umami、Plausible、OpenPanel 预留。
- Captcha：Cloudflare Turnstile。
- Chatbox：Crisp。
- AI：Mastra adapter/provider/runtime boundary，默认关闭。
- Validation：Zod 4。
- State：Zustand。
- i18n：next-intl。

## 目录结构目标

目标根结构保持单 Next.js 应用：

```txt
content/
messages/
public/
src/actions/
src/analytics/
src/app/
src/assets/
src/components/
src/config/
src/db/
src/hooks/
src/i18n/
src/lib/
src/mail/
src/newsletter/
src/payment/
src/storage/
src/notifications/
src/jobs/
src/ai/
src/stores/
src/styles/
src/types/
drizzle/
drizzle.config.ts
next.config.ts
source.config.ts
components.json
Dockerfile
env.example
package.json
tsconfig.json
README.md
```

## 模块边界

- `src/routes.ts` 是唯一业务路径常量来源。
- `src/config/website.tsx` 只存放不依赖语言环境的基础配置。
- 展示型配置通过 `navbar-config.tsx`、`footer-config.tsx`、`sidebar-config.tsx`、`avatar-config.tsx`、`social-config.tsx`、`price-config.tsx`、`credits-config.tsx` 组合 i18n key。
- 页面只能消费 `@/components/ui`、`@/components/blocks` 和对应业务组件。
- Base UI 只能封装在 `src/components/ui/*` 内部，业务层和页面层不能直接导入。
- provider SDK 只能存在于对应模块的 provider 层，不能散落到页面、UI 组件或 server action。
- 数据库查询集中在 `src/db/queries` 或模块服务层，不能写在 UI 组件中。
- AI 只存在于 `src/ai` 和 `/api/ai` 的安全占位中，默认关闭。

## 执行规则

- 每个任务开始时更新 `state.yaml` 当前任务状态为 `active`。
- 每个任务必须生成 receipt，并记录修改文件、验证命令、验证结果、阻塞说明和提交结果。
- 所有 GoalBuddy 任务描述、状态、执行记录、验收记录、阻塞说明和提交信息使用中文。
- 所有新增关键逻辑写中文注释。
- 优先最小可验证改动，不生成玩具实现。
- 缺少真实密钥、数据库、第三方账号时使用 `env.example` 和安全占位继续推进，不伪造真实执行。

## 验证规则

- 默认验证命令：`pnpm format`、`pnpm typecheck`、`pnpm lint`、`pnpm build`。
- 初始化前没有 `package.json` 时，文档任务使用可用的文件一致性检查、GoalBuddy doctor、`git diff --check`。
- 业务逻辑、provider、db、server action、工具函数变化后必须执行相关脚本。
- 验证失败必须尝试修复；外部环境阻塞必须在 receipt 和 state 中记录。
- 不允许伪造验证结果。

## Git 提交规则

- 每个任务完成后执行 `git status --short` 和 `git diff --stat`。
- 每个任务完成后提交，提交信息使用中文 Conventional Commit。
- 如果无法提交，必须记录真实原因，并继续后续可推进任务。
- Git 提交对象无法在同一提交内自包含最终 commit hash；receipt 与 state 会记录已知提交结果，必要时由后续状态更新补录。

## 完成标准

- 结构验收：目录、App Router 分组、config、content、messages、components、routes、middleware、Fumadocs 均符合方案。
- 功能验收：营销站、Docs、Blog、Legal、Changelog、Auth、Dashboard、Settings、Admin、API Keys、Payment、Credits、Newsletter、Storage、Notification、Captcha、Analytics、Chatbox、Jobs 均有可验证实现或安全占位。
- 替换验收：无 Radix UI runtime，Base UI 只在 UI 抽象层内部使用，AI 默认关闭且只保留 Mastra 接缝。
- 部署验收：Vercel、Docker、Cloudflare 说明齐全，`env.example`、Drizzle migration 说明、Stripe webhook 说明完整。
