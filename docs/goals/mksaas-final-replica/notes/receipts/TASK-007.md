# TASK-007 Receipt：使用 Base UI 建立基础组件抽象

## 任务目标

建立 `src/components/ui` 基础组件，并用 Base UI 作为交互 primitive；保持 shadcn/ui 风格导出路径，不引入 Radix UI runtime，不让页面或业务层直接消费 Base UI。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/textarea.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/label.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/dropdown-menu.tsx`
- `src/components/ui/popover.tsx`
- `src/components/ui/tooltip.tsx`
- `src/components/ui/tabs.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/checkbox.tsx`
- `src/components/ui/switch.tsx`
- `src/components/ui/radio-group.tsx`
- `src/components/ui/accordion.tsx`
- `src/components/ui/alert-dialog.tsx`
- `src/components/magicui/README.md`
- `src/components/animate-ui/README.md`
- `src/components/diceui/README.md`
- `src/components/tailark/preview/README.md`
- `src/components/blocks/README.md`
- `src/components/auth/README.md`
- `src/components/blog/README.md`
- `src/components/dashboard/README.md`
- `src/components/layout/README.md`
- `src/components/shared/README.md`
- `src/components/settings/README.md`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-006.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-007.md`

## 关键实现说明

- 安装当前 Base UI 包 `@base-ui/react@1.4.1`。已避免使用废弃包 `@base-ui-components/react`。
- 自实现 button、input、textarea、card、badge、label 等低风险基础组件。
- 使用 Base UI 封装 dialog、alert-dialog、dropdown-menu、popover、tooltip、tabs、select、checkbox、switch、radio-group、accordion。
- 在关键 Base UI 封装中写入中文注释，说明底层 primitive 被隐藏在 UI 抽象层内部。
- 补齐 `magicui`、`animate-ui`、`diceui`、`tailark/preview`、`blocks`、`auth`、`blog`、`dashboard`、`layout`、`shared`、`settings` 组件分层目录说明。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
pnpm why @radix-ui/react-dialog
pnpm why radix-ui
```

## 验证结果

- `pnpm format`：通过。
- `pnpm typecheck`：通过。
- `pnpm lint`：通过。
- `pnpm build`：通过。
- `pnpm why @radix-ui/react-dialog`：无输出。
- `pnpm why radix-ui`：无输出。

## 阻塞说明

- 无阻塞。
- 已知警告：Next 16 仍提示 `middleware.ts` 文件约定已弃用；该警告来自 TASK-004 的硬性文件要求。

## commit hash

`90eccbc`
