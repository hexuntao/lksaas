"use server";

import { z } from "zod";

import { consumeCredits } from "@/credits";
import { requireUserSession } from "@/lib/auth-session";

const consumeCreditsSchema = z.object({
  amount: z.coerce.number().int().positive(),
  referenceId: z.string().optional(),
});

export interface ConsumeCreditsState {
  status: "idle" | "success" | "error";
  balance?: number;
  transactionId?: string;
  message?: string;
}

export const initialConsumeCreditsState: ConsumeCreditsState = {
  status: "idle",
};

export async function consumeCreditsAction(
  _state: ConsumeCreditsState,
  formData: FormData,
): Promise<ConsumeCreditsState> {
  try {
    const session = await requireUserSession();
    const input = consumeCreditsSchema.parse({
      amount: formData.get("amount"),
      referenceId: formData.get("referenceId") || undefined,
    });
    const result = await consumeCredits({
      userId: session.user.id,
      amount: input.amount,
      referenceId: input.referenceId,
    });

    return {
      status: "success",
      balance: result.balance,
      transactionId: result.transactionId,
    };
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "CONSUME_CREDITS_FAILED",
    };
  }
}
