import { desc, eq } from "drizzle-orm";

import { getDb } from "@/db";
import { creditBalance, creditTransaction } from "@/db/schema";

export async function getCreditBalanceByUserId(userId: string) {
  const db = getDb();

  return db.query.creditBalance.findFirst({
    where: eq(creditBalance.userId, userId),
  });
}

export async function listCreditTransactionsByUserId(userId: string) {
  const db = getDb();

  return db
    .select()
    .from(creditTransaction)
    .where(eq(creditTransaction.userId, userId))
    .orderBy(desc(creditTransaction.createdAt));
}
