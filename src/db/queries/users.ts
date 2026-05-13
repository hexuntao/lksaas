import { eq } from "drizzle-orm";

import { getDb } from "@/db";
import { user } from "@/db/schema";

export async function getUserById(userId: string) {
  const db = getDb();

  return db.query.user.findFirst({
    where: eq(user.id, userId),
  });
}
