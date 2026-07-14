import { eq, and, inArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import {
  users,
  type User,
  type InsertUser,
  opportunities,
  applications,
  savedOpportunities,
  userDevices,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      const client = postgres(process.env.DATABASE_URL, {
        ssl: "require",
        prepare: false, // required for connection poolers (Supavisor/PgBouncer)
        connect_timeout: 10,
      });
      _db = drizzle(client);
      console.log("[Database] Connected successfully");
    } catch (error) {
      console.error("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    throw new Error(
      "[Database] Cannot upsert user: database not available (check DATABASE_URL)"
    );
  }

  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      values[field] = value ?? null;
      updateSet[field] = value ?? null;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.email && user.email === ENV.adminEmail) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db
      .insert(users)
      .values(values)
      .onConflictDoUpdate({
        target: users.openId,
        set: updateSet,
      });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/** For admin email notifications — id, email, display name */
export async function getUsersNotifyByIds(
  userIds: number[]
): Promise<Array<{ id: number; email: string | null; name: string | null }>> {
  const db = await getDb();
  if (!db || userIds.length === 0) return [];

  const unique = [...new Set(userIds)];
  return await db
    .select({ id: users.id, email: users.email, name: users.name })
    .from(users)
    .where(inArray(users.id, unique))
    .execute();
}

export async function getOpportunities() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(opportunities).execute();
}

export async function getOpportunityById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(opportunities)
    .where(eq(opportunities.id, id))
    .limit(1)
    .execute();

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserApplications(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(applications)
    .where(eq(applications.userId, userId))
    .execute();
}

export async function getUserApplicationsWithDetails(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select({
      id: applications.id,
      opportunityId: applications.opportunityId,
      status: applications.status,
      notes: applications.notes,
      appliedAt: applications.appliedAt,
      programStartDate: applications.programStartDate,
      programEndDate: applications.programEndDate,
      customLink: applications.customLink,
      title: sql<string>`COALESCE(${opportunities.title}, ${applications.customTitle})`,
      organizer: sql<string>`COALESCE(${opportunities.organizer}, ${applications.customOrganizer})`,
      deadline: sql<Date | null>`COALESCE(${opportunities.deadline}, ${applications.customDeadline})`,
      opportunityType: opportunities.opportunityType,
    })
    .from(applications)
    .leftJoin(opportunities, eq(applications.opportunityId, opportunities.id))
    .where(eq(applications.userId, userId))
    .execute();
}

export async function getApplicationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(applications)
    .where(eq(applications.id, id))
    .limit(1)
    .execute();

  return result.length > 0 ? result[0] : undefined;
}

export async function createApplication(data: {
  userId: number;
  opportunityId?: number;
  customTitle?: string;
  customOrganizer?: string;
  customLink?: string;
  customDeadline?: Date;
  status?: "Considering" | "Applied" | "In Progress" | "Accepted" | "Rejected" | "One Day";
  notes?: string;
  programStartDate?: Date;
  programEndDate?: Date;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .insert(applications)
    .values({
      userId: data.userId,
      opportunityId: data.opportunityId ?? null,
      customTitle: data.customTitle,
      customOrganizer: data.customOrganizer,
      customLink: data.customLink,
      customDeadline: data.customDeadline,
      status: data.status ?? "Applied",
      notes: data.notes,
      programStartDate: data.programStartDate,
      programEndDate: data.programEndDate,
    })
    .execute();
}

export async function updateApplicationStatus(
  id: number,
  status: "Considering" | "Applied" | "In Progress" | "Accepted" | "Rejected" | "One Day"
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(applications)
    .set({ status, updatedAt: new Date() })
    .where(eq(applications.id, id))
    .execute();

  return { success: true };
}

export async function updateApplicationNotes(id: number, notes: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(applications)
    .set({ notes, updatedAt: new Date() })
    .where(eq(applications.id, id))
    .execute();

  return { success: true };
}

export async function deleteApplication(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.delete(applications).where(eq(applications.id, id)).execute();
  return { success: true };
}

export async function getUserSavedOpportunities(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(savedOpportunities)
    .where(eq(savedOpportunities.userId, userId))
    .execute();
}

export async function saveOpportunity(userId: number, opportunityId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db
    .select()
    .from(savedOpportunities)
    .where(
      and(
        eq(savedOpportunities.userId, userId),
        eq(savedOpportunities.opportunityId, opportunityId)
      )
    )
    .limit(1)
    .execute();

  if (existing.length > 0) {
    return { success: true, alreadySaved: true };
  }

  await db.insert(savedOpportunities).values({ userId, opportunityId }).execute();
  return { success: true, alreadySaved: false };
}

export async function unsaveOpportunity(userId: number, opportunityId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(savedOpportunities)
    .where(
      and(
        eq(savedOpportunities.userId, userId),
        eq(savedOpportunities.opportunityId, opportunityId)
      )
    )
    .execute();

  return { success: true };
}

export async function isOpportunitySaved(userId: number, opportunityId: number) {
  const db = await getDb();
  if (!db) return false;

  const result = await db
    .select()
    .from(savedOpportunities)
    .where(
      and(
        eq(savedOpportunities.userId, userId),
        eq(savedOpportunities.opportunityId, opportunityId)
      )
    )
    .limit(1)
    .execute();

  return result.length > 0;
}

export async function updateOpportunity(id: number, data: Partial<{
  title: string;
  description: string | null;
  organizer: string;
  deadline: Date | null;
  opportunityType: string;
  stage: string;
  regions: string[];
  mode: string;
  fields: string[];
  funding: string;
  fee: string;
  requirements: string | null;
  benefits: string | null;
  programStartDate: Date | null;
  programEndDate: Date | null;
  fundingAmount: string | null;
  applicationLink: string | null;
  isFeatured: boolean;
}>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .update(opportunities)
    .set({ ...data, updatedAt: new Date() } as any)
    .where(eq(opportunities.id, id))
    .execute();

  return await getOpportunityById(id);
}

export async function upsertUserDevice(
  userId: number,
  fcmToken: string,
  platform: string,
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .insert(userDevices)
    .values({
      userId,
      fcmToken,
      platform,
      lastSeenAt: new Date(),
    })
    .onConflictDoUpdate({
      target: userDevices.fcmToken,
      set: {
        userId,
        platform,
        lastSeenAt: new Date(),
      },
    });
}

export async function removeUserDevice(
  userId: number,
  fcmToken: string,
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(userDevices)
    .where(and(eq(userDevices.userId, userId), eq(userDevices.fcmToken, fcmToken)));
}

export async function getAllFcmTokens(): Promise<string[]> {
  const db = await getDb();
  if (!db) return [];

  const rows = await db
    .select({ token: userDevices.fcmToken })
    .from(userDevices)
    .execute();

  return rows.map((row) => row.token);
}

export async function getFcmTokensForUsers(userIds: number[]): Promise<string[]> {
  if (userIds.length === 0) return [];

  const db = await getDb();
  if (!db) return [];

  const rows = await db
    .select({ token: userDevices.fcmToken })
    .from(userDevices)
    .where(inArray(userDevices.userId, userIds))
    .execute();

  return rows.map((row) => row.token);
}

export async function deleteOpportunity(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db
    .delete(savedOpportunities)
    .where(eq(savedOpportunities.opportunityId, id))
    .execute();
  await db
    .delete(applications)
    .where(eq(applications.opportunityId, id))
    .execute();
  await db.delete(opportunities).where(eq(opportunities.id, id)).execute();

  return { success: true };
}
