# Tech Setup Doc

## 1 Prereqs

- Node.js & npm, SQLite3 (can be installed on macOS via Homebrew: `brew install node sqlite`)
- Optional tools/services (only needed if you test these features):
  - MailHog – for local email debugging.
  - Stripe test keys – required only if you want to test payment flows.
  - SendGrid test keys – required only if you want to test email delivery.
  - OpenAI API key – required only if you want to test AI-related features.

---

## 2 Backend Setup

### 2.1 Install
```bash
cd GreenQuestTracker
npm install
```

### 2.2 `.env`
Create a root `.env` file:

```bash
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:5173
FRONTEND_URL=http://localhost:5173

DATABASE_URL=sqlite:./ekoverse.db
JWT_SECRET=dev-jwt-secret

SMTP_HOST=localhost
SMTP_PORT=1025
SMTP_SECURE=false
EMAIL_FROM="EkoEarn <no-reply@ekoearn.local>"

WS_ORIGIN=ws://localhost:3000
LEAFY_WS_URL=ws://localhost:3000
WS_HOST=127.0.0.1
WS_PORT=5055
WS_PATH=/ws

OPENAI_API_KEY=sk-xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
SENDGRID_API_KEY=SG.dummy_dev_key
SENDGRID_FROM=no-reply@ekoearn.local
```

### 2.3 dotenv

```bash
npm install dotenv
```

Then at the top of `server/index.ts`, add:

```bash
import 'dotenv/config'
```

### 2.4 DB Init

```bash
sqlite3 ekoverse.db < migrate-ekoverse.sql
sqlite3 ekoverse.db ".tables"
```

### 2.5 Modify `server/index.ts`

```bash
const port = 5000;
server.listen({
  port,
  host: "0.0.0.0",
  reusePort: true,
}, () => {
  log(`serving on port ${port}`);
});
```

to:

```bash
const port = process.env.WS_PORT ? Number(process.env.WS_PORT) : 5055;

server.listen({
  port,
  host: process.env.WS_HOST || "127.0.0.1",
}, () => {
  log(`serving on ${process.env.WS_HOST || "127.0.0.1"}:${port}`);
});
```

### 2.6 Run Backend (WS)

```bash
cd GreenQuestTracker
npx tsx watch server/index.ts
```

Expected:

```bash
Initializing WebSocket server on path: /ws
serving on 127.0.0.1:5055
```

---

## 3 Frontend

### 3.1 `.env`
Create a client-side `client/.env`:

```bash
VITE_WS_URL=ws://127.0.0.1:5055/ws
VITE_STRIPE_PUBLIC_KEY=pk_test_dummy_key
```

### 3.2 Run Frontend

```bash
cd GreenQuestTracker
npx vite --config vite.config.ts
```
Open: http://localhost:5173/

## 4 Verify

* DevTools → Network → WS → ws://127.0.0.1:5055/ws (state = 101)
* If charts empty, add some Scope 3 entries


