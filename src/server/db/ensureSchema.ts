// server/db/ensureSchema.ts
import { neon } from "@neondatabase/serverless";
export async function ensureAuthSchema() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
  }
  const masked = (process.env.DATABASE_URL || "").replace(/:.+@/, "://****:****@");
  console.log("[DB] ensureAuthSchema on", masked);

  const sql = neon(process.env.DATABASE_URL);

  try {
    await sql/*sql*/`CREATE EXTENSION IF NOT EXISTS pgcrypto;`;
  } catch (e) {
    console.warn("[DB] pgcrypto extension not created (ignored):", (e as Error).message);
  }
  await sql/*sql*/`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname='user_role') THEN
        CREATE TYPE user_role AS ENUM ('ADMIN','STAFF','STUDENT','CITIZEN','UNASSIGNED');
      END IF;
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname='institution_type') THEN
        CREATE TYPE institution_type AS ENUM ('GOVERNMENT','UNIVERSITY','COMPANY','NGO');
      END IF;
    END$$;
  `;
  const userReg = await sql/*sql*/`SELECT to_regclass('public.users') AS oid;`;
  const usersExists = userReg?.[0]?.oid !== null;

  if (!usersExists) {
    console.warn("[DB] table public.users not found — skip adding columns. (If your user table name differs, adjust ensureSchema.ts)");
  } else {
    await sql/*sql*/`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='password_hash'
        ) THEN
          ALTER TABLE users ADD COLUMN password_hash varchar(255);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='role'
        ) THEN
          ALTER TABLE users ADD COLUMN role user_role NOT NULL DEFAULT 'UNASSIGNED';
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='institution_id'
        ) THEN
          ALTER TABLE users ADD COLUMN institution_id uuid;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='institution_type'
        ) THEN
          ALTER TABLE users ADD COLUMN institution_type institution_type;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='status_active'
        ) THEN
          ALTER TABLE users ADD COLUMN status_active boolean NOT NULL DEFAULT true;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='failed_attempts'
        ) THEN
          ALTER TABLE users ADD COLUMN failed_attempts integer NOT NULL DEFAULT 0;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='lock_until'
        ) THEN
          ALTER TABLE users ADD COLUMN lock_until timestamptz;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='created_at'
        ) THEN
          ALTER TABLE users ADD COLUMN created_at timestamptz DEFAULT now();
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='updated_at'
        ) THEN
          ALTER TABLE users ADD COLUMN updated_at timestamptz DEFAULT now();
        END IF;
      END$$;
    `;
    await sql/*sql*/`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.table_constraints
          WHERE table_name='users'
            AND constraint_name='users_institution_fk'
            AND constraint_type='FOREIGN KEY'
        ) THEN
          BEGIN
            ALTER TABLE users
              ADD CONSTRAINT users_institution_fk
              FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL;
          EXCEPTION WHEN undefined_table THEN
            NULL;
          END;
        END IF;
      END$$;
    `;

    await sql/*sql*/`CREATE INDEX IF NOT EXISTS idx_users_institution ON users(institution_id);`;
  }
  await sql/*sql*/`
    CREATE TABLE IF NOT EXISTS institutions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name varchar(255) NOT NULL,
      type institution_type NOT NULL,
      saml_entity_id varchar(512),
      saml_sso_url varchar(1024),
      saml_cert text,
      sso_enabled boolean NOT NULL DEFAULT false
    );
  `;
  await sql/*sql*/`CREATE INDEX IF NOT EXISTS idx_institutions_sso_enabled ON institutions(sso_enabled);`;

  if (usersExists) {
    await sql/*sql*/`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.table_constraints
          WHERE table_name='users'
            AND constraint_name='users_institution_fk'
            AND constraint_type='FOREIGN KEY'
        ) THEN
          ALTER TABLE users
            ADD CONSTRAINT users_institution_fk
            FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL;
        END IF;
      END$$;
    `;
  }

  // 5) admin_audit_logs
  await sql/*sql*/`
    CREATE TABLE IF NOT EXISTS admin_audit_logs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      admin_id uuid NOT NULL,
      action varchar(128) NOT NULL,
      target_user_id uuid,
      details jsonb,
      created_at timestamptz DEFAULT now()
    );
  `;

  // 6) password_reset_tokens
  await sql/*sql*/`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL,
      token_hash varchar(255) NOT NULL,
      expires_at timestamptz NOT NULL,
      used boolean NOT NULL DEFAULT false,
      created_at timestamptz DEFAULT now()
    );
  `;
  await sql/*sql*/`CREATE INDEX IF NOT EXISTS idx_prt_user ON password_reset_tokens(user_id);`;
  await sql/*sql*/`CREATE INDEX IF NOT EXISTS idx_prt_expires ON password_reset_tokens(expires_at);`;

  console.log("[DB] ensureAuthSchema done");
}
