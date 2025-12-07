import { db } from "../db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";

export async function generateUniqueUsername(email: string) {
  const baseRaw = email.split("@")[0] || "user";
  const base = baseRaw.toLowerCase().replace(/[^a-z0-9._-]/g, ""); 
  const seed = base.length >= 3 ? base.slice(0, 30) : `user${Math.floor(Math.random() * 1000)}`;

  let candidate = seed;
  let i = 0;
  while (i < 10000) {
    const found = await db.select({ id: users.id }).from(users).where(eq(users.username, candidate));
    if (found.length === 0) return candidate;
    i += 1;
    candidate = `${seed}-${i}`;
    if (candidate.length > 64) candidate = `${seed.slice(0, 64 - (`-${i}`).length)}-${i}`;
  }
  return `${seed}-${Date.now()}`;
}
