# Code Review #2: Google SSO Integration in Authentication System

- **Author:** Larissa
- **Primary Reviewer:** Tony
- **Secondary Reviewer:** Joshua (Frontend integration)
- **AI Tools:** Cursor 
- **Date Created:** September 18, 2025, 10:15 AM
- **Date Merged:** September 20, 2025, 4:30 PM
- **Files Changed:** auth.ts (additions for SSO)
- **Lines Added/Removed:** +195/-12
- **Related Task:** T2/T41 - SSO Integration (partial US1)

## Initial Submission Analysis

### Critical Issues Identified

#### Issue 1: Environment-Specific URL Handling
```typescript
// Lines 17-28 - Problematic URL configuration
const getBaseUrl = () => {
  if (IS_PROD) {
    return process.env.BASE_URL || 'https://your-domain.com';  // ❌ Hardcoded fallback
  }
  return 'http://localhost:5055';
};

const getFrontendUrl = () => {
  if (IS_PROD) {
    return process.env.FRONTEND_URL || 'https://your-frontend-domain.com'; // ❌ Generic fallback
  }
  return 'http://localhost:5173';
};
```

#### Issue 2: Security Vulnerability - Token in URL
```typescript
// Line 324 - Token exposed in URL
res.redirect(`${getFrontendUrl()}/?token=${encodeURIComponent(token)}`);
// ❌ CRITICAL: JWT token visible in browser history, server logs, referrer headers
```

#### Issue 3: Inconsistent Cookie Security Settings
```typescript
// Lines 141, 212, 318 - Mixed security configurations
res.cookie("session", token, { 
  httpOnly: true, 
  secure: false,  // ❌ Always false, even in production
  sameSite: "lax", 
  maxAge: 7 * 24 * 60 * 60 * 1000, 
  path: "/",
  domain: undefined  // ❌ Undefined domain could cause issues
});
```

#### Issue 4: Password Storage Antipattern
```typescript
// Line 58-59 - Storing password twice
password: dummyHash,
passwordHash: dummyHash,  // ❌ Redundant field, migration debt
```

## AI Analysis Results

### Cursor Suggestions
- **Line 324:** "Consider using state parameter instead of token in URL"
- **Line 141:** "secure flag should be IS_PROD not hardcoded false"
- **Line 58:** "Remove deprecated password field"

### Cursor Findings
| Issue ID | Line | Category | Severity | Description |
|----------|------|----------|----------|-------------|
| SQ-3421 | 324 | Security | Critical | Sensitive data exposed in URL |
| SQ-3422 | 141 | Security | High | Insecure cookie in production |
| SQ-3423 | 384 | Security | Medium | Debug endpoint exposed in production |
| SQ-3424 | 58-59 | Maintainability | Low | Duplicate data storage |
| SQ-3425 | 47-52 | Code Smell | Low | Inconsistent error handling |

### Human Review Comments
### Primary Reviewer: Tony (September 18, 11:30 AM)
```markdown
**Line 324** - 🔴 BLOCKING: Major security issue! Token in URL is visible in:
- Browser history
- Server access logs  
- HTTP referrer headers
- Browser extensions
This needs immediate fix. Use POST with state parameter or temporary server-side storage.

**Lines 141, 212, 318** - 🔴 BLOCKING: Cookie secure flag MUST be true in production.
Change to: secure: IS_PROD

**Line 384-395** - 🟡 Important: /config endpoint returns sensitive data. 
Even with IS_PROD check, this shouldn't exist in production code.

**Line 58-59** - 🟡 Technical debt: We're storing password hash twice. 
This is from our schema migration issues. Track for cleanup.

**Lines 47-52** - 🟢 Suggestion: Username generation for SSO users is good, 
but consider allowing users to customize later.

✅ Good: Proper use of passport strategy
✅ Good: Account status checks for SSO users
```

### Secondary Reviewer: Joshua (September 18, 2:15 PM)
```markdown
**Line 324** - 💭 Frontend perspective: Token in URL will cause issues with:
- React Router (will treat as route param)
- Browser back button behavior
- Social media preview crawlers

**Line 77** - 🟢 Suggestion: Add failure reasons to help users:
Instead of generic "google_auth_failed", specify:
- email_not_verified
- account_suspended
- domain_not_allowed

**Missing** - 🟡 Where's the logout cleanup for passport sessions?
Need to destroy passport session on logout.
```

## Critical Thinking Discussion

### Q1: Why Google OAuth over SAML for enterprise SSO?
**Author (Larissa):** Starting with Google as it's simpler and covers education sector
**Tony:** But universities use SAML/Shibboleth, enterprises use SAML/ADFS
**Keith (via Slack):** "University of Melbourne requires Shibboleth, government needs their SSO"
**Team Research:**
- Google OAuth: Good for SMBs and individual users
- SAML: Required for enterprise and education
- OpenID Connect: Modern alternative to SAML
**Decision:** Implement Google OAuth first for MVP, SAML in Sprint 4

### Q2: How do we handle the token transmission securely?
**Author (Larissa):** URL parameter was quickest implementation
**Joshua:** Major security concern - visible everywhere
**Zoe (Security research):**
- Option A: Server-side session storage with redirect
- Option B: Encrypted state parameter with short TTL
- Option C: POST message to frontend window
**Team Investigation:**
- Tested server-side Redis storage: 15ms overhead
- State parameter approach: More complex but stateless
**Resolution:** Use Redis for temporary token storage (5-minute TTL)

### Q3: Should we auto-create accounts for SSO users?
**Author (Larissa):** Currently auto-creating on first login
**Tony:** What about email verification? License seats?
**Business Context (Keith):** "Enterprises want to pre-provision users"
**Considerations:**
- Auto-create: Smooth UX, but potential abuse
- Pre-provisioning: More control, but setup overhead
- Hybrid: Auto-create with domain whitelist
**Decision:** Implement domain whitelist for auto-creation

### Q4: How do we handle SSO session vs application session?
**Author (Larissa):** Currently independent sessions
**AI Suggestion:** Implement Single Logout (SLO)
**Team Discussion:**
- SLO adds complexity
- Users expect persistent app sessions
- Security vs convenience tradeoff
**Decision:** Keep independent for now, document limitation

## Resolution

### Updated Implementation (September 19-20)

#### Secure Token Transmission
```typescript
// New approach using server-side storage
router.get("/sso/google/callback", 
  passport.authenticate('google', { 
    failureRedirect: `${getFrontendUrl()}/login?error=google_auth_failed`,
    failureMessage: true
  }),
  async (req, res) => {
    try {
      const user = req.user as any;
      if (!user) {
        return res.redirect(`${getFrontendUrl()}/login?error=no_user_data`);
      }
      
      // Create session token
      const token = signSession(
        { sub: user.id, email: user.email }, 
        7 * 24 * 60 * 60 * 1000
      );
      
      // Store token in Redis with short TTL
      const stateKey = crypto.randomBytes(32).toString('hex');
      await redis.setex(`sso:state:${stateKey}`, 300, token); // 5 min TTL
      
      // Set secure session cookie
      res.cookie("session", token, { 
        httpOnly: true, 
        secure: IS_PROD, // ✅ Fixed
        sameSite: IS_PROD ? "none" : "lax", // ✅ Handle cross-origin in prod
        maxAge: 7 * 24 * 60 * 60 * 1000, 
        path: "/",
        domain: IS_PROD ? '.ekoearn.com' : undefined // ✅ Explicit domain
      });
      
      // Redirect with state key only
      res.redirect(`${getFrontendUrl()}/auth/callback?state=${stateKey}`);
      
    } catch (error) {
      console.error('❌ Google OAuth callback error:', error);
      res.redirect(`${getFrontendUrl()}/login?error=callback_error`);
    }
  }
);

// New endpoint to exchange state for token
router.post("/auth/exchange-state", async (req, res) => {
  const { state } = req.body;
  
  if (!state) {
    return res.status(400).json({ error: "State required" });
  }
  
  try {
    const token = await redis.get(`sso:state:${state}`);
    if (!token) {
      return res.status(401).json({ error: "Invalid or expired state" });
    }
    
    // Delete state after use (one-time use)
    await redis.del(`sso:state:${state}`);
    
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: "State exchange failed" });
  }
});
```

#### Domain Whitelist Implementation
```typescript
const ALLOWED_SSO_DOMAINS = (process.env.SSO_ALLOWED_DOMAINS || '')
  .split(',')
  .filter(Boolean);

// In Google strategy
const email = profile.emails?.[0]?.value;
const domain = email.split('@')[1];

if (ALLOWED_SSO_DOMAINS.length > 0 && !ALLOWED_SSO_DOMAINS.includes(domain)) {
  return done(new Error(`Domain ${domain} not authorized for SSO`), false);
}
```

### Tests Added
- ✅ 12 integration tests for OAuth flow
- ✅ 8 security tests for token handling
- ✅ 6 tests for domain whitelist
- ✅ 10 tests for session management
- ✅ Error scenario coverage

### Security Improvements
- ✅ Token removed from URL
- ✅ Secure cookies in production
- ✅ Domain whitelist for SSO
- ✅ Config endpoint removed
- ✅ Rate limiting added to OAuth endpoints

## Lessons Learned

### What Went Well
1. Passport.js integration was straightforward
2. Team identified critical security issue quickly
3. AI tools caught cookie security configuration

### What Could Improve
1. Security review should happen at design phase
2. Need SSO testing environment earlier
3. Should have considered enterprise requirements initially

