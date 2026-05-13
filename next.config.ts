import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const withMDX = createMDX({
  configPath: "source.config.ts",
});

const nextConfig: NextConfig = {
  // 开启 typedRoutes 后，后续新增路由可以被 TypeScript 提前发现错误链接。
  typedRoutes: true,
  // 当前模板优先保持可部署的单应用结构，外部 SDK 后续统一放到 provider 层懒初始化。
  poweredByHeader: false,
};

export default withNextIntl(withMDX(nextConfig));
