// server/routes/saml.ts
import { Router } from "express";
import { db } from "../db";
import { institutions, users } from "@shared/schema";
import { eq } from "drizzle-orm";
import { signSession } from "../utils/session";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

const router = Router();


router.get("/:instId/metadata", async (req, res) => {
// return SP metadata for the institution (entityID, ACS URL, certificate)
});


router.get("/:instId/login", async (req, res) => {
    const instId = req.params.instId;
    const inst = (await db.select().from(institutions).where(eq(institutions.id, instId)))[0];
  
    if (!inst) return res.status(404).send("Institution not found");
    if (!inst.ssoEnabled) return res.status(403).send("SSO disabled");
  
    return res.status(501).send("SSO login not implemented");
});


router.post("/:instId/acs", async (req, res) => {
    const instId = req.params.instId;
    const inst = (
      await db.select().from(institutions).where(eq(institutions.id, instId))
    )[0];
    if (!inst || !inst.ssoEnabled) return res.status(403).send("SSO disabled");
  
    const email = "extracted@example.edu";
    const roleHint = "STUDENT";
  
    const dummyHash = await bcrypt.hash(crypto.randomUUID(), 12);
    const fallbackUsername = email.split("@")[0];
  
    const [u] = await db
      .insert(users)
      .values({
        email,
        username: fallbackUsername,
        passwordHash: dummyHash,
        institutionId: inst.id,
        institutionType: inst.type as any,
        ...(roleHint ? { role: roleHint as any } : {}),
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          institutionId: inst.id,
          institutionType: inst.type as any,
          ...(roleHint ? { role: roleHint as any } : {}),
        },
      })
      .returning();
  
    const token = signSession(
      { sub: u.id, email: u.email },
      1000 * 60 * 60 * 24 * 7
    );
    res.cookie("session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24 * 7,
      path: "/",
    });
    res.redirect(`${process.env.CLIENT_ORIGIN}/dashboard`);
  });


export default router;