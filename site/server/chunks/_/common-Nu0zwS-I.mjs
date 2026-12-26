import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { ew as action, gv as query, aP as Billing, aN as Actor, aU as Database, bl as WorkspaceTable, bk as UserTable, ff as eq, ex as and, fL as isNull, f4 as desc, bb as Resource } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { j as json } from "./response-BxH_sred.mjs";
function formatDateForTable(date) {
  const options = {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  };
  return date.toLocaleDateString(void 0, options).replace(",", ",");
}
function formatDateUTC(date) {
  const options = {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC"
  };
  return date.toLocaleDateString(void 0, options);
}
function formatBalance(amount) {
  const balance = ((amount ?? 0) / 1e8).toFixed(2);
  return balance === "-0.00" ? "0.00" : balance;
}
const getLastSeenWorkspaceID_1 = createServerReference(async function getLastSeenWorkspaceID2() {
  return withActor(async () => {
    const actor = Actor.assert("account");
    return Database.use(async (tx) => tx.select({
      id: WorkspaceTable.id
    }).from(UserTable).innerJoin(WorkspaceTable, eq(UserTable.workspaceID, WorkspaceTable.id)).where(and(eq(UserTable.accountID, actor.properties.accountID), isNull(UserTable.timeDeleted), isNull(WorkspaceTable.timeDeleted))).orderBy(desc(UserTable.timeSeen)).limit(1).then((x) => x[0]?.id));
  });
}, "9fdbb6999ed40a8d6d01af29d64df329cef4fb630829438ec5c4a32574887c4d");
const getLastSeenWorkspaceID = getLastSeenWorkspaceID_1;
const querySessionInfo_query = createServerReference(async (workspaceID) => {
  return withActor(() => {
    return {
      isAdmin: Actor.userRole() === "admin",
      isBeta: Resource.App.stage === "production" ? workspaceID === "wrk_01K46JDFR0E75SG2Q8K172KF3Y" : true
    };
  }, workspaceID);
}, "9bc4808361cdaee17059a8d3822b36ee8c9a0d93f1adc289fa1926998e3c9768");
const querySessionInfo = query(querySessionInfo_query, "session.get");
const createCheckoutUrl_action = createServerReference(async (workspaceID, amount, successUrl, cancelUrl) => {
  return json(await withActor(() => Billing.generateCheckoutUrl({
    amount,
    successUrl,
    cancelUrl
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message,
    data: void 0
  })), workspaceID));
}, "044c805275dba47405a8cc91ab522f37862ccbd134d4a81608551df2ebf34ec6");
const createCheckoutUrl = action(createCheckoutUrl_action, "checkoutUrl");
const queryBillingInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    const billing = await Billing.get();
    return {
      customerID: billing.customerID,
      paymentMethodID: billing.paymentMethodID,
      paymentMethodType: billing.paymentMethodType,
      paymentMethodLast4: billing.paymentMethodLast4,
      balance: billing.balance,
      reload: billing.reload,
      reloadAmount: billing.reloadAmount ?? Billing.RELOAD_AMOUNT,
      reloadAmountMin: Billing.RELOAD_AMOUNT_MIN,
      reloadTrigger: billing.reloadTrigger ?? Billing.RELOAD_TRIGGER,
      reloadTriggerMin: Billing.RELOAD_TRIGGER_MIN,
      monthlyLimit: billing.monthlyLimit,
      monthlyUsage: billing.monthlyUsage,
      timeMonthlyUsageUpdated: billing.timeMonthlyUsageUpdated,
      reloadError: billing.reloadError,
      timeReloadError: billing.timeReloadError,
      subscription: billing.subscription,
      subscriptionID: billing.subscriptionID,
      subscriptionPlan: billing.subscriptionPlan,
      timeSubscriptionBooked: billing.timeSubscriptionBooked,
      timeSubscriptionSelected: billing.timeSubscriptionSelected,
      lite: billing.lite,
      liteSubscriptionID: billing.liteSubscriptionID
    };
  }, workspaceID);
}, "c83b78a614689c38ebee981f9b39a8b377716db85c1fd7dbab604adc02d3313d");
const queryBillingInfo = query(queryBillingInfo_query, "billing.get");
export {
  formatDateForTable as a,
  formatDateUTC as b,
  createCheckoutUrl as c,
  querySessionInfo as d,
  formatBalance as f,
  getLastSeenWorkspaceID as g,
  queryBillingInfo as q
};
