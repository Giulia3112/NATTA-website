import type { Opportunity } from "../../drizzle/schema";
import { getAllFcmTokens } from "../db";
import { sendPushToTokens } from "./fcm";

export async function notifyNewOpportunity(
  opportunity: Pick<Opportunity, "id" | "title" | "organizer">,
): Promise<{ sent: number; failed: number }> {
  const tokens = await getAllFcmTokens();
  if (tokens.length === 0) {
    console.log("[Push] No registered devices — skipping notification");
    return { sent: 0, failed: 0 };
  }

  return sendPushToTokens(tokens, {
    title: `New opportunity: ${opportunity.title}`,
    body: opportunity.organizer ?? "Tap to see details",
    data: {
      type: "new_opportunity",
      opportunityId: String(opportunity.id),
    },
  });
}
