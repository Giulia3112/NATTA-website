import { ENV } from "./env";
import admin from "firebase-admin";
import type { DecodedIdToken } from "firebase-admin/auth";

let adminApp: admin.app.App | null = null;

/** Normalize private keys pasted into Render/hosting dashboards (quotes, \n, CRLF). */
export function normalizeFirebasePrivateKey(raw: string): string {
  let key = raw.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1).trim();
  }
  key = key.replace(/\\n/g, "\n").replace(/\r\n/g, "\n");
  return key;
}

export function getFirebaseAdmin(): admin.app.App {
  if (adminApp) return adminApp;

  if (!ENV.firebaseProjectId || !ENV.firebaseClientEmail || !ENV.firebasePrivateKey) {
    throw new Error(
      "[Firebase Admin] Missing credentials. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY."
    );
  }

  const privateKey = normalizeFirebasePrivateKey(ENV.firebasePrivateKey);
  if (!privateKey.includes("BEGIN PRIVATE KEY")) {
    throw new Error(
      "[Firebase Admin] FIREBASE_PRIVATE_KEY looks invalid (missing BEGIN PRIVATE KEY). Check Render env var formatting."
    );
  }

  adminApp = admin.initializeApp({
    credential: admin.credential.cert({
      projectId: ENV.firebaseProjectId,
      clientEmail: ENV.firebaseClientEmail,
      privateKey,
    }),
  });

  return adminApp;
}

export async function verifyFirebaseToken(token: string): Promise<DecodedIdToken> {
  const app = getFirebaseAdmin();

  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error("[Firebase Admin] Token verification timed out after 10s")), 10_000)
  );

  const result = await Promise.race([
    admin.auth(app).verifyIdToken(token),
    timeout,
  ]);

  return result;
}
