import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { gv as query, aU as Database, aQ as BillingTable, be as SubscriptionTable, ff as eq, ex as and, fL as isNull, aN as Actor, aR as BlackData, bd as Subscription, aP as Billing, gQ as sql } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
const querySubscription_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    const row = await Database.use((tx) => tx.select({
      rollingUsage: SubscriptionTable.rollingUsage,
      fixedUsage: SubscriptionTable.fixedUsage,
      timeRollingUpdated: SubscriptionTable.timeRollingUpdated,
      timeFixedUpdated: SubscriptionTable.timeFixedUpdated,
      subscription: BillingTable.subscription
    }).from(BillingTable).innerJoin(SubscriptionTable, eq(SubscriptionTable.workspaceID, BillingTable.workspaceID)).where(and(eq(SubscriptionTable.workspaceID, Actor.workspace()), isNull(SubscriptionTable.timeDeleted))).then((r) => r[0]));
    if (!row?.subscription) return null;
    const blackData = BlackData.getLimits({
      plan: row.subscription.plan
    });
    return {
      plan: row.subscription.plan,
      useBalance: row.subscription.useBalance ?? false,
      rollingUsage: Subscription.analyzeRollingUsage({
        limit: blackData.rollingLimit,
        window: blackData.rollingWindow,
        usage: row.rollingUsage ?? 0,
        timeUpdated: row.timeRollingUpdated ?? /* @__PURE__ */ new Date()
      }),
      weeklyUsage: Subscription.analyzeWeeklyUsage({
        limit: blackData.fixedLimit,
        usage: row.fixedUsage ?? 0,
        timeUpdated: row.timeFixedUpdated ?? /* @__PURE__ */ new Date()
      })
    };
  }, workspaceID);
}, "7abeebee372f304e050aaaf92be863f4a86490e382f8c79db68fd94040d691b4");
const querySubscription = query(querySubscription_query, "subscription.get");
const cancelWaitlist_action = createServerReference(async (workspaceID) => {
  return json(await withActor(async () => {
    await Database.use((tx) => tx.update(BillingTable).set({
      subscriptionPlan: null,
      timeSubscriptionBooked: null,
      timeSubscriptionSelected: null
    }).where(eq(BillingTable.workspaceID, workspaceID)));
    return {
      error: void 0
    };
  }, workspaceID).catch((e) => ({
    error: e.message
  })), {
    revalidate: [queryBillingInfo.key, querySubscription.key]
  });
}, "6192fb812ddab90883228e6720ff395c49c278d739b7279bc65666239e70c03c");
const enroll_action = createServerReference(async (workspaceID) => {
  return json(await withActor(async () => {
    await Billing.subscribeBlack({
      seats: 1
    });
    return {
      error: void 0
    };
  }, workspaceID).catch((e) => ({
    error: e.message
  })), {
    revalidate: [queryBillingInfo.key, querySubscription.key]
  });
}, "3cd2120ead8bbf53d4b15ec19098e03da96c1a91109a7d322bd8066675a01bf2");
const createSessionUrl_action = createServerReference(async (workspaceID, returnUrl) => {
  return json(await withActor(() => Billing.generateSessionUrl({
    returnUrl
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message,
    data: void 0
  })), workspaceID), {
    revalidate: [queryBillingInfo.key, querySubscription.key]
  });
}, "9df05b63ab07b2f58aa1d6b8737bc39c605ba0e36f6e5787f5eca82984185272");
const setUseBalance_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const useBalance = form.get("useBalance") === "true";
  return json(await withActor(async () => {
    await Database.use((tx) => tx.update(BillingTable).set({
      subscription: useBalance ? sql`JSON_SET(subscription, '$.useBalance', true)` : sql`JSON_REMOVE(subscription, '$.useBalance')`
    }).where(eq(BillingTable.workspaceID, workspaceID)));
    return {
      error: void 0
    };
  }, workspaceID).catch((e) => ({
    error: e.message
  })), {
    revalidate: [queryBillingInfo.key, querySubscription.key]
  });
}, "d554b8f229e4a1afe01c6135a872a6b6943b8486e4f4ac24a47fd2615ae22f64");
export {
  cancelWaitlist_action,
  createSessionUrl_action,
  enroll_action,
  querySubscription_query,
  setUseBalance_action
};
