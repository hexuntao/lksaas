
#  MkSaaS 高保真复刻终态落地方案

## 1. 产品定位

最终产品不是“另一个随便拼出来的 SaaS Starter”，而是一个**结构级复刻 MkSaaS 的生产级 SaaS 模板**。

目标是做出一个可以直接启动商业 SaaS 项目的模板，包含：

* 营销官网
* 多语言
* 文档站
* 博客
* 法律页面
* 更新日志
* 登录注册
* 用户中心
* 管理后台
* 用户管理
* API Key 管理
* Stripe 支付
* 订阅与一次性支付
* Credits 积分系统
* 邮件
* Newsletter
* 文件存储
* 通知
* 验证码
* 统计分析
* Crisp 聊天框
* 定时任务
* Vercel / Docker / Cloudflare 部署
* Base UI 替换 Radix UI
* Mastra AI Agent 预留层

MkSaaS 官方项目结构基于 Next.js App Router，核心目录包括 `src/actions`、`src/analytics`、`src/app`、`src/components`、`src/config`、`src/db`、`src/i18n`、`src/mail`、`src/payment`、`src/storage`、`src/notifications`、`content`、`messages`、`middleware.ts`、`routes.ts`、`drizzle.config.ts`、`next.config.ts`、`source.config.ts` 等；这些是本方案必须保持的结构基础。([MkSaaS][1])

---

## 2. 复刻边界

### 必须复刻的部分

必须复刻的是 MkSaaS 暴露在公开文档中的**工程结构和产品能力**：

* 根目录结构
* `src/app` 路由分组
* `src/config` 配置拆分
* `content` 内容体系
* `messages` 多语言文案体系
* `src/components/ui -> blocks -> pages` 组件层级
* Fumadocs 文档系统
* Blog / Docs / Pages / Changelog 内容模型
* Better Auth 身份系统
* Drizzle + PostgreSQL 数据库结构
* Stripe 支付与 webhook
* Credits 积分系统
* 邮件、订阅、存储、通知、验证码、统计、聊天框
* Vercel / Docker / Cloudflare 部署模型

### 不能复刻的部分

不能做这些：

* 不复制 MkSaaS 私有仓库源码
* 不复制它的商业 Logo、图片资产、落地页文案
* 不强行推断私有文件内部实现
* 不把 MkSaaS AI 功能原样复刻
* 不保留 Radix UI 作为底层运行依赖

MkSaaS 购买后会获得多个私有代码库，且 main / cloudflare / cloudflare-d1 分支分别对应 Vercel + Neon、Cloudflare Worker + Neon、Cloudflare Worker + D1 等部署形态；所以本项目只能做到公开文档级的高保真结构复刻，不能声称源码级 100% 一致。([MkSaaS][2])

---

## 3. 技术栈终态

最终技术栈固定为：

```txt
Framework:
  Next.js 16
  React 19
  TypeScript strict

UI:
  Tailwind CSS 4
  shadcn/ui 风格组件体系
  Base UI 作为底层 headless primitive
  Magic UI
  Animate UI
  Dice UI
  Tailark blocks
  lucide-react

Content:
  Fumadocs
  MDX
  content/docs
  content/blog
  content/pages
  content/changelog

Auth:
  Better Auth
  Email/password
  GitHub OAuth
  Google OAuth
  Session
  Role
  API Key plugin

Database:
  PostgreSQL
  Drizzle ORM
  Drizzle Kit
  Drizzle Studio

Payment:
  Stripe Checkout
  Stripe Customer Portal
  Stripe Webhooks
  Subscription
  One-time payment
  Credits purchase

Jobs:
  Trigger.dev 替换 Inngest / cron 类能力
  apps/worker 可选独立化，单体复刻时也保留 src/jobs 接口

Storage:
  S3-compatible storage
  Cloudflare R2 优先

Email:
  Resend
  React Email

Newsletter:
  Resend provider
  Beehiiv 可预留 provider

Analytics:
  Vercel Analytics
  Speed Insights
  Google Analytics
  Umami
  Plausible
  OpenPanel 可预留

Captcha:
  Cloudflare Turnstile

Chatbox:
  Crisp

AI:
  不实现 MkSaaS 官方 AI
  只预留 Mastra adapter/provider/runtime boundary

Validation:
  Zod 4

State:
  Zustand
  nuqs 可选用于 URL state

i18n:
  next-intl
```

MkSaaS 官方站点本身列出的能力包含 Next.js、Better Auth、Drizzle、Stripe、Shadcn UI、Tailwind CSS v4、Magic UI、Tailark、Resend、Fumadocs、next-intl 等；本方案只在 UI primitive 和 AI runtime 上做有意替换。([MkSaaS][3])

---

## 4. 最终目录结构

根目录保持 MkSaaS 风格，不改成 Turborepo 多 app 结构。除非你明确要把它包装进 LaunchBase monorepo，否则这个复刻项目本体应优先保持**单 Next.js 应用结构**。

```txt
.
├── content/
│   ├── blog/
│   ├── author/
│   ├── category/
│   ├── docs/
│   ├── pages/
│   └── changelog/
│
├── messages/
│   ├── en.json
│   └── zh.json
│
├── public/
│   ├── logo.png
│   ├── logo-dark.png
│   ├── og.png
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── actions/
│   ├── analytics/
│   ├── app/
│   ├── assets/
│   ├── components/
│   ├── config/
│   ├── db/
│   ├── hooks/
│   ├── i18n/
│   ├── lib/
│   ├── mail/
│   ├── newsletter/
│   ├── payment/
│   ├── storage/
│   ├── notifications/
│   ├── jobs/
│   ├── ai/
│   ├── stores/
│   ├── styles/
│   ├── types/
│   ├── middleware.ts
│   └── routes.ts
│
├── drizzle/
├── drizzle.config.ts
├── next.config.ts
├── source.config.ts
├── components.json
├── Dockerfile
├── env.example
├── package.json
├── tsconfig.json
└── README.md
```

新增的 `src/jobs` 和 `src/ai` 是允许的，但必须作为**扩展接缝**存在，不能破坏 MkSaaS 原有一级目录职责。

---

## 5. App Router 路由终态

```txt
src/app/
├── [locale]/
│   ├── layout.tsx
│   ├── page.tsx
│   │
│   ├── (marketing)/
│   │   ├── layout.tsx
│   │   ├── (home)/
│   │   │   └── page.tsx
│   │   ├── (pages)/
│   │   │   ├── about/
│   │   │   ├── pricing/
│   │   │   ├── contact/
│   │   │   └── changelog/
│   │   ├── (legal)/
│   │   │   ├── privacy-policy/
│   │   │   ├── terms-of-service/
│   │   │   └── refund-policy/
│   │   └── blog/
│   │       ├── page.tsx
│   │       ├── [slug]/
│   │       ├── author/[slug]/
│   │       └── category/[slug]/
│   │
│   ├── (protected)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   ├── settings/
│   │   │   ├── profile/
│   │   │   ├── billing/
│   │   │   ├── api-keys/
│   │   │   └── credits/
│   │   └── admin/
│   │       ├── users/
│   │       ├── payments/
│   │       ├── credits/
│   │       └── settings/
│   │
│   └── docs/
│       └── [[...slug]]/
│           ├── page.tsx
│           ├── layout.tsx
│           └── loading.tsx
│
├── auth/
│   ├── sign-in/
│   ├── sign-up/
│   ├── forgot-password/
│   ├── reset-password/
│   └── verify-email/
│
├── api/
│   ├── auth/[...all]/route.ts
│   ├── webhooks/stripe/route.ts
│   ├── test/apikey/route.ts
│   ├── upload/route.ts
│   ├── newsletter/route.ts
│   ├── contact/route.ts
│   ├── jobs/route.ts
│   └── ai/route.ts
│
├── layout.tsx
├── not-found.tsx
├── robots.ts
├── sitemap.ts
└── manifest.ts
```

`[locale]`、`(marketing)`、`(protected)`、`auth`、`docs`、`api`、`robots.ts`、`sitemap.ts`、`manifest.ts` 都要保留。MkSaaS 文档明确把这些视为 App Router 层的核心结构。([MkSaaS][1])

---

## 6. 配置系统终态

`src/config` 是整个模板的控制中心，不允许把配置散落到页面里。

```txt
src/config/
├── website.tsx
├── navbar-config.tsx
├── footer-config.tsx
├── sidebar-config.tsx
├── avatar-config.tsx
├── social-config.tsx
├── price-config.tsx
└── credits-config.tsx
```

### `website.tsx`

只放**不依赖语言环境**、服务端和客户端都可使用的基础配置。

包括：

```ts
export const websiteConfig = {
  metadata: {},
  features: {},
  auth: {},
  payment: {},
  price: {},
  credits: {},
  newsletter: {},
  email: {},
  storage: {},
  notification: {},
  analytics: {},
  captcha: {},
  chatbox: {},
  ai: {},
};
```

### 其他 config 文件

这些文件负责**带翻译的展示配置**，只能在客户端或可使用 `useTranslations` 的上下文中消费：

* `navbar-config.tsx`
* `footer-config.tsx`
* `sidebar-config.tsx`
* `avatar-config.tsx`
* `social-config.tsx`
* `price-config.tsx`
* `credits-config.tsx`

价格计划和积分套餐必须采用 MkSaaS 的拆分模式：`website.tsx` 定义基础数据，`price-config.tsx` 和 `credits-config.tsx` 负责注入翻译后的 name、description、features、limits 等展示字段。([MkSaaS][4])

---

## 7. Routes 与 Middleware

`src/routes.ts` 必须作为统一路由常量来源。

```ts
export const Routes = {
  Home: '/',
  Pricing: '/pricing',
  Blog: '/blog',
  Docs: '/docs',
  Dashboard: '/dashboard',
  Settings: '/settings',
  Billing: '/settings/billing',
  ApiKeys: '/settings/api-keys',
  Credits: '/settings/credits',
  Admin: '/admin',
  AdminUsers: '/admin/users',
  SignIn: '/auth/sign-in',
  SignUp: '/auth/sign-up',
} as const;
```

`src/middleware.ts` 负责：

* locale detection
* auth route redirect
* protected route guard
* admin route guard
* API route bypass
* SEO routes bypass
* docs/blog 静态内容访问

规则：

* 任何导航链接都不直接写字符串路径
* 所有 config 菜单都引用 `Routes`
* 角色控制写在 sidebar/avatar/admin 配置中
* middleware 做最终保护

---

## 8. 组件系统终态

```txt
src/components/
├── ui/
├── magicui/
├── animate-ui/
├── diceui/
├── tailark/
│   └── preview/
├── blocks/
├── auth/
├── blog/
├── dashboard/
├── docs/
├── layout/
├── shared/
└── settings/
```

### 组件分层规则

`ui` 是最低层组件抽象。

`magicui / animate-ui / diceui / tailark/preview` 是第三方组件来源或预览区。

`blocks` 是经过本项目产品化后的组合区。

`auth / blog / dashboard / docs / layout / settings` 是业务组件区。

页面只能消费：

* `@/components/ui`
* `@/components/blocks`
* 对应业务组件

页面不应该直接消费 `tailark/preview`。

MkSaaS 官方组件体系包含 Shadcn UI、Magic UI、Animate UI、Tailark 等组件生态，并强调组件按功能和用途组织。([MkSaaS][5])

---

## 9. Base UI 替换 Radix UI 方案

这里不能乱改。正确做法是：

**保持 `@/components/ui/*` 对外 API 不变，只替换内部 primitive 实现。**

例如业务组件继续这样用：

```tsx
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
```

但 `dialog.tsx` 内部不再使用 Radix Dialog，而是使用 Base UI Dialog。

优先替换组件：

```txt
accordion
alert-dialog
avatar
checkbox
collapsible
context-menu
dialog
dropdown-menu
hover-card
menubar
navigation-menu
popover
radio-group
scroll-area
select
separator
sheet
slider
switch
tabs
toast / sonner wrapper
tooltip
```

低风险保留自实现组件：

```txt
button
input
textarea
card
badge
table
skeleton
label
form wrapper
pagination
breadcrumb
```

规则：

* 不在业务层直接引入 Base UI
* 不在页面层直接引入 Base UI
* 不改变 `components.json` 的 shadcn 风格组织
* 不改变 className / variant / size API
* 不因为替换 Base UI 而重写 blocks
* 所有可访问性行为由 Base UI primitive 承担
* 所有样式继续由 Tailwind + CVA / cn 管理

---

## 10. 内容系统终态

```txt
content/
├── blog/
│   ├── hello-world.mdx
│   └── hello-world.zh.mdx
├── author/
│   ├── tao.mdx
│   └── tao.zh.mdx
├── category/
│   ├── product.mdx
│   └── product.zh.mdx
├── docs/
│   ├── meta.json
│   ├── meta.zh.json
│   ├── getting-started.mdx
│   ├── getting-started.zh.mdx
│   ├── configuration/
│   ├── auth/
│   ├── billing/
│   ├── credits/
│   ├── deployment/
│   └── customization/
├── pages/
│   ├── privacy-policy.mdx
│   ├── privacy-policy.zh.mdx
│   ├── terms-of-service.mdx
│   └── terms-of-service.zh.mdx
└── changelog/
    ├── 2026-05-13.mdx
    └── 2026-05-13.zh.mdx
```

MkSaaS 文档系统基于 Fumadocs，支持多语言内容、自定义组件、`content/docs`、`src/app/[locale]/docs/[[...slug]]`、`source.config.ts`、`meta.json` 和 `filename.zh.mdx` 这种多语言命名方式；这些要完整保留。([MkSaaS][6])

---

## 11. Fumadocs 集成

保留：

```txt
source.config.ts
src/lib/source.ts
src/lib/docs/
src/components/docs/
src/app/[locale]/docs/[[...slug]]
content/docs
```

文档组件必须支持：

* Callout
* Tabs
* Steps
* FileTree
* Cards
* CodeBlock
* DynamicCodeBlock
* YouTubeVideo
* LinkedCard
* PackageInstall
* FrameworkTabs

`src/components/docs/index.tsx` 是 MDX components 的统一出口。

---

## 12. Blog 系统

Blog 使用 `content/blog`，作者使用 `content/author`，分类使用 `content/category`。

支持：

* 多语言文章
* frontmatter
* slug
* author
* category
* tags
* cover image
* publishedAt
* updatedAt
* featured
* premium 预留
* RSS 预留
* sitemap 集成

页面结构：

```txt
/[locale]/blog
/[locale]/blog/[slug]
/[locale]/blog/category/[slug]
/[locale]/blog/author/[slug]
```

---

## 13. Pages / Legal / Changelog

`content/pages` 负责法律页面和内容型页面：

* Privacy Policy
* Terms of Service
* Refund Policy
* Cookie Policy
* About
* Contact 可用交互页，不一定放 MDX

`content/changelog` 负责更新日志。

页面结构：

```txt
/[locale]/privacy-policy
/[locale]/terms-of-service
/[locale]/refund-policy
/[locale]/changelog
```

---

## 14. 国际化终态

```txt
src/i18n/
├── messages.ts
├── navigation.ts
├── request.ts
└── routing.ts

messages/
├── en.json
└── zh.json
```

必须支持：

* locale prefix
* 默认语言
* `Link` / `redirect` / `useRouter` 的 localized wrapper
* config 文件内 `useTranslations`
* 邮件模板多语言
* Stripe Checkout locale
* Docs / Blog / Pages MDX 多语言
* metadata 多语言

禁止：

* 页面里硬编码中英文
* config 里直接写中文展示文案
* 多语言内容和业务配置混在一起

---

## 15. Metadata / SEO / Images

`src/lib/metadata.ts` 提供统一 `constructMetadata()`。

支持：

* title template
* description
* canonical
* Open Graph
* Twitter Card
* icons
* alternates languages
* robots
* sitemap
* manifest

图片配置统一来自 `websiteConfig.metadata.images`：

```ts
images: {
  ogImage: '/og.png',
  logoLight: '/logo.png',
  logoDark: '/logo-dark.png',
}
```

MkSaaS 图片系统强调 logo、dark logo、OG image、favicon 等资产通过 `website.tsx` 配置管理。([MkSaaS][7])

---

## 16. 字体与主题

```txt
src/assets/fonts/index.ts
src/styles/globals.css
```

主题采用 Tailwind CSS 4 + CSS variables。

规则：

* `:root` 定义 light tokens
* `.dark` 定义 dark tokens
* 使用 OKLCH 颜色变量
* 不做在线主题生成器
* 不做复杂主题市场
* 支持 light / dark / system
* `next-themes` 可用

---

## 17. 数据库终态

```txt
src/db/
├── index.ts
├── schema.ts
├── migrations/
├── seed.ts
└── queries/
```

核心表：

```txt
user
session
account
verification
api_key
subscription
payment
price_plan
credit_balance
credit_transaction
credit_package_purchase
newsletter_subscriber
file
notification_log
contact_message
```

Better Auth 相关表按 Better Auth 要求生成或对齐。

业务表独立维护，不污染 auth 核心表。

Drizzle 负责：

* schema
* migration
* query helper
* seed
* studio

MkSaaS 数据库文档使用 PostgreSQL + Drizzle，并通过 `drizzle.config.ts` 管理数据库配置；项目结构文档也把 `drizzle.config.ts` 和 `src/db` 作为核心组成。([MkSaaS][1])

---

## 18. Auth 终态

使用 Better Auth。

支持：

* Email/password
* GitHub OAuth
* Google OAuth
* Email verification
* Forgot password
* Reset password
* Session
* Role
* Admin / user
* Ban / unban
* Profile update
* Avatar update
* API Key plugin

文件结构：

```txt
src/lib/auth.ts
src/lib/auth-client.ts
src/app/api/auth/[...all]/route.ts
src/components/auth/
src/app/auth/
```

角色：

```txt
admin
user
```

用户管理支持 admin 用户查看、搜索、排序、筛选、封禁、解封、修改角色。MkSaaS 用户管理文档明确支持 `admin` 和 `user` 两类角色，并说明可以通过 Drizzle Studio 设置 admin。([MkSaaS][8])

---

## 19. API Keys 终态

入口：

```txt
/[locale]/settings/api-keys
```

能力：

* 创建 API Key
* 自定义名称
* 创建后只展示一次完整密钥
* 列表只展示 masked prefix
* 删除 API Key
* 服务端验证 API Key
* `/api/test/apikey` 开发测试接口
* 生产环境可关闭测试接口

MkSaaS API Keys 文档明确说明该模块集成 Better Auth API Key plugin，支持创建、列表、删除、验证，并且完整密钥只展示一次。([MkSaaS][9])

---

## 20. Payment 终态

```txt
src/payment/
├── index.ts
├── types.ts
├── provider/
│   ├── stripe.ts
│   └── index.ts
├── checkout.ts
├── customer-portal.ts
└── webhook.ts
```

Stripe 支持：

* subscription
* one-time payment
* checkout session
* customer portal
* webhook
* price plan mapping
* free plan
* lifetime plan 可预留
* billing settings page

Webhook 处理：

```txt
checkout.session.completed
customer.subscription.created
customer.subscription.updated
customer.subscription.deleted
invoice.payment_succeeded
invoice.payment_failed
```

支付成功后：

* 更新 subscription
* 记录 payment
* 发放 plan credits
* 发送 notification
* 发送 email
* 刷新用户 billing 状态

MkSaaS 官方站点说明支付能力包含 Stripe subscription、one-time payment、webhooks、billing management 和 credits system。([MkSaaS][3])

---

## 21. Credits 积分系统终态

Credits 是核心功能，不是附属功能。

配置：

```ts
credits: {
  enableCredits: true,
  enablePackagesForFreePlan: false,
  registerGiftCredits: {
    enable: true,
    credits: 100,
    expireDays: 30,
  },
  packages: {},
}
```

能力：

* 注册赠送 credits
* plan 附带 credits
* 单独购买 credits package
* credits expireDays
* credits transaction ledger
* consume credits
* refund credits
* admin 查看用户 credits
* 定时清理过期 credits
* 支付成功发放 credits
* 用户中心查看 credits 余额和流水

MkSaaS Credits 文档说明 credits 系统支持启用开关、免费用户是否可买包、注册赠送积分、积分套餐和过期规则。([MkSaaS][10])

---

## 22. Email 终态

```txt
src/mail/
├── index.ts
├── provider/
│   ├── resend.ts
│   └── index.ts
├── templates/
│   ├── verify-email.tsx
│   ├── forgot-password.tsx
│   ├── subscribe-newsletter.tsx
│   ├── contact-message.tsx
│   ├── payment-success.tsx
│   └── credits-added.tsx
└── i18n/
```

邮件必须支持：

* verify email
* forgot password
* newsletter subscribe
* contact message
* payment success
* credits added
* admin notification 可选

Provider 默认 Resend。

React Email 负责模板。

---

## 23. Newsletter 终态

```txt
src/newsletter/
├── index.ts
├── types.ts
├── provider/
│   ├── resend.ts
│   ├── beehiiv.ts
│   └── index.ts
└── actions.ts
```

能力：

* subscribe
* unsubscribe
* check status
* double opt-in 可预留
* contact form 集成
* footer newsletter form
* landing page newsletter form

默认启用 Resend provider，Beehiiv 作为可替换 provider 预留。

---

## 24. Storage 终态

```txt
src/storage/
├── index.ts
├── types.ts
├── provider/
│   ├── s3.ts
│   ├── r2.ts
│   └── index.ts
└── upload.ts
```

能力：

* generate upload URL
* upload file
* delete file
* get public URL
* file metadata record
* user avatar upload
* blog image / docs image / public image 管理预留

默认 Cloudflare R2，因为它兼容 S3，成本低，适合模板默认推荐。

---

## 25. Notification 终态

```txt
src/notifications/
├── index.ts
├── types.ts
├── provider/
│   ├── discord.ts
│   ├── feishu.ts
│   └── index.ts
└── templates/
```

能力：

* 支付成功通知
* 新用户注册通知
* 联系表单通知
* credits purchase 通知
* provider 可扩展

MkSaaS 通知文档说明支持用户完成支付时发送通知，目前支持 Discord 和飞书，并且可扩展更多通知渠道。([MkSaaS][11])

---

## 26. Captcha 终态

使用 Cloudflare Turnstile。

配置：

```ts
features: {
  enableTurnstileCaptcha: true,
}
```

环境变量：

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

接入位置：

* sign up
* sign in 可选
* forgot password 可选
* contact form
* newsletter subscribe 可选

MkSaaS 验证码文档明确使用 Cloudflare Turnstile，并通过 `NEXT_PUBLIC_TURNSTILE_SITE_KEY` 和 `TURNSTILE_SECRET_KEY` 配置。([MkSaaS][12])

---

## 27. Analytics 终态

```txt
src/analytics/
├── index.tsx
├── vercel.tsx
├── google.tsx
├── umami.tsx
├── plausible.tsx
└── openpanel.tsx
```

配置：

```ts
analytics: {
  vercel: true,
  speedInsights: true,
  googleAnalyticsId: '',
  umami: {},
  plausible: {},
  openpanel: {},
}
```

规则：

* analytics 组件只在 root layout 注入
* 不在页面里散落 script
* 所有 provider 受 `websiteConfig.analytics` 控制
* 默认不强依赖任何第三方统计

---

## 28. Chatbox 终态

使用 Crisp。

```txt
src/components/shared/crisp-chat.tsx
```

配置：

```ts
chatbox: {
  enableCrispChat: false,
  crispWebsiteId: '',
}
```

规则：

* 默认关闭
* 只在生产环境注入
* 只在 marketing / protected layout 注入
* docs 是否注入由配置控制

---

## 29. Jobs / 定时任务终态

这里不要复刻 MkSaaS 的 Inngest 思路，直接替换为 Trigger.dev。

```txt
src/jobs/
├── index.ts
├── trigger.ts
├── tasks/
│   ├── credits-expire.ts
│   ├── subscription-sync.ts
│   ├── newsletter-sync.ts
│   ├── sitemap-refresh.ts
│   └── notification-retry.ts
└── types.ts
```

如果保持单仓库单 app：

```txt
src/app/api/jobs/trigger/route.ts
```

如果后续放进 LaunchBase monorepo：

```txt
apps/web
apps/worker
```

但 MkSaaS 结构级复刻的当前终态，建议先保留 `src/jobs` 接口，不强行多 app 化。

---

## 30. AI / Mastra 预留终态

不复刻 MkSaaS 官方 AI 功能。

不实现：

* AI text generation 页面
* AI image generation 页面
* AI chat 页面
* Vercel AI SDK provider runtime
* OpenAI / FAL / Fireworks / Replicate / Gemini / DeepSeek / OpenRouter 默认运行逻辑

只预留：

```txt
src/ai/
├── index.ts
├── types.ts
├── provider/
│   ├── mastra.ts
│   └── index.ts
├── agents/
│   └── README.md
├── tools/
│   └── README.md
├── workflows/
│   └── README.md
└── runtime/
    └── README.md
```

配置：

```ts
ai: {
  enableAI: false,
  provider: 'mastra',
  mastra: {
    endpoint: '',
    apiKeyEnv: 'MASTRA_API_KEY',
  },
}
```

规则：

* `enableAI` 默认 false
* 不渲染 AI 菜单
* sidebar 可预留隐藏项
* API route 可预留 `/api/ai`
* 不把 AI 逻辑散落在 pages/actions
* Mastra 只通过 `src/ai/provider/mastra.ts` 接入
* 后续 Agent / Workflow / Tool 都挂到 `src/ai`，不污染 payment/auth/credits

环境变量保留为：

```env
MASTRA_API_KEY=
MASTRA_BASE_URL=
```

不要保留 MkSaaS 官方 AI provider 的一堆 env 作为默认项。MkSaaS env 文档仍能看到 OpenAI、FAL、Fireworks、Replicate、Gemini、DeepSeek、OpenRouter 等 AI env，但你的目标是后续替换为 Mastra，所以这些不应进入默认运行时。([MkSaaS][13])

---

## 31. Server Actions 终态

```txt
src/actions/
├── check-newsletter-status.ts
├── subscribe-newsletter.ts
├── unsubscribe-newsletter.ts
├── send-message.ts
├── get-active-subscription.ts
├── get-lifetime-status.ts
├── create-checkout-session.ts
├── create-customer-portal.ts
├── create-api-key.ts
├── delete-api-key.ts
├── upload-file.ts
└── consume-credits.ts
```

规则：

* 使用 next-safe-action
* 输入使用 Zod
* 不在 action 里直接写 provider 细节
* action 调 lib/service
* provider 只在对应模块目录中实现

MkSaaS 项目结构文档列出的 actions 包括 newsletter、subscription、send-message 等类型安全 server actions，这个边界要保留。([MkSaaS][1])

---

## 32. 管理后台终态

后台在：

```txt
/[locale]/admin
```

模块：

```txt
admin/users
admin/payments
admin/subscriptions
admin/credits
admin/newsletter
admin/files
admin/settings
```

能力：

* 用户列表
* 搜索用户
* 修改角色
* ban / unban
* 查看订阅
* 查看支付记录
* 查看积分流水
* 查看 newsletter subscribers
* 查看上传文件
* 系统配置只读展示
* 管理员权限保护

---

## 33. 用户中心终态

用户中心在：

```txt
/[locale]/dashboard
/[locale]/settings
```

模块：

```txt
dashboard
settings/profile
settings/billing
settings/api-keys
settings/credits
```

能力：

* 查看账号信息
* 修改 profile
* 查看订阅状态
* 打开 Stripe Customer Portal
* 创建 / 删除 API Key
* 查看 credits 余额
* 查看 credits 流水
* 购买 credits package

---

## 34. 营销站终态

营销站通过 `blocks` 组合，而不是页面内硬编码。

```txt
src/components/blocks/
├── hero/
├── logo-cloud/
├── features/
├── integrations/
├── content/
├── stats/
├── testimonials/
├── pricing/
├── faqs/
├── cta/
├── footer/
├── comparator/
├── contact/
└── waitlist/
```

首页结构：

```txt
Hero
LogoCloud
Features
Integrations
ContentSection
Stats
Testimonials
Pricing
FAQ
CTA
Footer
```

Pricing 页面消费 `getPricePlans()`。

Credits 页面消费 `getCreditPackages()`。

---

## 35. 环境变量终态

`env.example` 必须分组清晰。

```env
# App
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_SITE_URL=
NODE_ENV=

# Database
DATABASE_URL=

# Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Email
RESEND_API_KEY=
EMAIL_FROM=

# Newsletter
NEWSLETTER_PROVIDER=resend
BEEHIIV_API_KEY=
BEEHIIV_PUBLICATION_ID=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# Storage
STORAGE_PROVIDER=r2
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_BUCKET=
S3_REGION=
S3_ENDPOINT=
NEXT_PUBLIC_STORAGE_PUBLIC_URL=

# Captcha
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

# Analytics
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=
NEXT_PUBLIC_UMAMI_WEBSITE_ID=
NEXT_PUBLIC_UMAMI_SCRIPT_URL=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
NEXT_PUBLIC_OPENPANEL_CLIENT_ID=

# Notification
NOTIFICATION_PROVIDER=discord
DISCORD_WEBHOOK_URL=
FEISHU_WEBHOOK_URL=

# Chatbox
NEXT_PUBLIC_CRISP_WEBSITE_ID=

# Jobs
TRIGGER_SECRET_KEY=
TRIGGER_PROJECT_ID=

# AI Reserved
MASTRA_API_KEY=
MASTRA_BASE_URL=
```

---

## 36. 部署终态

### Vercel 主部署

默认主部署是：

```txt
Next.js 16
PostgreSQL / Neon
Drizzle migration
Vercel Analytics
Speed Insights
Stripe webhook
Resend
R2
```

这是主线形态。

### Docker 部署

保留：

```txt
Dockerfile
docker-compose.yml 可选
```

用于：

* 自托管
* 本地验证
* VPS
* Coolify / Dokploy

### Cloudflare 部署

保留 Cloudflare Worker 适配说明，但不要让主线代码为 Cloudflare 妥协。

Cloudflare D1 是可选变体，不作为默认数据库。MkSaaS 官方代码库文档本身也是把 Vercel + Neon、Cloudflare + Neon、Cloudflare + D1 作为不同分支/部署形态区分，而不是一套代码无差别切换。([MkSaaS][2])

---

## 37. 代码规范终态

```txt
TypeScript strict
ESLint 或 oxlint
Prettier 或 oxfmt
Tailwind CSS 4
Zod input validation
Server/client boundary 清晰
Feature-first organization
Barrel exports
```

规则：

* server component 默认
* client component 必须显式 `'use client'`
* provider 层不直接写 UI
* UI 层不直接访问数据库
* action 层不写第三方 SDK 细节
* 所有外部服务放 provider
* 所有路径走 Routes
* 所有用户可见文案走 messages
* 所有配置走 `websiteConfig` 或对应 config function
* 所有表单输入走 Zod

MkSaaS 结构文档也强调按功能分组、组件保持单一职责、使用统一导出，并清晰区分客户端和服务端组件。([MkSaaS][1])

---

## 38. 最终验收标准

这个项目是否算“高保真复刻 MkSaaS”，用下面标准判断。

### 结构验收

必须满足：

* 根目录与 MkSaaS 公开结构一致
* `src/app` 路由分组一致
* `src/config` 拆分一致
* `content` 内容模型一致
* `messages` 多语言模型一致
* `src/components` 分层一致
* `source.config.ts` / Fumadocs 结构一致
* `middleware.ts` / `routes.ts` 职责一致

### 功能验收

必须跑通：

* 首页
* Pricing
* Blog
* Docs
* Legal pages
* Changelog
* Sign up
* Sign in
* Forgot password
* Email verification
* Dashboard
* Settings
* Billing
* API Keys
* Admin users
* Stripe checkout
* Stripe webhook
* Credits purchase
* Credits consume
* Newsletter subscribe
* Contact message
* File upload
* Discord / Feishu notification
* Turnstile captcha
* Analytics injection
* Crisp injection
* Trigger.dev job

### 替换验收

必须满足：

* 项目没有 Radix UI 运行依赖
* `@/components/ui/*` 导入路径不变
* 业务组件不直接依赖 Base UI
* AI 默认关闭
* 没有 MkSaaS 官方 AI provider runtime
* Mastra 预留层存在，但不影响主流程

### 部署验收

必须满足：

* Vercel 可部署
* Docker 可构建
* 数据库 migration 可跑
* Stripe webhook 可验证
* Resend 邮件可发送
* R2 上传可用
* Trigger.dev task 可执行
* sitemap / robots / manifest 正常
* i18n 路由正常
* docs / blog 构建正常

---

## 39. 最终判断

你要做的不是“像 MkSaaS 的页面”，而是**像 MkSaaS 的工程骨架和 SaaS 能力系统**。

最重要的约束只有五条：

1. **目录结构不要改成自己的习惯。**
2. **配置系统不要散。**
3. **UI 替换只发生在 `src/components/ui` 内部。**
4. **AI 不复刻，只保留 Mastra 接缝。**
5. **所有 SaaS 能力都做 provider 化，不要写死在页面和 action 里。**

只要这五条守住，就算没有私有源码，也能做到公开文档范围内的高保真复刻。

[1]: https://mksaas.com/zh/docs/structure?utm_source=chatgpt.com "项目结构 | MkSaaS - 快速构建 AI SaaS 产品"
[2]: https://mksaas.com/zh/docs/codebase?utm_source=chatgpt.com "代码库 | MkSaaS - 快速构建 AI SaaS 产品"
[3]: https://mksaas.com/zh?utm_source=chatgpt.com "MkSaaS - 快速构建 AI SaaS 产品"
[4]: https://mksaas.com/docs/config/price?utm_source=chatgpt.com "Price Plans | MkSaaS - Make Your AI SaaS Product in a Weekend"
[5]: https://mksaas.com/blog/components?utm_source=chatgpt.com "MkSaaS Component Module | MkSaaS - Make Your AI SaaS Product in a Weekend"
[6]: https://mksaas.com/docs/docs?utm_source=chatgpt.com "Docs | MkSaaS - Make Your AI SaaS Product in a Weekend"
[7]: https://mksaas.com/docs/images?utm_source=chatgpt.com "Images | MkSaaS - Make Your AI SaaS Product in a Weekend"
[8]: https://mksaas.com/docs/usermanagement?utm_source=chatgpt.com "User Management | MkSaaS - Make Your AI SaaS Product in a Weekend"
[9]: https://mksaas.com/docs/apikeys?utm_source=chatgpt.com "API Key Management | MkSaaS - Make Your AI SaaS Product in a Weekend"
[10]: https://mksaas.com/zh/docs/credits?utm_source=chatgpt.com "积分 | MkSaaS - 快速构建 AI SaaS 产品"
[11]: https://mksaas.com/zh/docs/notification?utm_source=chatgpt.com "通知 | MkSaaS - 快速构建 AI SaaS 产品"
[12]: https://mksaas.com/zh/docs/captcha?utm_source=chatgpt.com "验证码 | MkSaaS - 快速构建 AI SaaS 产品"
[13]: https://mksaas.com/docs/env?utm_source=chatgpt.com "Environment Setup | MkSaaS - Make Your AI SaaS Product in a Weekend"
