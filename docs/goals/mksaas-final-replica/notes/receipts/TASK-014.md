# TASK-014 Receipt：建立 Credits 积分系统基础

## 任务目标

建立积分余额、发放、消费、退款和过期清理的服务边界，并提供消费积分 server action。

## 修改文件

- `src/credits/types.ts`
- `src/credits/index.ts`
- `src/actions/consume-credits.ts`
- `src/db/queries/credits.ts`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-013.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-014.md`

## 关键实现说明

- 建立 `src/credits` 服务边界，后续业务只通过该模块发放、消费、退款和查询过期积分。
- 积分发放、消费和退款都写入 `credit_transaction` ledger。
- 消费积分使用条件更新，余额不足时不会扣成负数。
- 增加 `consumeCreditsAction`，使用 Zod 校验输入并复验当前登录用户。
- 增加用户积分流水查询 helper，为 settings/admin credits 页面预留。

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
- `pnpm build`：通过。

## 阻塞说明

无代码阻塞。真实积分发放与消费需要数据库连接；支付成功自动发放积分会在支付/积分联动和通知邮件任务中继续完善。

## commit hash

待提交。
