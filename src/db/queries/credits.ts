import { eq } from "drizzle-orm";

import { getDb } from "@/db";
import { creditBalance } from "@/db/schema";

export async function getCreditBalanceByUserId(userId: string) {
  const db = getDb();

  return db.query.creditBalance.findFirst({
    where: eq(creditBalance.userId, userId),
  });
}
