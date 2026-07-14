import { z } from "zod";
import { notifyOwner } from "./notification";
import { adminProcedure, publicProcedure, router } from "./trpc";
import { ENV } from "./env";
import { getDb } from "../db";

export const systemRouter = router({
  health: publicProcedure.query(async () => {
    const db = await getDb();
    return {
      ok: true,
      database: !!db,
      firebaseAdmin: !!(
        ENV.firebaseProjectId &&
        ENV.firebaseClientEmail &&
        ENV.firebasePrivateKey
      ),
    };
  }),

  notifyOwner: adminProcedure
    .input(
      z.object({
        title: z.string().min(1, "title is required"),
        content: z.string().min(1, "content is required"),
      })
    )
    .mutation(async ({ input }) => {
      const delivered = await notifyOwner(input);
      return {
        success: delivered,
      } as const;
    }),
});
