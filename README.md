# LKSaaS

这是一个按《MkSaaS 高保真复刻终态落地方案》推进的生产级 SaaS 模板。当前阶段已建立 Next.js 16 工程基座，后续任务会继续补齐 MkSaaS 风格目录、国际化、内容系统、认证、支付、积分和部署能力。

## 技术栈

- Next.js 16
- React 19
- TypeScript strict
- Tailwind CSS 4
- shadcn/ui 风格组件抽象
- Base UI 预留为交互 primitive
- pnpm

## 快速开始

```bash
pnpm install
pnpm dev
```

## 常用命令

```bash
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

## 环境变量

复制 `env.example` 到本地环境文件后填入真实值。不要提交真实密钥。

## 当前状态

本仓库仍在按 GoalBuddy 任务拆分持续构建。长期任务状态记录在：

```txt
docs/goals/mksaas-final-replica/
```

## License

当前模板代码默认保留所有权，正式开源协议会在最终交付前补齐。
