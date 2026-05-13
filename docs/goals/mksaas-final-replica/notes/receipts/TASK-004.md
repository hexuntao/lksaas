# TASK-004 Receipt：建立 routes、middleware、config 基础体系

## 任务目标

建立统一路由、middleware、website config 和各类展示 config，确保路径来自 `Routes`，展示文案只保存 i18n key 或通过翻译函数注入。

## 修改文件

- `src/routes.ts`
- `src/middleware.ts`
- `src/config/types.ts`
- `src/config/website.tsx`
- `src/config/navbar-config.tsx`
- `src/config/footer-config.tsx`
- `src/config/sidebar-config.tsx`
- `src/config/avatar-config.tsx`
- `src/config/social-config.tsx`
- `src/config/price-config.tsx`
- `src/config/credits-config.tsx`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-003.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-004.md`

## 关键实现说明

- 创建 `src/routes.ts`，集中维护业务路径常量，并补齐 locale、auth、protected、admin route prefix。
- 创建 `src/middleware.ts`，实现 API/静态资源/SEO 路由旁路、locale redirect、protected route guard、admin guard 和 auth route redirect。
- 创建 `src/config/website.tsx`，集中保存服务端和客户端都可安全读取的非语言环境配置。
- 创建导航、页脚、侧边栏、头像菜单、社交、价格、积分展示配置，全部通过翻译函数注入文案。
- 价格和积分配置只包装展示字段，不写 Stripe 或 credits 发放逻辑。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：首次发现 lucide 图标导出名和 locale helper 类型过窄问题；修复后通过。
- `pnpm lint`：通过。
- `pnpm build`：通过。Next.js 16.2.6 构建时提示 `middleware.ts` 文件约定已弃用，建议使用 `proxy.ts`，但当前任务明确要求创建 `src/middleware.ts`，因此保留并记录该警告。

## 阻塞说明

- 无阻塞。
- 已知警告：Next 16 推荐 `proxy.ts` 替代 `middleware.ts`。当前因任务硬性要求保留 `src/middleware.ts`，后续可在不破坏要求的前提下补充 `src/proxy.ts` 适配。

## commit hash

`c7f5bba`
