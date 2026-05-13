import { and, eq, gt, gte, sql } from "drizzle-orm";

import { getDb } from "@/db";
import { creditBalance, creditTransaction } from "@/db/schema";
import type {
  ConsumeCreditsInput,
  CreditMutationInput,
  CreditMutationResult,
} from "@/credits/types";

function assertPositiveAmount(amount: number) {
  if (!Number.isInteger(amount) || amount <= 0) {
    throw new Error("CREDIT_AMOUNT_MUST_BE_POSITIVE_INTEGER");
  }
}

function resolveExpiresAt(expireDays?: number | null) {
  if (!expireDays) return null;

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expireDays);

  return expiresAt;
}

async function ensureBalanceRow(userId: string) {
  const db = getDb();

  await db
    .insert(creditBalance)
    .values({
      userId,
      balance: 0,
    })
    .onConflictDoNothing();
}

export async function getCreditsBalance(userId: string) {
  await ensureBalanceRow(userId);

  const db = getDb();
  const [row] = await db
    .select()
    .from(creditBalance)
    .where(eq(creditBalance.userId, userId))
    .limit(1);

  return row?.balance ?? 0;
}

export async function grantCredits(
  input: CreditMutationInput,
): Promise<CreditMutationResult> {
  assertPositiveAmount(input.amount);

  const db = getDb();

  return db.transaction(async (tx) => {
    await tx
      .insert(creditBalance)
      .values({
        userId: input.userId,
        balance: 0,
      })
      .onConflictDoNothing();

    const [updated] = await tx
      .update(creditBalance)
      .set({
        balance: sql`${creditBalance.balance} + ${input.amount}`,
        updatedAt: new Date(),
      })
      .where(eq(creditBalance.userId, input.userId))
      .returning({
        balance: creditBalance.balance,
      });

    if (!updated) throw new Error("CREDIT_BALANCE_NOT_FOUND");

    const transactionId = crypto.randomUUID();

    await tx.insert(creditTransaction).values({
      id: transactionId,
      userId: input.userId,
      type: input.type,
      amount: input.amount,
      balanceAfter: updated.balance,
      expiresAt: resolveExpiresAt(input.expireDays),
      referenceId: input.referenceId,
      metadata: input.metadata ?? {},
    });

    return {
      balance: updated.balance,
      transactionId,
    };
  });
}

export async function consumeCredits(
  input: ConsumeCreditsInput,
): Promise<CreditMutationResult> {
  assertPositiveAmount(input.amount);

  const db = getDb();

  return db.transaction(async (tx) => {
    await tx
      .insert(creditBalance)
      .values({
        userId: input.userId,
        balance: 0,
      })
      .onConflictDoNothing();

    const [updated] = await tx
      .update(creditBalance)
      .set({
        balance: sql`${creditBalance.balance} - ${input.amount}`,
        updatedAt: new Date(),
      })
      .where(
        and(
          eq(creditBalance.userId, input.userId),
          gte(creditBalance.balance, input.amount),
        ),
      )
      .returning({
        balance: creditBalance.balance,
      });

    if (!updated) throw new Error("INSUFFICIENT_CREDITS");

    const transactionId = crypto.randomUUID();

    await tx.insert(creditTransaction).values({
      id: transactionId,
      userId: input.userId,
      type: "consume",
      amount: -input.amount,
      balanceAfter: updated.balance,
      referenceId: input.referenceId,
      metadata: input.metadata ?? {},
    });

    return {
      balance: updated.balance,
      transactionId,
    };
  });
}

export async function refundCredits(input: ConsumeCreditsInput) {
  return grantCredits({
    ...input,
    type: "refund",
  });
}

export async function expireCredits(referenceDate = new Date()) {
  const db = getDb();

  // 过期任务先提供可复用查询边界，Trigger.dev 任务会在后续 jobs 阶段调用。
  return db
    .select()
    .from(creditTransaction)
    .where(
      and(
        gt(creditTransaction.amount, 0),
        sql`${creditTransaction.expiresAt} is not null`,
        sql`${creditTransaction.expiresAt} <= ${referenceDate}`,
      ),
    );
}
