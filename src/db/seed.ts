import { websiteConfig } from "@/config/website";
import { getDb } from "@/db";
import { pricePlan } from "@/db/schema";

export async function seedDatabase() {
  const db = getDb();

  // seed 只写入模板级公开配置，不处理用户数据或真实支付记录。
  await db
    .insert(pricePlan)
    .values(
      websiteConfig.price.plans.map((plan) => ({
        id: plan.id,
        name: plan.id,
        stripePriceId: plan.stripePriceIdEnv,
        interval: plan.monthlyPrice > 0 ? "month" : "free",
        amount: String(plan.monthlyPrice),
        currency: websiteConfig.payment.currency,
        credits: plan.credits,
      })),
    )
    .onConflictDoNothing();
}
