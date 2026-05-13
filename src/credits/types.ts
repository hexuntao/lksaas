export type CreditTransactionType =
  | "gift"
  | "plan_grant"
  | "purchase"
  | "consume"
  | "refund"
  | "expire"
  | "admin_adjust";

export interface CreditMutationInput {
  userId: string;
  amount: number;
  type: CreditTransactionType;
  referenceId?: string | null;
  expireDays?: number | null;
  metadata?: Record<string, unknown>;
}

export interface ConsumeCreditsInput {
  userId: string;
  amount: number;
  referenceId?: string | null;
  metadata?: Record<string, unknown>;
}

export interface CreditMutationResult {
  balance: number;
  transactionId: string;
}
