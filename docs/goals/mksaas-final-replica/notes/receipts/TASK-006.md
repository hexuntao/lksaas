# TASK-006 Receipt：建立 Fumadocs 内容系统

## 任务目标

建立 Fumadocs、docs、blog、pages、changelog 内容系统，创建 `source.config.ts`、`src/lib/source.ts`、docs 路由、MDX components 和示例多语言内容。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `next.config.ts`
- `tsconfig.json`
- `.gitignore`
- `eslint.config.mjs`
- `source.config.ts`
- `src/lib/source.ts`
- `src/components/docs/index.tsx`
- `src/app/[locale]/docs/[[...slug]]/page.tsx`
- `src/app/[locale]/docs/[[...slug]]/layout.tsx`
- `src/app/[locale]/docs/[[...slug]]/loading.tsx`
- `content/docs/meta.json`
- `content/docs/meta.zh.json`
- `content/docs/getting-started.mdx`
- `content/docs/getting-started.zh.mdx`
- `content/blog/hello-world.mdx`
- `content/blog/hello-world.zh.mdx`
- `content/pages/privacy-policy.mdx`
- `content/pages/privacy-policy.zh.mdx`
- `content/changelog/2026-05-13.mdx`
- `content/changelog/2026-05-13.zh.mdx`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-005.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-006.md`

## 关键实现说明

- 安装 `fumadocs-mdx`、`fumadocs-core` 和 `@types/mdx`，未保留 `fumadocs-ui`，避免带入 Radix UI runtime。
- 创建 `source.config.ts`，只扫描 `content/docs/**/*.mdx` 和 `meta*.json`，避免把目录说明 README 作为文档页。
- 创建 `src/lib/source.ts`，使用 Fumadocs loader、dot parser i18n 和 `/{locale}/docs/...` URL 生成。
- 创建 `src/components/docs/index.tsx`，自建 Callout、Tabs、Steps、FileTree、Cards、CodeBlock、DynamicCodeBlock、LinkedCard、PackageInstall 等 MDX 组件占位，不依赖 Radix。
- 创建 `src/app/[locale]/docs/[[...slug]]` 的 page、layout、loading，支持中英文 docs 静态生成。
- 创建 docs、blog、legal page、changelog 的示例 MDX 内容。
- 将 `typecheck` 脚本改为先运行 `fumadocs-mdx` 生成 `.source`，再执行 `tsc --noEmit`。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
pnpm why @radix-ui/react-dialog
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：首次发现 Fumadocs loader 配置和 MDX body 类型问题；修复后通过。
- `pnpm lint`：首次失败在 Fumadocs 生成的 `.source` 文件；将 `.source/**` 加入 ESLint ignore 后通过。
- `pnpm build`：通过，生成 `/en/docs/getting-started` 和 `/zh/docs/getting-started`。
- `pnpm why @radix-ui/react-dialog`：无输出，确认未引入该 Radix runtime。

## 阻塞说明

- 无阻塞。
- 已知警告：Next 16 仍提示 `middleware.ts` 文件约定已弃用；该警告来自 TASK-004 的硬性文件要求。

## commit hash

`8468530`
