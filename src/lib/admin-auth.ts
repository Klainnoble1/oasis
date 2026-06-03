import {
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { cookies } from "next/headers";

export const adminCookieName = "oasis-admin-session";

function safeCompare(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function sign(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  return createHmac("sha256", secret).update(value).digest("base64url");
}

export function validateAdminCredentials(username: string, password: string) {
  const configuredUsername = process.env.ADMIN_USERNAME;
  const configuredPassword = process.env.ADMIN_PASSWORD;
  return Boolean(
    configuredUsername &&
      configuredPassword &&
      safeCompare(username, configuredUsername) &&
      safeCompare(password, configuredPassword),
  );
}

export function createAdminToken() {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 12;
  const payload = `${expiresAt}.${randomBytes(16).toString("base64url")}`;
  return `${payload}.${sign(payload)}`;
}

export function validateAdminToken(token?: string) {
  if (!token) return false;
  const [expiresAt, nonce, signature] = token.split(".");
  if (!expiresAt || !nonce || !signature || Number(expiresAt) < Date.now()) {
    return false;
  }
  return safeCompare(signature, sign(`${expiresAt}.${nonce}`));
}

export async function isAdminAuthenticated() {
  return validateAdminToken((await cookies()).get(adminCookieName)?.value);
}
