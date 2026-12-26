import { aU as Database, a$ as KeyTable, bk as UserTable, ex as and, fL as isNull, ff as eq, bl as WorkspaceTable, aQ as BillingTable, b4 as LiteTable, b3 as LiteData, bd as Subscription } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function GET(input) {
  const apiKey = input.request.headers.get("authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!apiKey) {
    return new Response(JSON.stringify({
      type: "error",
      error: {
        type: "AuthError",
        message: "Missing API key."
      }
    }), {
      status: 401,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
  const auth = await Database.use((tx) => tx.select({
    userID: KeyTable.userID,
    workspaceID: KeyTable.workspaceID
  }).from(KeyTable).innerJoin(UserTable, and(eq(UserTable.workspaceID, KeyTable.workspaceID), eq(UserTable.id, KeyTable.userID), isNull(UserTable.timeDeleted))).innerJoin(WorkspaceTable, and(eq(WorkspaceTable.id, KeyTable.workspaceID), isNull(WorkspaceTable.timeDeleted))).innerJoin(BillingTable, and(eq(BillingTable.workspaceID, KeyTable.workspaceID), isNull(BillingTable.timeDeleted))).where(and(eq(KeyTable.key, apiKey), isNull(KeyTable.timeDeleted))).then((rows) => rows[0]));
  if (!auth) {
    return new Response(JSON.stringify({
      type: "error",
      error: {
        type: "AuthError",
        message: "Unauthorized"
      }
    }), {
      status: 401,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
  const row = await Database.use((tx) => tx.select({
    timeCreated: LiteTable.timeCreated,
    rollingUsage: LiteTable.rollingUsage,
    weeklyUsage: LiteTable.weeklyUsage,
    monthlyUsage: LiteTable.monthlyUsage,
    timeRollingUpdated: LiteTable.timeRollingUpdated,
    timeWeeklyUpdated: LiteTable.timeWeeklyUpdated,
    timeMonthlyUpdated: LiteTable.timeMonthlyUpdated
  }).from(LiteTable).where(and(eq(LiteTable.workspaceID, auth.workspaceID), eq(LiteTable.userID, auth.userID), isNull(LiteTable.timeDeleted))).then((rows) => rows[0]));
  if (!row) {
    return new Response(JSON.stringify({
      type: "error",
      error: {
        type: "EntitlementError",
        message: "OpenWriter Go subscription required."
      }
    }), {
      status: 403,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
  const limits = LiteData.getLimits();
  return new Response(JSON.stringify({
    usage: {
      rolling: formatUsage(Subscription.analyzeRollingUsage({
        limit: limits.rollingLimit,
        window: limits.rollingWindow,
        usage: row.rollingUsage ?? 0,
        timeUpdated: row.timeRollingUpdated ?? /* @__PURE__ */ new Date()
      })),
      weekly: formatUsage(Subscription.analyzeWeeklyUsage({
        limit: limits.weeklyLimit,
        usage: row.weeklyUsage ?? 0,
        timeUpdated: row.timeWeeklyUpdated ?? /* @__PURE__ */ new Date()
      })),
      monthly: formatUsage(Subscription.analyzeMonthlyUsage({
        limit: limits.monthlyLimit,
        usage: row.monthlyUsage ?? 0,
        timeUpdated: row.timeMonthlyUpdated ?? /* @__PURE__ */ new Date(),
        timeSubscribed: row.timeCreated
      }))
    }
  }), {
    status: 200,
    headers: {
      "Content-Type": "application/json"
    }
  });
}
function formatUsage(usage) {
  return {
    status: usage.status,
    percent: usage.usagePercent,
    resetsAt: new Date(Date.now() + usage.resetInSec * 1e3).toISOString()
  };
}
export {
  GET
};
