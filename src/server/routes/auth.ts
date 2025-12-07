import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "../db";
import { users, institutions } from "@shared/schema";
import { eq, and, sql } from "drizzle-orm";
import { validatePasswordComplexity } from "../utils/password";
import { checkLockout, onAuthFailure, onAuthSuccess, checkAndUnlockAccount, getFailedAttemptsWarning } from "../services/authService";
import { signSession, verifySession } from "../utils/session";
import { generateUniqueUsername } from "../utils/username";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import crypto from "node:crypto";
import rateLimit from "express-rate-limit";

// OAuth state management using signed tokens (session-independent)
const OAUTH_STATE_SECRET = process.env.JWT_SECRET || process.env.COOKIE_SECRET || "dev_oauth_secret";

// Helper function to extract domain from email
function extractEmailDomain(email: string): string {
  const parts = email.split('@');
  if (parts.length !== 2) {
    return '';
  }
  return parts[1].toLowerCase();
}

// Helper function to find matching institution by email domain
// Supports subdomain matching: student.unimelb.edu.au → unimelb.edu.au
async function findInstitutionByEmailDomain(email: string): Promise<any | null> {
  const domain = extractEmailDomain(email);
  if (!domain) {
    return null;
  }

  try {
    // Get all institutions with auto-enroll enabled
    const allInstitutions = await db
      .select()
      .from(institutions)
      .where(eq(institutions.autoEnrollEnabled, true));

    // Find institution where user's domain matches or is a subdomain of any configured domain
    for (const institution of allInstitutions) {
      if (!institution.emailDomains || institution.emailDomains.length === 0) {
        continue;
      }

      for (const institutionDomain of institution.emailDomains) {
        const normalizedInstitutionDomain = institutionDomain.toLowerCase();
        
        // Exact match (e.g., unimelb.edu.au = unimelb.edu.au)
        if (domain === normalizedInstitutionDomain) {
          console.log(`✓ Exact domain match: ${domain} → ${institution.name}`);
          return institution;
        }
        
        // Subdomain match (e.g., student.unimelb.edu.au ends with .unimelb.edu.au)
        if (domain.endsWith(`.${normalizedInstitutionDomain}`)) {
          console.log(`✓ Subdomain match: ${domain} → ${normalizedInstitutionDomain} → ${institution.name}`);
          return institution;
        }
      }
    }

    console.log(`✗ No institution match found for domain: ${domain}`);
    return null;
  } catch (error) {
    console.error('Error finding institution by email domain:', error);
    return null;
  }
}

function generateOAuthState(): string {
  // Format: timestamp.randomBytes.signature
  const timestamp = Date.now().toString();
  const random = crypto.randomBytes(16).toString('hex');
  const payload = `${timestamp}.${random}`;
  
  const signature = crypto
    .createHmac('sha256', OAUTH_STATE_SECRET)
    .update(payload)
    .digest('hex');
  
  return `${payload}.${signature}`;
}

function verifyOAuthState(state: string): boolean {
  try {
    const parts = state.split('.');
    if (parts.length !== 3) return false;
    
    const [timestamp, random, receivedSignature] = parts;
    const payload = `${timestamp}.${random}`;
    
    // Verify signature
    const expectedSignature = crypto
      .createHmac('sha256', OAUTH_STATE_SECRET)
      .update(payload)
      .digest('hex');
    
    if (receivedSignature !== expectedSignature) {
      console.error('❌ OAuth state signature mismatch');
      return false;
    }
    
    // Verify timestamp (state should be used within 10 minutes)
    const stateAge = Date.now() - parseInt(timestamp);
    const MAX_AGE = 10 * 60 * 1000; // 10 minutes
    
    if (stateAge > MAX_AGE) {
      console.error('❌ OAuth state expired');
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('❌ Error verifying OAuth state:', error);
    return false;
  }
}

const router = Router();
const IS_PROD = process.env.NODE_ENV === "production";

// Strict rate limiter for authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 attempts per windowMs
  message: 'Too many authentication attempts, please try again after 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // Don't count successful requests
});

// OAuth rate limiter
const oauthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many OAuth attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const getBaseUrl = () => {
  if (IS_PROD) {
    return process.env.BASE_URL || 'https://your-domain.com';
  }
  return 'http://localhost:5055';
};

const getFrontendUrl = () => {
  if (IS_PROD) {
    return process.env.FRONTEND_URL || 'https://your-frontend-domain.com';
  }
  return 'http://localhost:5173';
};

// Configure Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  callbackURL: `${getBaseUrl()}/api/auth/sso/google/callback`
}, async (accessToken: string, refreshToken: string, profile: any, done: any) => {
  try {
  console.log('🔍 Google OAuth callback received');

    const email = profile.emails?.[0]?.value;
    if (!email) {
      console.error('❌ No email found in Google profile');
      return done(new Error('No email found in Google profile'), false);
    }

    // Check if user already exists
    let user = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (user.length === 0) {
      console.log('👤 Creating new user for Google SSO');
      
      // Create new user
      const username = await generateUniqueUsername(email);
      // Set default password for SSO users: Abcde1!
      const defaultPassword = 'Abcde1!';
      const dummyHash = await bcrypt.hash(defaultPassword, 12);
      
      // Check for matching institution based on email domain
      const matchingInstitution = await findInstitutionByEmailDomain(email);
      if (matchingInstitution) {
        console.log(`🏫 Auto-enrolling user to institution: ${matchingInstitution.name}`);
      }
      
      const [newUser] = await db.insert(users)
        .values({
          email,
          username,
          passwordHash: dummyHash,
          statusActive: true,
          institutionId: matchingInstitution?.id ?? null,
          institutionType: matchingInstitution?.type ?? null
        })
        .returning();
      
      user = [newUser];
      console.log(`✅ New user created: ${email}`);
    } else {
      if (!user[0].statusActive) {
        console.log('⚠️ User account is inactive');
        return done(new Error('Account is inactive'), false);
      }
      
      // Check if account should be automatically unlocked for Google OAuth
      await checkAndUnlockAccount(user[0].id);
      
      // SSO Login: Check if user needs institution assignment
      // This handles users who registered via email+password but now login via SSO
      if (!user[0].institutionId) {
        const matchingInstitution = await findInstitutionByEmailDomain(email);
        if (matchingInstitution) {
          console.log(`🏫 Updating existing user with institution: ${matchingInstitution.name}`);
          
          // Update user's institution
          const [updatedUser] = await db
            .update(users)
            .set({
              institutionId: matchingInstitution.id,
              institutionType: matchingInstitution.type
            })
            .where(eq(users.id, user[0].id))
            .returning();
          
          user = [updatedUser];
          console.log(`✅ User institution updated: ${email}`);
        }
      }
    }
    return done(null, user[0]);
    
  } catch (error) {
    console.error('❌ Google OAuth strategy error:', error);
    return done(error, false);
  }
}));

// Configure Passport serialization
passport.serializeUser((user: any, done: any) => {
  done(null, user.id);
});

passport.deserializeUser(async (id: string, done: any) => {
  try {
    const userId = parseInt(id);
    const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (user.length === 0) {
      return done(null, null);
    }
    done(null, user[0]);
  } catch (error) {
    console.error('❌ Error during user deserialization:', error);
    done(error, null);
  }
});

router.post("/register", authLimiter, async (req, res) => {
  const { email, password } = req.body as { email: string; password: string };
  
  if (!email || !password) {
    return res.status(400).json({ 
      error: "Email and password are required",
      code: "MISSING_FIELDS"
    });
  }
  
  if (!validatePasswordComplexity(password)) {
    return res.status(400).json({ 
      error: "Password too weak",
      code: "WEAK_PASSWORD"
    });
  }

  try {
    // Check if user already exists first
    const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (existingUser.length > 0) {
      return res.status(409).json({ 
        error: "Email already exists",
        code: "DUPLICATE_EMAIL"
      });
    }

    const hash = await bcrypt.hash(password, 12);
    const username = await generateUniqueUsername(email);

    // Email+Password registration: No automatic institution assignment
    // Only SSO users get automatic institution assignment
    const [u] = await db.insert(users)
      .values({ 
        email, 
        username, 
        passwordHash: hash,
        statusActive: true,
        institutionId: null,  // Always null for email+password registration
        institutionType: null // Always null for email+password registration
      })
      .returning();

    const token = signSession({ sub: u.id, email: u.email }, 7 * 24 * 60 * 60 * 1000);
    res.cookie("session", token, { 
      httpOnly: true, 
      secure: IS_PROD,
      sameSite: "lax", 
      maxAge: 7 * 24 * 60 * 60 * 1000, 
      path: "/",
      domain: undefined
    });
    
    res.json({ 
      ok: true, 
      user: { id: u.id, email: u.email }
    });
    
  } catch (error: any) {
    console.error("Registration error:", error);
    
    // Handle database constraint violations as backup
    if (error.code === '23505' || // PostgreSQL unique violation
        error.code === 'SQLITE_CONSTRAINT_UNIQUE' || // SQLite unique violation
        error.message?.includes('UNIQUE constraint failed') ||
        error.message?.includes('duplicate key value')) {
      
      return res.status(409).json({ 
        error: "Email already exists",
        code: "DUPLICATE_EMAIL"
      });
    }
    
    res.status(500).json({ 
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});

router.post("/login", authLimiter, async (req, res) => {
  const { email, password, remember } = req.body as { 
    email: string; 
    password: string; 
    remember?: boolean 
  };
  
  if (!email || !password) {
    return res.status(400).json({ 
      error: "Email and password are required",
      code: "MISSING_FIELDS"
    });
  }
  
  try {
    const u = (await db.select().from(users).where(eq(users.email, email)))[0];
    
    // Check if user exists
    if (!u) {
      return res.status(404).json({ 
        error: "Account not found. Please sign up first.",
        code: "USER_NOT_FOUND"
      });
    }
    
    // Check if user has a password (not SSO-only account without password)
    if (!u.passwordHash) {
      return res.status(401).json({ 
        error: "Invalid credentials",
        code: "INVALID_CREDENTIALS"
      });
    }

    if (!u.statusActive) {
      return res.status(401).json({ 
        error: "Account is inactive",
        code: "ACCOUNT_INACTIVE"
      });
    }

    // Check if account should be automatically unlocked
    await checkAndUnlockAccount(u.id);
    
    // Refresh user data after potential unlock
    const refreshedUser = (await db.select().from(users).where(eq(users.id, u.id)))[0];
    await checkLockout(refreshedUser);
    const ok = await bcrypt.compare(password, u.passwordHash);
    
    if (!ok) {
      await onAuthFailure(u.id, email);
      
      // 获取更新后的用户信息以检查失败次数和锁定状态
      const updatedUser = (await db.select().from(users).where(eq(users.id, u.id)))[0];
      
      // 检查是否刚刚被锁定
      if (updatedUser?.lockUntil && new Date() < updatedUser.lockUntil) {
        const remainingMinutes = Math.ceil((updatedUser.lockUntil.getTime() - Date.now()) / 60000);
        return res.status(423).json({ 
          error: "Account temporarily locked",
          code: "ACCOUNT_LOCKED",
          warning: `Your account is locked due to multiple failed login attempts. Please try again in ${remainingMinutes} minutes.`
        });
      }
      
      const warning = getFailedAttemptsWarning(updatedUser?.failedAttempts || 0);
      
      return res.status(401).json({ 
        error: "Invalid credentials",
        code: "INVALID_CREDENTIALS",
        warning: warning
      });
    }

    await onAuthSuccess(u.id);
    const maxAgeMs = remember ? 1000 * 60 * 60 * 24 * 7 : 1000 * 60 * 60 * 2;
    const token = signSession({ sub: u.id, email: u.email }, maxAgeMs);
    res.cookie("session", token, { 
      httpOnly: true, 
      secure: IS_PROD, 
      sameSite: "lax", 
      maxAge: maxAgeMs, 
      path: "/",
      domain: undefined 
    });
    
    // Get institution data if user has one
    const inst = u.institutionId ? 
      (await db.select().from(institutions).where(eq(institutions.id, u.institutionId)))[0] : 
      null;
    
    res.json({ 
      ok: true, 
      user: { 
        id: u.id, 
        email: u.email, 
        username: u.username,
        role: u.role, 
        institutionType: u.institutionType ?? inst?.type ?? null, 
        institutionId: u.institutionId ?? null,
        institutionName: inst?.name ?? null
      } 
    });
    
  } catch (error: any) {
    console.error("Login error:", error);
    
    // Check if this is a lockout error
    if (error.message?.includes('locked') || error.message?.includes('lockout')) {
      // Extract remaining minutes from error message
      const minsMatch = error.message.match(/(\d+) minutes/);
      const remainingMinutes = minsMatch ? parseInt(minsMatch[1]) : 30;
      
      return res.status(423).json({ 
        error: "Account temporarily locked",
        code: "ACCOUNT_LOCKED",
        warning: `Your account is locked due to multiple failed login attempts. Please try again in ${remainingMinutes} minutes.`
      });
    }
    
    res.status(500).json({ 
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});

router.get("/me", async (req, res) => {
  const t = req.cookies?.session as string | undefined;
  if (!t) {
    return res.status(401).json({ 
      error: "No session token",
      code: "NO_TOKEN"
    });
  }
  
  try {
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
    
    if (!u || !u.statusActive) {
      return res.status(401).json({ 
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    
    // hydrate role & institution
    const inst = u.institutionId ? 
      (await db.select().from(institutions).where(eq(institutions.id, u.institutionId)))[0] : 
      null;
      
    res.json({ 
      id: u.id, 
      email: u.email, 
      username: u.username,
      role: u.role, 
      institutionType: u.institutionType ?? inst?.type ?? null, 
      institutionId: u.institutionId ?? null,
      institutionName: inst?.name ?? null
    });
  } catch (error) {
    console.error("Session verification error:", error);
    res.status(401).json({ 
      error: "Invalid session",
      code: "INVALID_SESSION"
    });
  }
});

// Google SSO Routes
router.get("/sso/google", oauthLimiter, (req, res, next) => {
  console.log('🚀 Initiating Google OAuth flow');
  console.log('🔧 Google Client ID configured:', !!process.env.GOOGLE_CLIENT_ID);
  console.log('🔧 Google Client Secret configured:', !!process.env.GOOGLE_CLIENT_SECRET);
  
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.error('❌ Google OAuth credentials not configured');
    return res.status(500).json({ 
      error: "Google OAuth not configured",
      code: "OAUTH_CONFIG_ERROR"
    });
  }
  
  // Generate signed state parameter for CSRF protection (session-independent)
  const state = generateOAuthState();
  console.log('🔍 Generated signed OAuth state:', state.substring(0, 20) + '...');
  
  // No need to store in session - state is self-contained with signature
  passport.authenticate('google', { 
    scope: ['profile', 'email'],
    accessType: 'offline',
    prompt: 'consent',
    state: state  // Pass signed state parameter to OAuth provider
  })(req, res, next);
});

router.get("/sso/google/callback", 
  passport.authenticate('google', { 
    failureRedirect: `${getFrontendUrl()}/login?error=google_auth_failed`,
    failureMessage: true
  }),
  async (req, res) => {
    try {
      console.log('✅ Google OAuth callback successful');
      
      // CRITICAL: Verify signed state parameter to prevent CSRF attacks
      const receivedState = req.query.state as string;
      
      console.log('🔍 Received state:', receivedState?.substring(0, 20) + '...');
      
      if (!receivedState) {
        console.error('❌ No OAuth state received');
        return res.redirect(`${getFrontendUrl()}/login?error=missing_state`);
      }
      
      // Verify state signature and timestamp (no session needed)
      const isValidState = verifyOAuthState(receivedState);
      
      if (!isValidState) {
        console.error('❌ OAuth state verification failed - potential CSRF attack or expired state');
        console.error('  Received state:', receivedState);
        return res.redirect(`${getFrontendUrl()}/login?error=invalid_state`);
      }
      
      console.log('✅ State signature and timestamp verified successfully');
      
      // req.user is set by passport after successful authentication
      const user = req.user as any;
      if (!user) {
        console.error('❌ No user found after Google authentication');
        return res.redirect(`${getFrontendUrl()}/login?error=no_user_data`);
      }
      
      console.log('✅ User authenticated:', user.email);
      
      // Create session token
      const token = signSession(
        { sub: user.id, email: user.email }, 
        7 * 24 * 60 * 60 * 1000 // 7 days
      );
      
      // Set session cookie directly - NO TOKEN IN URL
      res.cookie("session", token, { 
        httpOnly: true, 
        secure: IS_PROD, // Use environment-based secure flag
        sameSite: "lax", 
        maxAge: 7 * 24 * 60 * 60 * 1000, 
        path: "/"
      });
      

      const inst = user.institutionId ? 
        (await db.select().from(institutions).where(eq(institutions.id, user.institutionId)))[0] : 
        null;
      
      const institutionType = user.institutionType ?? inst?.type ?? null;
      let dashboardPath = "/dashboard"; // default
      
      if (institutionType === "GOVERNMENT") {
        dashboardPath = "/gov-dashboard";
      } else if (institutionType === "UNIVERSITY") {
        dashboardPath = "/edu-dashboard";
      } else if (institutionType === "COMPANY") {
        dashboardPath = "/bus-dashboard";
      } else if (institutionType === "NGO") {
        dashboardPath = "/indv-dashboard";
      }
      
      res.redirect(`${getFrontendUrl()}${dashboardPath}?token=${encodeURIComponent(token)}`);
      
    } catch (error) {
      console.error('❌ Google OAuth callback error:', error);
      res.redirect(`${getFrontendUrl()}/login?error=callback_error`);
    }
  }
);

router.post("/logout", async (req, res) => {
  try {
    // Clear the session cookie
    res.clearCookie("session", { 
      path: "/",
      httpOnly: true,
      secure: IS_PROD,
      sameSite: "lax"
    });
    
    // If using passport sessions, destroy them
    if (req.session && req.session.destroy) {
      req.session.destroy((err: any) => {
        if (err) {
          console.error('Session destruction error:', err);
        }
      });
    }
    
    res.json({ ok: true });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ 
      error: "Logout failed",
      code: "LOGOUT_ERROR"
    });
  }
});

router.get("/config", (req, res) => {
  if (!IS_PROD) { 
    res.json({
      googleConfigured: !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET,
      environment: process.env.NODE_ENV,
      baseUrl: getBaseUrl(),
      frontendUrl: getFrontendUrl(),
      callbackUrl: `${getBaseUrl()}/api/auth/sso/google/callback`
    });
  } else {
    res.status(404).end();
  }
});

// Check account lockout status
router.get("/lockout-status/:email", async (req, res) => {
  const { email } = req.params;
  
  if (!email) {
    return res.status(400).json({ 
      error: "Email is required",
      code: "MISSING_EMAIL"
    });
  }
  
  try {
    const u = (await db.select().from(users).where(eq(users.email, email)))[0];
    
    if (!u) {
      return res.status(404).json({ 
        error: "User not found",
        code: "USER_NOT_FOUND"
      });
    }
    
    const isLocked = u.lockUntil && new Date() < u.lockUntil;
    const remainingMinutes = isLocked ? Math.ceil((u.lockUntil!.getTime() - Date.now()) / 60000) : 0;
    
    res.json({
      isLocked,
      failedAttempts: u.failedAttempts,
      lockUntil: u.lockUntil,
      remainingMinutes: isLocked ? remainingMinutes : 0
    });
    
  } catch (error) {
    console.error("Lockout status check error:", error);
    res.status(500).json({ 
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});

// Check if user has default SSO password
router.get("/check-default-password", async (req, res) => {
  try {
    const t = req.cookies?.session as string | undefined;
    if (!t) {
      return res.status(401).json({ 
        error: "Not authenticated",
        code: "NO_TOKEN"
      });
    }
    
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
    
    if (!u || !u.statusActive) {
      return res.status(401).json({ 
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    
    if (!u.passwordHash) {
      return res.json({ hasDefaultPassword: false });
    }
    
    // Check if password is the default SSO password
    const defaultPassword = 'Abcde1!';
    const isDefaultPassword = await bcrypt.compare(defaultPassword, u.passwordHash);
    
    res.json({ hasDefaultPassword: isDefaultPassword });
    
  } catch (error: any) {
    console.error("Check default password error:", error);
    res.status(500).json({ 
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});

// Create a session for the demo user and bypass password verification
router.post("/demo-login", async (req, res) => {
  const { email } = req.body as { email: string };
  
  if (!email) {
    return res.status(400).json({ 
      error: "Email is required",
      code: "MISSING_EMAIL"
    });
  }
  
  try {
    const demoEmails = [
      'demo.individual@ekolearn.com',
      'demo.business@ekolearn.com', 
      'demo.government@ekolearn.com',
      'demo.university@ekolearn.com'
    ];
    
    if (!demoEmails.includes(email)) {
      return res.status(400).json({ 
        error: "Invalid demo user email",
        code: "INVALID_DEMO_EMAIL"
      });
    }
    
    const u = (await db.select().from(users).where(eq(users.email, email)))[0];
    
    if (!u) {
      return res.status(404).json({ 
        error: "Demo user not found",
        code: "DEMO_USER_NOT_FOUND"
      });
    }
    
    if (!u.statusActive) {
      return res.status(401).json({ 
        error: "Demo user account is inactive",
        code: "DEMO_ACCOUNT_INACTIVE"
      });
    }
    
    const maxAgeMs = 7 * 24 * 60 * 60 * 1000;
    const token = signSession({ sub: u.id, email: u.email }, maxAgeMs);
    
    res.cookie("session", token, { 
      httpOnly: true, 
      secure: false, 
      sameSite: "lax", 
      maxAge: maxAgeMs, 
      path: "/"
    });
    
    const inst = u.institutionId ? 
      (await db.select().from(institutions).where(eq(institutions.id, u.institutionId)))[0] : 
      null;
    
    res.json({ 
      ok: true, 
      user: { 
        id: u.id, 
        email: u.email, 
        username: u.username,
        role: u.role, 
        institutionType: u.institutionType ?? inst?.type ?? null, 
        institutionId: u.institutionId ?? null 
      } 
    });
    
  } catch (error: any) {
    console.error("Demo login error:", error);
    res.status(500).json({ 
      error: "Demo login failed",
      code: "DEMO_LOGIN_ERROR"
    });
  }
});

// Set password endpoint
router.post("/set-password", authLimiter, async (req, res) => {
  const { currentPassword, newPassword } = req.body as { 
    currentPassword: string; 
    newPassword: string; 
  };
  
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ 
      error: "Current password and new password are required",
      code: "MISSING_FIELDS"
    });
  }
  
  if (!validatePasswordComplexity(newPassword)) {
    return res.status(400).json({ 
      error: "New password does not meet complexity requirements",
      code: "WEAK_PASSWORD"
    });
  }
  
  try {
    // Get user from session
    const t = req.cookies?.session as string | undefined;
    if (!t) {
      return res.status(401).json({ 
        error: "Not authenticated",
        code: "NO_TOKEN"
      });
    }
    
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq(users.id, userId)))[0];
    
    if (!u || !u.statusActive) {
      return res.status(401).json({ 
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    
    if (!u.passwordHash) {
      return res.status(400).json({ 
        error: "This account uses SSO and cannot set a password",
        code: "SSO_ACCOUNT"
      });
    }
    
    // Verify current password
    const ok = await bcrypt.compare(currentPassword, u.passwordHash);
    if (!ok) {
      return res.status(401).json({ 
        error: "Current password is incorrect",
        code: "INVALID_PASSWORD"
      });
    }
    
    // Hash and update new password
    const newHash = await bcrypt.hash(newPassword, 12);
    await db.update(users)
      .set({ passwordHash: newHash })
      .where(eq(users.id, userId));
    
    console.log(`✅ Password updated for user: ${u.email}`);
    
    res.json({ 
      ok: true,
      message: "Password updated successfully"
    });
    
  } catch (error: any) {
    console.error("Set password error:", error);
    
    if (error.message?.includes('Invalid') || error.message?.includes('token')) {
      return res.status(401).json({ 
        error: "Invalid session",
        code: "INVALID_SESSION"
      });
    }
    
    res.status(500).json({ 
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});

export default router;