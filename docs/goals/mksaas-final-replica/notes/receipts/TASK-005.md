# TASK-005 Receipt：建立 next-intl 国际化体系

## 任务目标

建立 next-intl 多语言结构，支持中文和英文、locale prefix、localized navigation、request messages 加载，并让首页、导航、页脚、pricing、credits、auth、dashboard、admin 文案进入 messages。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `next.config.ts`
- `messages/en.json`
- `messages/zh.json`
- `src/i18n/messages.ts`
- `src/i18n/navigation.ts`
- `src/i18n/request.ts`
- `src/i18n/routing.ts`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/[locale]/layout.tsx`
- `src/app/[locale]/page.tsx`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-004.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-005.md`

## 关键实现说明

- 安装 `next-intl@4.11.2`，并通过 `next-intl/plugin` 接入 `next.config.ts`。
- 创建 `src/i18n/routing.ts`、`navigation.ts`、`messages.ts`、`request.ts`，支持 `en`、`zh` 和强制 locale prefix。
- 创建 `src/app/[locale]/layout.tsx`，使用 `NextIntlClientProvider`、`setRequestLocale` 和多语言 metadata。
- 将根 `/` 页面改为重定向到默认 locale 首页。
- 将首页展示文案迁移到 `messages/en.json` 和 `messages/zh.json`。
- 补齐 navigation、footer、pricing、credits、auth、dashboard、admin 的多语言 key，供 TASK-004 配置函数消费。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：首次发现 typedRoutes 对动态 redirect 字符串收窄失败；通过显式 `Route` 类型断言保留 typed routes 后通过。
- `pnpm lint`：通过。
- `pnpm build`：通过，生成 `/en` 和 `/zh` 静态页面。

## 阻塞说明

- 无阻塞。
- 已知警告：Next 16 仍提示 `middleware.ts` 文件约定已弃用；该警告来自 TASK-004 的硬性文件要求。

## commit hash

`fd0ec46`
