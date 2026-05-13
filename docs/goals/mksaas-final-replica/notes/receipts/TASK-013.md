# TASK-013 Receipt：建立 Stripe Payment 基础

## 任务目标

建立 Stripe provider、Checkout、Customer Portal、Webhook 处理入口、支付记录查询边界和 server action。

## 修改文件

- `package.json`
- `pnpm-lock.yaml`
- `src/payment/types.ts`
- `src/payment/provider/stripe.ts`
- `src/payment/provider/index.ts`
- `src/payment/index.ts`
- `src/payment/checkout.ts`
- `src/payment/customer-portal.ts`
- `src/payment/webhook.ts`
- `src/actions/create-checkout-session.ts`
- `src/actions/create-customer-portal.ts`
- `src/app/api/webhooks/stripe/route.ts`
- `src/db/queries/payments.ts`
- `src/db/queries/index.ts`
- `docs/goals/mksaas-final-replica/state.yaml`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-012.md`
- `docs/goals/mksaas-final-replica/notes/receipts/TASK-013.md`

## 关键实现说明

- 引入 `stripe` SDK，且仅在 `src/payment/provider/stripe.ts` 内部直接使用。
- 创建 Checkout 与 Customer Portal 服务边界，server action 只调用 payment service，不直接写 Stripe SDK。
- 创建 `/api/webhooks/stripe` Route Handler，使用 raw text body 和 `stripe-signature` 进行验签。
- Webhook 分发预留并实现 `checkout.session.completed`、subscription create/update/delete、invoice payment succeeded/failed。
- 支付记录和订阅记录写入逻辑集中在 `src/db/queries/payments.ts`，不散落在 route 或页面中。
- 缺少真实 Stripe env 时抛出明确错误，不伪造支付成功。

## 验证命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 验证结果

- `pnpm format`：通过，最终无新增格式化改动。
- `pnpm typecheck`：通过，`fumadocs-mdx` 生成文件后 `tsc --noEmit` 无错误。
- `pnpm lint`：通过。
- `pnpm build`：通过，生产构建新增 `/api/webhooks/stripe` 动态路由。

## 阻塞说明

无代码阻塞。真实 Checkout、Customer Portal 与 Webhook 需要 `STRIPE_SECRET_KEY`、`STRIPE_WEBHOOK_SECRET` 和真实价格 ID。

## commit hash

ed0013e
