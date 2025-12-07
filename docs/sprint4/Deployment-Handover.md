### **6. Tech Setup, Deployment and Credentials Access Information**

This section provides essential information for setting up the EkoEarn platform in both local development and cloud production environments. It includes environment requirements, configuration steps, and guidance on accessing deployment credentials.

---

#### 1. Local Development Setup

**Environment Requirements:**

Before starting local development, ensure the following tools and software are installed on your machine:

* **Git**: Version control command-line tools
* **Node Version Manager (NVM)**: For managing Node.js versions
* **Node.js**: Version 20.16.11 or later (install via NVM)
* **npm**: Installed automatically with Node.js
* **PostgreSQL**: Local instance or cloud database (e.g., NeonDB)
* **IDE**: Visual Studio Code or similar development environment

**Verification Commands:**
```bash
git -v
nvm -v
node -v
npm -v
```

**Installation Steps:**

1. **Install Node.js via NVM:**
```bash
   nvm install 20.16.11
   nvm use 20.16.11
```

2. **Clone the Repository:**
```bash
   git clone https://github.com/COMP90082-2025-sem2/EE-Koala.git
   cd EE-Koala
```

3. **Install Dependencies:**
```bash
   cd src
   npm install
```

4. **Initialize Database Schema:**
```bash
   npm run db:push
```
   This command synchronizes the database schema defined in `shared/schema.ts` with your connected PostgreSQL instance.

**Environment Configuration (`.env`):**

The `.env` file is included in the repository and contains all necessary environment variables for local development:

* Database connection URL (`DB_URL`)
* Server and client port numbers
* API keys for third-party services (Google OAuth, Cloudinary, Stripe, SendGrid, OpenAI)
* Root paths and application secrets

**Important Security Note**: The `.env` file contains sensitive credentials and should not be committed to version control in production scenarios. For local development handover, the file is provided as-is. If you do not see a `.env` file in your local repository, contact the development team immediately.

**Optional Services (for feature testing):**

* **MailHog**: Local email debugging
* **Stripe Test Keys**: Payment flow testing
* **SendGrid Test Keys**: Email delivery testing
* **OpenAI API Key**: AI-powered features (Leafy assistant, Eco Mirror)

**Starting the Application:**

The application requires two separate terminal sessions:

**Terminal 1 - Backend Server:**
```bash
cd src
npx tsx watch server/index.ts
```
Expected output:
```
Initializing WebSocket server on path: /ws
serving on 127.0.0.1:5055
```

**Terminal 2 - Frontend Client:**
```bash
cd src
npx vite --config vite.config.ts
```
Access the application at: `http://localhost:5173/`

**Complete Setup Documentation:**

For detailed step-by-step instructions, refer to the comprehensive technical setup guide: `/docs/Tech-Setup-Doc.md`

---

#### 2. Cloud Deployment

**Deployment Platform:**

**Accessing the Replit Deployment Platform:**

Our development team's version of the EkoEarn platform is hosted at the following Replit link:

* **Replit Project URL**: [https://replit.com/join/mkzkzbkkrl-zz9078](https://replit.com/join/mkzkzbkkrl-zz9078)

**How to Use the Replit Platform:**

1. **Access**: Navigate to the Replit project URL
2. **View Code**: Access all project files in the left file explorer panel
3. **Monitor Logs**: Check the Console tab at the bottom to view server logs and deployment status
4. **Manage Secrets (env)**: Click the lock icon in the left sidebar to view/edit environment variables
5. **Restart Application**: Click the "Run" button at the top to restart the server if needed


The EkoEarn platform is deployed with the following configuration:

* **Production URL**: https://capstone-ekoearn-comp90082.replit.app/
* **Database**: NeonDB (PostgreSQL cloud instance)
* **File Storage**: Cloudinary (evidence uploads, media assets)
* **Authentication**: Google OAuth 2.0
* **Payment Processing**: Stripe
* **Email Delivery**: SendGrid

**Environment Variables Configuration:**

Unlike local development which uses a `.env` file, the Replit deployment stores all environment variables directly in Replit's **Secrets** management interface. To configure the cloud environment:

1. Access the Replit project workspace
2. Navigate to the **Secrets** panel (lock icon in the left sidebar)
3. Transfer all key-value pairs from the repository's `.env` file into Replit Secrets
4. Ensure all database URLs, API keys, and authentication secrets are correctly mapped

**Key Environment Variables Required:**

* `DB_URL`: NeonDB PostgreSQL connection string
* `GOOGLE_OAUTH_CLIENT_ID` / `GOOGLE_OAUTH_CLIENT_SECRET`: SSO authentication
* `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`: File storage
* `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY`: Payment processing
* `SENDGRID_API_KEY`: Email delivery
* `OPENAI_API_KEY`: AI features (optional)
* `SESSION_SECRET`: Secure session management

**Deployment Process:**

The Replit platform automatically builds and deploys the application when changes are pushed to the `deploy` branch. No manual build commands are required. The application restarts automatically upon detecting code changes.

**Access and Monitoring:**

* **Replit Console**: Monitor server logs, resource usage, and deployment status
* **Database Management**: Access NeonDB dashboard for schema inspection and query execution
* **Cloudinary Dashboard**: Monitor file storage usage and uploaded assets

---

#### 3. Credentials and Access Information Detail

**Credentials Location:**

All sensitive credentials, API keys, and service endpoints are securely stored in:

* **Local Development**: `.env` file in the repository root (`/src/.env`)
* **Cloud Deployment**: Replit **Secrets** management interface

**Services Requiring Credentials:**

| Service | Purpose | Credential Location |
| --- | --- | --- |
| NeonDB PostgreSQL | Database connection | `DB_URL` in `.env` / Replit Secrets |
| Google OAuth | SSO authentication | `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` |
| Cloudinary | Evidence/media storage | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` |
| Stripe | Payment processing | `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY` |
| SendGrid | Email delivery | `SENDGRID_API_KEY` |
| OpenAI | AI features | `OPENAI_API_KEY` |

**Accessing Credentials:**

1. **For Local Development**: Open the `.env` file in the `/src` directory
2. **For Cloud Deployment**: Access Replit project → Secrets panel → View all environment variables
3. **For Database Access**: Use the `DB_URL` connection string with any PostgreSQL client (e.g., pgAdmin, DBeaver, Drizzle Studio)

**Credential Management Best Practices:**

* **Never commit** `.env` files containing production credentials to public repositories
* **Rotate credentials** regularly, especially for third-party API keys
* **Document credential updates** in team communication channels when keys are regenerated
* **Maintain separate credentials** for development, staging, and production environments

**Support and Troubleshooting:**

If you encounter any of the following issues:

* Missing or invalid credentials
* Expired API keys or authentication tokens
* Database connection failures
* Service access restrictions

**Contact the development team immediately** for credential verification, regeneration, or access provisioning. The original development team maintains administrative access to all third-party services and can assist with credential-related issues.

---

**Additional Resources:**

* **Detailed Local Setup Guide**: `/docs/Tech-Setup-Doc.md`
* **Deployment Branch**: `deploy` branch in GitHub repository
* **Database Schema Documentation**: `src/shared/schema.ts`
* **API Endpoint Reference**: Section 3.4 (API Overview) of this handover document