import { hr as useParams, hn as useI18n, ho as useLanguage, eS as createMemo, hk as useAction, hv as useSubmission, eO as createComponent, gR as ssr, fg as escape, gU as ssrHydrationKey, gS as ssrAttribute, bc as Show, aX as For, ew as action, eW as createStore, gW as ssrStyleProperty, aP as Billing, eT as createReferralFromCookie, aU as Database, aQ as BillingTable, ff as eq, gv as query, bl as WorkspaceTable, b4 as LiteTable, ex as and, fL as isNull, aN as Actor, b3 as LiteData, bd as Subscription, fq as getRequestEvent } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { M as Modal } from "./modal-BwNBoo2q.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { f as formatResetTime, l as liteResetTimeKeys } from "./format-reset-time-Cmk9MQ1k.mjs";
import { c as countryFromRequest } from "./request-country-JomdNP5v.mjs";
import { a as IconAlipay, u as IconUpi } from "./icon-jPXYW3P4.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { j as json } from "./response-BxH_sred.mjs";
const root = "_root_1f73v_1";
const paymentMethodModal = "_paymentMethodModal_1f73v_251";
const styles = {
  root,
  paymentMethodModal
};
var _tmpl$ = ["<div", ' data-slot="usage-item"><div data-slot="usage-header"><span data-slot="usage-label">', '</span><span data-slot="usage-value"><!--$-->', '<!--/-->%</span></div><div data-slot="progress"><div data-slot="progress-bar" style="', '"></div></div><span data-slot="reset-time"><!--$-->', "<!--/--> <!--$-->", "<!--/--></span></div>"], _tmpl$2 = ["<section", '><p data-slot="other-message">', "</p></section>"], _tmpl$3 = ["<div", '><div data-slot="modal-actions"><button type="button" data-slot="method-button" data-color="ghost"', "><!--$-->", "<!--/--><!--$-->", '<!--/--></button><button type="button" data-slot="method-button" data-color="ghost"', "><!--$-->", "<!--/--><!--$-->", "<!--/--></button></div></div>"], _tmpl$4 = ["<section", '><p data-slot="promo-description">', '</p><h3 data-slot="promo-models-title">', '</h3><ul data-slot="promo-models"><li>Grok 4.5</li><li>GPT 5.6 Luna</li><li>GLM-5.3</li><li>GLM-5.2</li><li>GLM-5.1</li><li>Kimi K3</li><li>Kimi K2.7 Code</li><li>Kimi K2.6</li><li>MiniMax M3</li><li>MiniMax M2.7</li><li>Muse Spark 1.2 Contributor</li><li>Qwen3.8 Max</li><li>Qwen3.7 Max</li><li>Qwen3.7 Plus</li><li>Qwen3.6 Plus</li><li>DeepSeek V4 Pro</li><li>DeepSeek V4 Flash</li><li>MiMo-V2.5</li><li>MiMo-V2.5-Pro</li><li>Hy3</li></ul><p data-slot="promo-description">', '</p><div data-slot="subscribe-actions"><button data-slot="subscribe-button" data-color="primary"', ">", '</button><button type="button" data-slot="other-methods" data-color="ghost"><span>', '</span><span data-slot="other-methods-icons"><span> </span><!--$-->', "<!--/--><span> </span><!--$-->", "<!--/--></span></button></div><!--$-->", "<!--/--></section>"], _tmpl$5 = ["<section", '><div data-slot="section-title"><div data-slot="title-row"><p>', '</p><button data-color="primary"', ">", '</button></div></div><div data-slot="beta-notice"><!--$-->', "<!--/--> <a", ' target="_blank" rel="noopener noreferrer">', '</a>.</div><div data-slot="usage"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div><form", ' method="post" data-slot="setting-row"><p>', '</p><input type="hidden" name="workspaceID"', '><input type="hidden" name="useBalance"', '><label data-slot="toggle-label"><input type="checkbox"', "", '><span></span></label></form><div data-slot="providers-section"><div data-slot="providers-header"><h3>', "</h3><p>", "</p></div><form", ' method="post" data-slot="setting-row"><p>', '</p><input type="hidden" name="workspaceID"', '><input type="hidden" name="allowTraining"', '><label data-slot="toggle-label"><input type="checkbox"', "", "><span></span></label></form><form", ' method="post" data-slot="setting-row"><p>', '</p><input type="hidden" name="workspaceID"', '><input type="hidden" name="useChinaProviders"', '><label data-slot="toggle-label"><input type="checkbox"', "", "><span></span></label></form></div></section>"], _tmpl$6 = ["<strong", ">", "</strong>"];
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
const createLiteCheckoutUrl = action(createLiteCheckoutUrl_action, "liteCheckoutUrl");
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
const createSessionUrl = action(createSessionUrl_action, "liteSessionUrl");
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
const setLiteUseBalance = action(setLiteUseBalance_action, "setLiteUseBalance");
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
const setGoProviderRouting = action(setGoProviderRouting_action, "go.providerRouting.set");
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
const setGoAllowTraining = action(setGoAllowTraining_action, "go.allowTraining.set");
function LiteUsageItem(props) {
  const i18n = useI18n();
  return ssr(_tmpl$, ssrHydrationKey(), escape(props.label), escape(props.usage.usagePercent), ssrStyleProperty("width:", `${escape(props.usage.usagePercent, true)}%`), escape(i18n.t("workspace.lite.subscription.resetsIn")), escape(formatResetTime(props.usage.resetInSec, i18n, liteResetTimeKeys)));
}
function LiteSection(props) {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const isBlack = createMemo(() => billingInfo()?.subscriptionID || billingInfo()?.timeSubscriptionBooked);
  useAction(createSessionUrl);
  const sessionSubmission = useSubmission(createSessionUrl);
  useAction(createLiteCheckoutUrl);
  const checkoutSubmission = useSubmission(createLiteCheckoutUrl);
  const useBalanceSubmission = useSubmission(setLiteUseBalance);
  const providerRoutingSubmission = useSubmission(setGoProviderRouting);
  const allowTrainingSubmission = useSubmission(setGoAllowTraining);
  const [store, setStore] = createStore({
    loading: void 0,
    showModal: false
  });
  const busy = createMemo(() => !!store.loading);
  return [createComponent(Show, {
    get when() {
      return isBlack();
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.lite.black.message")));
    }
  }), createComponent(Show, {
    get when() {
      return !isBlack() && props.lite && props.lite.mine && props.lite;
    },
    children: (sub) => ssr(_tmpl$5, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.lite.subscription.message")), ssrAttribute("disabled", sessionSubmission.pending || busy(), true), store.loading === "session" ? escape(i18n.t("workspace.lite.loading")) : escape(i18n.t("workspace.lite.subscription.manage")), escape(i18n.t("workspace.lite.subscription.selectProvider")), ssrAttribute("href", escape(language.route("/docs/providers/#opencode-go"), true), false), escape(i18n.t("common.learnMore")), escape(createComponent(LiteUsageItem, {
      get label() {
        return i18n.t("workspace.lite.subscription.rollingUsage");
      },
      get usage() {
        return sub().rollingUsage;
      }
    })), escape(createComponent(LiteUsageItem, {
      get label() {
        return i18n.t("workspace.lite.subscription.weeklyUsage");
      },
      get usage() {
        return sub().weeklyUsage;
      }
    })), escape(createComponent(LiteUsageItem, {
      get label() {
        return i18n.t("workspace.lite.subscription.monthlyUsage");
      },
      get usage() {
        return sub().monthlyUsage;
      }
    })), ssrAttribute("action", escape(setLiteUseBalance, true), false), escape(i18n.t("workspace.lite.subscription.useBalance")), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("value", sub().useBalance ? "false" : "true", false), ssrAttribute("checked", sub().useBalance, true), ssrAttribute("disabled", useBalanceSubmission.pending, true), escape(i18n.t("workspace.lite.providers.title")), escape(i18n.t("workspace.lite.providers.description")), ssrAttribute("action", escape(setGoAllowTraining, true), false), escape(i18n.t("workspace.lite.providers.allowTraining")), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("value", sub().allowTraining ? "false" : "true", false), ssrAttribute("checked", sub().allowTraining, true), ssrAttribute("disabled", allowTrainingSubmission.pending, true), ssrAttribute("action", escape(setGoProviderRouting, true), false), escape(i18n.t("workspace.lite.providers.useChina")), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("value", sub().region.includes("cn") ? "true" : "false", false), ssrAttribute("checked", sub().region.includes("cn"), true), ssrAttribute("disabled", providerRoutingSubmission.pending, true))
  }), createComponent(Show, {
    get when() {
      return !isBlack() && props.lite && !props.lite.mine;
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.lite.other.message")));
    }
  }), createComponent(Show, {
    get when() {
      return !isBlack() && props.lite === null;
    },
    get children() {
      return ssr(_tmpl$4, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(createComponent(For, {
        get each() {
          return i18n.t("workspace.lite.promo.description").split(/(\{\{price\}\})/g).filter(Boolean);
        },
        children: (part) => {
          if (part === "{{price}}") return ssr(_tmpl$6, ssrHydrationKey(), escape(i18n.t("workspace.lite.promo.price")));
          return part;
        }
      })), escape(i18n.t("workspace.lite.promo.modelsTitle")), escape(i18n.t("workspace.lite.promo.footer")), ssrAttribute("disabled", checkoutSubmission.pending || busy(), true), store.loading === "checkout" ? escape(i18n.t("workspace.lite.promo.subscribing")) : escape(i18n.t("workspace.lite.promo.subscribe")), escape(i18n.t("workspace.lite.promo.otherMethods")), escape(createComponent(IconAlipay, {
        style: {
          width: "16px",
          height: "16px"
        }
      })), escape(createComponent(IconUpi, {
        style: {
          width: "auto",
          height: "10px"
        }
      })), escape(createComponent(Modal, {
        get open() {
          return store.showModal;
        },
        onClose: () => setStore("showModal", false),
        get title() {
          return i18n.t("workspace.lite.promo.selectMethod");
        },
        get children() {
          return ssr(_tmpl$3, ssrHydrationKey() + ssrAttribute("class", escape(styles.paymentMethodModal, true), false), ssrAttribute("disabled", checkoutSubmission.pending || busy(), true), escape(createComponent(Show, {
            get when() {
              return store.loading !== "alipay";
            },
            get children() {
              return createComponent(IconAlipay, {
                style: {
                  width: "24px",
                  height: "24px"
                }
              });
            }
          })), store.loading === "alipay" ? escape(i18n.t("workspace.lite.promo.subscribing")) : "Alipay", ssrAttribute("disabled", checkoutSubmission.pending || busy(), true), escape(createComponent(Show, {
            get when() {
              return store.loading !== "upi";
            },
            get children() {
              return createComponent(IconUpi, {
                style: {
                  width: "auto",
                  height: "16px"
                }
              });
            }
          })), store.loading === "upi" ? escape(i18n.t("workspace.lite.promo.subscribing")) : "UPI");
        }
      })));
    }
  })];
}
export {
  LiteSection as L,
  queryLiteSubscription as q
};
