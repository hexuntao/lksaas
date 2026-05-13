import { createStripeCheckoutSession } from "@/payment/provider";
import type {
  CreateCheckoutSessionInput,
  PaymentRedirectResult,
} from "@/payment/types";

export async function createCheckoutSession(
  input: CreateCheckoutSessionInput,
): Promise<PaymentRedirectResult> {
  // Checkout 只依赖支付 provider 抽象，页面和 action 不直接接触 Stripe SDK。
  return createStripeCheckoutSession(input);
}
