import { defineConfig, defineDocs } from "fumadocs-mdx/config";

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    files: ["**/*.mdx"],
  },
  meta: {
    files: ["**/meta*.json"],
  },
});

export default defineConfig({
  // 这里只启用 Fumadocs MDX 内容编译，不引入 fumadocs-ui，避免带入 Radix UI runtime。
});
