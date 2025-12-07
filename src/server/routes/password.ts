import { Router } from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { db } from "../db";
import { users, passwordResetTokens } from "@shared/schema";
import { eq, and, isNull } from "drizzle-orm";
import { validatePasswordComplexity } from "../utils/password";
import { sendResetEmail } from "../email";


const router = Router();


router.post("/forgot", async (req, res) => {
const { email } = req.body as { email: string };
const u = (await db.select().from(users).where(eq(users.email, email)))[0];
if (!u) return res.json({ ok: true });
const raw = crypto.randomBytes(32).toString("hex");
const hash = crypto.createHash("sha256").update(raw).digest("hex");
const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
await db.insert(passwordResetTokens).values({ userId: u.id, tokenHash: hash, expiresAt });
const link = `${process.env.CLIENT_ORIGIN}/reset?token=${raw}`;
await sendResetEmail(email, `Reset your password: ${link}`);
res.json({ ok: true });
});


router.post("/reset", async (req, res) => {
const { token, password } = req.body as { token: string; password: string };
if (!validatePasswordComplexity(password)) return res.status(400).json({ error: "Weak password" });
const hash = crypto.createHash("sha256").update(token).digest("hex");
const now = new Date();
const t = (await db.select().from(passwordResetTokens).where(and(eq(passwordResetTokens.tokenHash, hash), eq(passwordResetTokens.used, false))))[0];
if (!t || t.expiresAt < now) return res.status(400).json({ error: "Invalid or expired token" });


const pwHash = await bcrypt.hash(password, 12);
await db.update(users).set({ passwordHash: pwHash }).where(eq(users.id, t.userId));
await db.update(passwordResetTokens).set({ used: true }).where(eq(passwordResetTokens.id, t.id));
res.json({ ok: true });
});


export default router;