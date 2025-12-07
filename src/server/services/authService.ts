// server/services/authService.ts
import { db } from "../db"; // your drizzle client
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";
import { addMinutes, isAfter } from "date-fns";
import { sendSecurityEmail, sendAccountLockoutEmail, sendAccountUnlockEmail } from "../email";


export async function checkLockout(u: typeof users.$inferSelect) {
if (u.lockUntil && isAfter(new Date(), u.lockUntil) === false) {
const mins = Math.ceil((u.lockUntil.getTime() - Date.now()) / 60000);
const err = new Error(`Account locked. Try again in ${mins} minutes.`);
(err as any).status = 423; // Locked
throw err;
}
}


export async function onAuthFailure(userId: number, email: string) {
  const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
  const attempts = (u?.failedAttempts ?? 0) + 1;
  let lockUntil: Date | null = u.lockUntil ?? null;
  
  if (attempts >= 5) {
    lockUntil = addMinutes(new Date(), 30);
    // Send specific lockout email with unlock time
    await sendAccountLockoutEmail(email, 30);
  }
  
  await db.update(users).set({ failedAttempts: attempts, lockUntil }).where(eq(users.id, userId));
}


export async function onAuthSuccess(userId: number) {
  const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
  const wasLocked = u?.lockUntil && isAfter(new Date(), u.lockUntil) === false;
  
  await db.update(users).set({ failedAttempts: 0, lockUntil: null }).where(eq(users.id, userId));
  
  // If account was previously locked, send unlock notification
  if (wasLocked) {
    await sendAccountUnlockEmail(u.email);
  }
}

// Check if account should be automatically unlocked
export async function checkAndUnlockAccount(userId: number) {
  const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
  
  if (u?.lockUntil && isAfter(new Date(), u.lockUntil)) {
    // Account should be unlocked
    await db.update(users).set({ failedAttempts: 0, lockUntil: null }).where(eq(users.id, userId));
    await sendAccountUnlockEmail(u.email);
    return true;
  }
  
  return false;
}

// Get warning message for failed attempts
export function getFailedAttemptsWarning(attempts: number): string | null {
  if (attempts >= 3 && attempts < 5) {
    return `Warning: You have failed to log in ${attempts} times. Your account will be locked for 30 minutes after 5 failed attempts.`;
  }
  return null;
}