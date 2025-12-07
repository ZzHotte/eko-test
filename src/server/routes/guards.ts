// server/utils/guards.ts
import { verifySession } from "../utils/session";
import { db } from "../db";
import { users } from "@shared/schema";
import { eq } from "drizzle-orm";


export async function requireAdmin(req: any, res: any, next: any) {
try {
const token = req.cookies?.session; if (!token) return res.status(401).end();
const p = verifySession(token);
const userId = parseInt(p.sub);
const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
if (!u || u.role !== "ADMIN") return res.status(403).end();
req.adminId = u.id; next();
} catch { return res.status(401).end(); }
}