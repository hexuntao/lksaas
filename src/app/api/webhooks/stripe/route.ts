import { handleStripeWebhookPayload } from "@/payment/webhook";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return Response.json(
      {
        error: "MISSING_STRIPE_SIGNATURE",
      },
      { status: 400 },
    );
  }

  try {
    const payload = await request.text();
    const result = await handleStripeWebhookPayload(payload, signature);

    return Response.json(result);
  } catch (error) {
    return Response.json(
      {
        error: error instanceof Error ? error.message : "STRIPE_WEBHOOK_FAILED",
      },
      { status: 400 },
    );
  }
}
