import { createStripeCustomerPortalSession } from "@/payment/provider";
import type {
  CreateCustomerPortalInput,
  PaymentRedirectResult,
} from "@/payment/types";

export async function createCustomerPortalSession(
  input: CreateCustomerPortalInput,
): Promise<PaymentRedirectResult> {
  return createStripeCustomerPortalSession(input);
}
