import crypto from 'crypto';
import { User, UserRole } from './types';

const AUTH_SECRET = process.env.AUTH_SECRET || 'time-engineering-plc-super-secure-production-jwt-secret-key-2026';

export function hashPassword(password: string, existingSalt?: string): { hash: string; salt: string } {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return { hash, salt };
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  if (!password || !hash || !salt) return false;
  const computed = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(computed, 'hex'));
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  exp: number;
}

export function createSessionToken(user: User, expiresInHours: number = 24): string {
  const exp = Math.floor(Date.now() / 1000) + expiresInHours * 3600;
  const payload: SessionPayload = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    exp,
  };
  const json = JSON.stringify(payload);
  const base64Payload = Buffer.from(json).toString('base64url');
  const signature = crypto
    .createHmac('sha256', AUTH_SECRET)
    .update(base64Payload)
    .digest('base64url');
  return `${base64Payload}.${signature}`;
}

export function verifySessionToken(token: string): { valid: boolean; payload?: SessionPayload } {
  try {
    if (!token || !token.includes('.')) return { valid: false };
    const [base64Payload, signature] = token.split('.');
    const expectedSig = crypto
      .createHmac('sha256', AUTH_SECRET)
      .update(base64Payload)
      .digest('base64url');

    if (signature !== expectedSig) {
      return { valid: false };
    }

    const json = Buffer.from(base64Payload, 'base64url').toString('utf-8');
    const payload: SessionPayload = JSON.parse(json);

    if (payload.exp && Math.floor(Date.now() / 1000) > payload.exp) {
      return { valid: false }; // Expired
    }

    return { valid: true, payload };
  } catch (err) {
    return { valid: false };
  }
}

