import "server-only";

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_PAYLOAD = "letter-access-v1";
const SECRET_CODE = "2709";

function getCookieSecret() {
  const secret = process.env.COOKIE_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("COOKIE_SECRET must contain at least 32 characters.");
  }

  return secret;
}

export function isSecretCodeCorrect(submittedCode: string) {
  const submittedDigest = createHash("sha256").update(submittedCode).digest();
  const expectedDigest = createHash("sha256").update(SECRET_CODE).digest();

  return timingSafeEqual(submittedDigest, expectedDigest);
}

export function createAccessToken() {
  const signature = createHmac("sha256", getCookieSecret())
    .update(COOKIE_PAYLOAD)
    .digest("base64url");

  return `${COOKIE_PAYLOAD}.${signature}`;
}

export function isAccessTokenValid(token: string | undefined) {
  const expectedToken = createAccessToken();

  if (!token || Buffer.byteLength(token) !== Buffer.byteLength(expectedToken)) {
    return false;
  }

  return timingSafeEqual(Buffer.from(token), Buffer.from(expectedToken));
}
