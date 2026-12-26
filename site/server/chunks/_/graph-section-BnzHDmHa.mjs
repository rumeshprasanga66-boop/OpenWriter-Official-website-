import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { bi as UsageTable, gQ as sql, aU as Database, ex as and, f$ as lt, fu as gte, ff as eq, a$ as KeyTable, aO as AuthTable, bk as UserTable, gh as or$1, fL as isNull, fC as inArray } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { b as Chart, B as BarController, a as BarElement, C as CategoryScale, L as LinearScale, c as plugin_tooltip, p as plugin_legend, s as sum } from "./aggregate-CWNsTZJw.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
Chart.register(BarController, BarElement, CategoryScale, LinearScale, plugin_tooltip, plugin_legend);
const getCosts_1 = createServerReference(async function(workspaceID, year, month, tzOffset) {
  return withActor(async () => {
    const timezoneOffset = (() => {
      const m = /^([+-])(\d{2}):(\d{2})$/.exec(tzOffset);
      if (!m) return 0;
      const sign = m[1] === "-" ? -1 : 1;
      return sign * (Number(m[2]) * 60 + Number(m[3])) * 6e4;
    })();
    const monthStartUTC = new Date(Date.UTC(year, month, 1, 0, 0, 0) - timezoneOffset);
    const monthEndUTC = new Date(Date.UTC(year, month + 1, 1, 0, 0, 0) - timezoneOffset);
    const dateExpr = sql`DATE(CONVERT_TZ(${UsageTable.timeCreated}, '+00:00', ${tzOffset}))`;
    const usageData = await Database.use((tx) => tx.select({
      date: dateExpr,
      model: UsageTable.model,
      totalCost: sum(UsageTable.cost),
      keyId: UsageTable.keyID,
      plan: sql`JSON_EXTRACT(${UsageTable.enrichment}, '$.plan')`
    }).from(UsageTable).where(and(eq(UsageTable.workspaceID, workspaceID), gte(UsageTable.timeCreated, monthStartUTC), lt(UsageTable.timeCreated, monthEndUTC))).groupBy(dateExpr, UsageTable.model, UsageTable.keyID, sql`JSON_EXTRACT(${UsageTable.enrichment}, '$.plan')`).then((x) => x.map((r) => ({
      ...r,
      totalCost: r.totalCost ? parseInt(r.totalCost) : 0,
      plan: r.plan
    }))));
    const usageKeyIds = new Set(usageData.map((r) => r.keyId).filter((id) => id !== null));
    const keysData = await Database.use((tx) => tx.select({
      keyId: KeyTable.id,
      keyName: KeyTable.name,
      userEmail: AuthTable.subject,
      timeDeleted: KeyTable.timeDeleted
    }).from(KeyTable).innerJoin(UserTable, and(eq(KeyTable.userID, UserTable.id), eq(KeyTable.workspaceID, UserTable.workspaceID))).innerJoin(AuthTable, and(eq(UserTable.accountID, AuthTable.accountID), eq(AuthTable.provider, "email"))).where(and(eq(KeyTable.workspaceID, workspaceID), usageKeyIds.size > 0 ? or$1(inArray(KeyTable.id, Array.from(usageKeyIds)), isNull(KeyTable.timeDeleted)) : isNull(KeyTable.timeDeleted))).orderBy(AuthTable.subject, KeyTable.name));
    return {
      usage: usageData,
      keys: keysData.map((key) => ({
        id: key.keyId,
        displayName: `${key.userEmail} - ${key.keyName}`,
        deleted: key.timeDeleted !== null
      }))
    };
  }, workspaceID);
}, "15702f3a12ff8bff357f8c2aa154a17e65b746d5f6b96adc9002c86ee0c15205");
export {
  getCosts_1
};
