import jwt from "jsonwebtoken";

// Validate JWT_SECRET at startup
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    'CRITICAL SECURITY ERROR: JWT_SECRET environment variable is not set. ' +
    'This is required for secure session management. ' +
    'Please set JWT_SECRET to a strong random string (at least 32 characters).'
  );
}

if (JWT_SECRET.length < 32) {
  console.warn(
    '⚠️  SECURITY WARNING: JWT_SECRET is shorter than recommended (32 characters). ' +
    'Please use a longer, more secure secret key.'
  );
}

// Additional validation for common weak secrets
const WEAK_SECRETS = ['secret', 'password', 'jwt_secret', '12345', 'test', 'dev', 'development'];
if (WEAK_SECRETS.includes(JWT_SECRET.toLowerCase())) {
  throw new Error(
    'CRITICAL SECURITY ERROR: JWT_SECRET is set to a commonly known weak value. ' +
    'Please use a strong, unique random string.'
  );
}

export function signSession(payload: object, maxAgeMs: number) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: Math.floor(maxAgeMs / 1000) });
}

export function verifySession(token: string) {
  return jwt.verify(token, JWT_SECRET) as any;
}