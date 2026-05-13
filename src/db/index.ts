import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

let sqlClient: postgres.Sql | null = null;
let database: ReturnType<typeof drizzle<typeof schema>> | null = null;

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required before database access.");
  }

  return databaseUrl;
}

export function getSqlClient() {
  if (!sqlClient) {
    // 数据库连接必须懒初始化，避免 Next.js build 阶段因缺少 DATABASE_URL 崩溃。
    sqlClient = postgres(getDatabaseUrl(), {
      prepare: false,
    });
  }

  return sqlClient;
}

export function getDb() {
  if (!database) {
    database = drizzle(getSqlClient(), { schema });
  }

  return database;
}

export type Database = ReturnType<typeof getDb>;
