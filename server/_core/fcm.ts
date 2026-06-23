import admin from "firebase-admin";
import { getFirebaseAdmin } from "./firebaseAdmin";

const BATCH_SIZE = 500;

export type PushPayload = {
  title: string;
  body: string;
  data?: Record<string, string>;
};

export async function sendPushToTokens(
  tokens: string[],
  payload: PushPayload,
): Promise<{ sent: number; failed: number }> {
  const unique = Array.from(new Set(tokens.filter(Boolean)));
  if (unique.length === 0) return { sent: 0, failed: 0 };

  let sent = 0;
  let failed = 0;
  const messaging = admin.messaging(getFirebaseAdmin());

  for (let i = 0; i < unique.length; i += BATCH_SIZE) {
    const batch = unique.slice(i, i + BATCH_SIZE);
    try {
      const response = await messaging.sendEachForMulticast({
        tokens: batch,
        notification: {
          title: payload.title,
          body: payload.body,
        },
        data: payload.data,
      });
      sent += response.successCount;
      failed += response.failureCount;
    } catch (err) {
      console.error("[FCM] sendEachForMulticast failed:", err);
      failed += batch.length;
    }
  }

  return { sent, failed };
}
