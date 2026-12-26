import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { gv as query, aU as Database, bl as WorkspaceTable, aQ as BillingTable, b4 as LiteTable, ff as eq, ex as and, fL as isNull, aN as Actor, b3 as LiteData, bd as Subscription, fq as getRequestEvent, aP as Billing, eT as createReferralFromCookie } from "./entry-server.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { c as countryFromRequest } from "./request-country-JomdNP5v.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
const queryLiteSubscription_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    const row = await Database.use((tx) => tx.select({
      userID: LiteTable.userID,
      rollingUsage: LiteTable.rollingUsage,
      weeklyUsage: LiteTable.weeklyUsage,
      monthlyUsage: LiteTable.monthlyUsage,
      timeRollingUpdated: LiteTable.timeRollingUpdated,
      timeWeeklyUpdated: LiteTable.timeWeeklyUpdated,
      timeMonthlyUpdated: LiteTable.timeMonthlyUpdated,
      timeCreated: LiteTable.timeCreated,
      lite: BillingTable.lite,
      region: WorkspaceTable.region,
      allowTraining: WorkspaceTable.allow_training
    }).from(BillingTable).innerJoin(LiteTable, eq(LiteTable.workspaceID, BillingTable.workspaceID)).innerJoin(WorkspaceTable, eq(WorkspaceTable.id, BillingTable.workspaceID)).where(and(eq(LiteTable.workspaceID, Actor.workspace()), isNull(LiteTable.timeDeleted))).then((r) => r[0]));
    if (!row) return null;
    const limits = LiteData.getLimits();
    const mine = row.userID === Actor.userID();
    return {
      mine,
      useBalance: row.lite?.useBalance ?? false,
      allowTraining: row.allowTraining ?? false,
      region: row.region ?? await Workspace.setDefaultRegion({
        country: countryFromRequest(getRequestEvent()?.request)
      }),
      rollingUsage: Subscription.analyzeRollingUsage({
        limit: limits.rollingLimit,
        window: limits.rollingWindow,
        usage: row.rollingUsage ?? 0,
        timeUpdated: row.timeRollingUpdated ?? /* @__PURE__ */ new Date()
      }),
      weeklyUsage: Subscription.analyzeWeeklyUsage({
        limit: limits.weeklyLimit,
        usage: row.weeklyUsage ?? 0,
        timeUpdated: row.timeWeeklyUpdated ?? /* @__PURE__ */ new Date()
      }),
      monthlyUsage: Subscription.analyzeMonthlyUsage({
        limit: limits.monthlyLimit,
        usage: row.monthlyUsage ?? 0,
        timeUpdated: row.timeMonthlyUpdated ?? /* @__PURE__ */ new Date(),
        timeSubscribed: row.timeCreated
      })
    };
  }, workspaceID);
}, "c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd");
const queryLiteSubscription = query(queryLiteSubscription_query, "lite.subscription.get");
const createLiteCheckoutUrl_action = createServerReference(async (workspaceID, successUrl, cancelUrl, method) => {
  return json(await withActor(async () => {
    const data = await Billing.generateLiteCheckoutUrl({
      successUrl,
      cancelUrl,
      method
    });
    await createReferralFromCookie();
    return {
      error: void 0,
      data
    };
  }, workspaceID).catch((e) => ({
    error: e.message,
    data: void 0
  })), {
    revalidate: [queryBillingInfo.key, queryLiteSubscription.key]
  });
}, "cbabaa5c4c213c60729203b45290235929597a87a8d02dc9d5e57b930c939234");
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
    revalidate: [queryBillingInfo.key, queryLiteSubscription.key]
  });
}, "62ed095777d5415e71394df8ceda4f1141f0ecd5e330f484e4eb5dcfc5b0f1df");
const setLiteUseBalance_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const useBalance = form.get("useBalance") === "true";
  return json(await withActor(async () => {
    await Database.use((tx) => tx.update(BillingTable).set({
      lite: useBalance ? {
        useBalance: true
      } : {}
    }).where(eq(BillingTable.workspaceID, workspaceID)));
    return {
      error: void 0
    };
  }, workspaceID).catch((e) => ({
    error: e.message
  })), {
    revalidate: [queryBillingInfo.key, queryLiteSubscription.key]
  });
}, "0c8d84b0a700eb0de440ca4c9105b42d6c9ede971d6bf592fa4f91bbeaaa1e6b");
const setGoProviderRouting_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const useChinaProviders = form.get("useChinaProviders") === "true";
  return json(await withActor(() => Workspace.update({
    region: useChinaProviders ? ["us", "eu", "sg"] : ["us", "eu", "sg", "cn"]
  }).then(() => ({
    error: void 0
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: queryLiteSubscription.key
  });
}, "57e61af1bc9c8fa15e0c1a880a2a6754484afdd4a3bc4426b3fc02e3a7ff4d69");
const setGoAllowTraining_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const allowTraining = form.get("allowTraining") === "true";
  return json(await withActor(() => Workspace.update({
    allow_training: allowTraining
  }).then(() => ({
    error: void 0
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: queryLiteSubscription.key
  });
}, "7537640d1486e48fd79c3abe2f88b8485c436bfc1eca1a5638135b199f050c1b");
export {
  createLiteCheckoutUrl_action,
  createSessionUrl_action,
  queryLiteSubscription_query,
  setGoAllowTraining_action,
  setGoProviderRouting_action,
  setLiteUseBalance_action
};
