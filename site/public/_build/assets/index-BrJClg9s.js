import { t as delegateEvents, a6 as useI18n, a7 as useLanguage, q as createSignal, m as createMemo, l as createEffect, J as onCleanup, i as createComponent, v as getNextElement, w as getNextMarker, z as insert, S as Show, F as For, n as createRenderEffect, T as setAttribute, U as setProperty, Q as runHydrationEvents, C as memo, a2 as template, V as setStyleProperty, r as createStore, h as className } from "./i18n-DybgTfgx.js";
import { e as IconCheck, i as IconCopy, a as IconAlipay, u as IconUpi, m as IconGo } from "./icon-DaAPixBy.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { M as Modal } from "./modal-ENREEY1o.js";
import { f as formatResetTime, l as liteResetTimeKeys } from "./format-reset-time-Cmk9MQ1k.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
import { a as action, u as useAction, c as useSubmission } from "./action-CqPuzXS5.js";
import { q as queryBillingInfo } from "./common-DFiIm3RU.js";
import "./index-BAuCaf7g.js";
import "./U42ECMND-CpGP6a5I.js";
var _tmpl$$2 = /* @__PURE__ */ template(`<div data-slot=invite-link-box><div><code></code><button type=button>`), _tmpl$2$2 = /* @__PURE__ */ template(`<div data-slot=section-title><h2></h2><p>`), _tmpl$3$1 = /* @__PURE__ */ template(`<div data-component=go-referral-overview><!$><!/><div data-slot=instructions><ol><li></li><li></li><li>`), _tmpl$4$1 = /* @__PURE__ */ template(`<div data-slot=referrals-table><table data-slot=referrals-table-element><thead><tr><th></th><th></th><th></th><th></th></tr></thead><tbody>`), _tmpl$5$1 = /* @__PURE__ */ template(`<section data-component=go-referral-section><!$><!/><!$><!/>`), _tmpl$6$1 = /* @__PURE__ */ template(`<div data-component=go-credit-confirm><p></p><!$><!/><div data-slot=modal-actions><button type=button></button><button type=button data-color=primary>`), _tmpl$7 = /* @__PURE__ */ template(`<tr><td data-slot=referral-amount></td><td data-slot=referral-source></td><td data-slot=referral-date></td><td data-slot=referral-action><button type=button>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-slot=usage-preview><!$><!/><!$><!/><!$><!/>`), _tmpl$9 = /* @__PURE__ */ template(`<div data-slot=usage-preview-item><div data-slot=usage-preview-header><span data-slot=usage-preview-label></span><span data-slot=usage-preview-value><span><!$><!/>%</span><span aria-hidden=true>-&gt;</span><span data-slot=usage-preview-after-value><!$><!/>%</span></span></div><div data-slot=usage-preview-progress><div data-slot=usage-preview-before></div><div data-slot=usage-preview-after></div></div><span data-slot=usage-preview-reset><!$><!/> <!$><!/>`);
const emptyUsagePreview = {
  rollingUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  },
  weeklyUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  },
  monthlyUsage: {
    beforePercent: 0,
    afterPercent: 0,
    resetInSec: 0
  }
};
const queryGoReferral_query = createServerReference("2a0b2fef5fd2ec9eff0cb5d4955e4ada4eece21fac85591ed4c09630168d4844");
const queryGoReferral = query(queryGoReferral_query, "go.referral.get");
const queryGoReferralUsagePreview_query = createServerReference("46625df0aecf05f270f7ae4612cde374d11350c8abaf8649027572228b8af150");
const queryGoReferralUsagePreview = query(queryGoReferralUsagePreview_query, "go.referral.usagePreview");
const applyGoReferralReward_action = createServerReference("f386778c1b78eade3e6acff87c9284e02fcd86826463c080526143c4fe8fff23");
const applyGoReferralReward = action(applyGoReferralReward_action, "go.referral.reward.apply");
function currentUsagePreview(usage) {
  return {
    beforePercent: usage.usagePercent,
    afterPercent: usage.usagePercent,
    resetInSec: usage.resetInSec
  };
}
function formatCurrency(amount) {
  if (amount % 100 === 0) return `$${amount / 100}`;
  return `$${(amount / 100).toFixed(2)}`;
}
function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}
function rewardDescriptionKey(source) {
  if (source === "invitee") return "workspace.referral.reward.description.invitee";
  return "workspace.referral.reward.description.inviter";
}
function rewardActionKey(reward, hasActiveGo) {
  if (reward.status === "applied") return "workspace.referral.reward.action.applied";
  if (reward.status === "pending" && reward.source === "inviter") return "workspace.referral.reward.source.pendingInviter";
  if (reward.status === "pending" || !hasActiveGo) return "workspace.referral.reward.action.subscribeUnlock";
  return "workspace.referral.reward.action.view";
}
function CopyInviteLink(props) {
  const i18n = useI18n();
  const [copied, setCopied] = createSignal(false);
  const origin = typeof window === "object" ? window.location.origin : void 0;
  const inviteUrl = createMemo(() => {
    const path = `/go?ref=${props.summary.referralCode}`;
    if (!origin) return path;
    return new URL(path, origin).toString();
  });
  async function copy() {
    if (typeof navigator !== "object") return;
    await navigator.clipboard.writeText(inviteUrl());
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$$2), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
    insert(_el$3, inviteUrl);
    _el$4.$$click = copy;
    insert(_el$4, createComponent(Show, {
      get when() {
        return copied();
      },
      get fallback() {
        return [createComponent(IconCopy, {
          style: {
            width: "16px",
            height: "16px"
          }
        }), " ", memo(() => i18n.t("workspace.referral.copyLink"))];
      },
      get children() {
        return [createComponent(IconCheck, {
          style: {
            width: "16px",
            height: "16px"
          }
        }), " ", memo(() => i18n.t("workspace.referral.copied"))];
      }
    }));
    createRenderEffect(() => setAttribute(_el$3, "title", inviteUrl()));
    runHydrationEvents();
    return _el$;
  })();
}
function GoReferralSection(props) {
  const i18n = useI18n();
  const language = useLanguage();
  const apply = useAction(applyGoReferralReward);
  const submission = useSubmission(applyGoReferralReward);
  const [selected, setSelected] = createSignal();
  const [preview, setPreview] = createSignal();
  const displayPreview = createMemo(() => {
    const loaded = preview();
    if (loaded) return loaded;
    const current = props.lite;
    if (!current) return emptyUsagePreview;
    return {
      rollingUsage: currentUsagePreview(current.rollingUsage),
      weeklyUsage: currentUsagePreview(current.weeklyUsage),
      monthlyUsage: currentUsagePreview(current.monthlyUsage)
    };
  });
  createEffect(() => {
    const reward = selected();
    if (!reward) {
      setPreview(void 0);
      return;
    }
    const request = {
      cancelled: false
    };
    setPreview(void 0);
    queryGoReferralUsagePreview(props.workspaceID, reward.id).then((result) => {
      if (request.cancelled) return;
      setPreview(result);
    });
    onCleanup(() => {
      request.cancelled = true;
    });
  });
  async function onApply() {
    const reward = selected();
    if (!reward) return;
    await apply(props.workspaceID, reward.id);
    setSelected(void 0);
  }
  return [createComponent(Show, {
    get when() {
      return props.lite || props.summary.hasReferral;
    },
    get children() {
      var _el$5 = getNextElement(_tmpl$5$1), _el$26 = _el$5.firstChild, [_el$27, _co$2] = getNextMarker(_el$26.nextSibling), _el$28 = _el$27.nextSibling, [_el$29, _co$3] = getNextMarker(_el$28.nextSibling);
      insert(_el$5, createComponent(Show, {
        get when() {
          return props.lite;
        },
        get children() {
          return [(() => {
            var _el$6 = getNextElement(_tmpl$2$2), _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling;
            insert(_el$7, () => i18n.t("workspace.referral.overview.title"));
            insert(_el$8, () => i18n.t("workspace.referral.overview.subtitle"));
            return _el$6;
          })(), (() => {
            var _el$9 = getNextElement(_tmpl$3$1), _el$13 = _el$9.firstChild, [_el$14, _co$] = getNextMarker(_el$13.nextSibling), _el$0 = _el$14.nextSibling, _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, _el$12 = _el$11.nextSibling;
            insert(_el$9, createComponent(CopyInviteLink, {
              get summary() {
                return props.summary;
              }
            }), _el$14, _co$);
            insert(_el$10, () => i18n.t("workspace.referral.instructions.share"));
            insert(_el$11, () => i18n.t("workspace.referral.instructions.subscribe"));
            insert(_el$12, () => i18n.t("workspace.referral.instructions.claim"));
            return _el$9;
          })()];
        }
      }), _el$27, _co$2);
      insert(_el$5, createComponent(Show, {
        get when() {
          return props.summary.hasReferral;
        },
        get children() {
          return [(() => {
            var _el$15 = getNextElement(_tmpl$2$2), _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling;
            insert(_el$16, () => i18n.t("workspace.referral.rewards.title"));
            insert(_el$17, () => i18n.t("workspace.referral.rewards.description"));
            return _el$15;
          })(), (() => {
            var _el$18 = getNextElement(_tmpl$4$1), _el$19 = _el$18.firstChild, _el$20 = _el$19.firstChild, _el$21 = _el$20.firstChild, _el$22 = _el$21.firstChild, _el$23 = _el$22.nextSibling, _el$24 = _el$23.nextSibling, _el$25 = _el$20.nextSibling;
            insert(_el$22, () => i18n.t("workspace.referral.table.reward"));
            insert(_el$23, () => i18n.t("workspace.referral.table.referral"));
            insert(_el$24, () => i18n.t("workspace.referral.table.date"));
            insert(_el$25, createComponent(For, {
              get each() {
                return props.summary.rewards;
              },
              children: (reward) => {
                const earnedAt = () => formatDate(reward.timeCreated, language.tag(language.locale()));
                return (() => {
                  var _el$37 = getNextElement(_tmpl$7), _el$38 = _el$37.firstChild, _el$39 = _el$38.nextSibling, _el$40 = _el$39.nextSibling, _el$41 = _el$40.nextSibling, _el$42 = _el$41.firstChild;
                  insert(_el$38, () => formatCurrency(reward.amount));
                  insert(_el$39, () => i18n.t(rewardDescriptionKey(reward.source), {
                    email: reward.email ?? ""
                  }));
                  insert(_el$40, earnedAt);
                  _el$42.$$click = () => setSelected(reward);
                  insert(_el$42, () => i18n.t(rewardActionKey(reward, !!props.lite)));
                  createRenderEffect((_p$) => {
                    var _v$ = reward.status, _v$2 = reward.source, _v$3 = earnedAt(), _v$4 = reward.status !== "available" || !props.lite || submission.pending;
                    _v$ !== _p$.e && setAttribute(_el$37, "data-status", _p$.e = _v$);
                    _v$2 !== _p$.t && setAttribute(_el$37, "data-source", _p$.t = _v$2);
                    _v$3 !== _p$.a && setAttribute(_el$40, "title", _p$.a = _v$3);
                    _v$4 !== _p$.o && setProperty(_el$42, "disabled", _p$.o = _v$4);
                    return _p$;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  });
                  runHydrationEvents();
                  return _el$37;
                })();
              }
            }));
            return _el$18;
          })()];
        }
      }), _el$29, _co$3);
      return _el$5;
    }
  }), createComponent(Modal, {
    get open() {
      return !!selected();
    },
    onClose: () => setSelected(void 0),
    get title() {
      return i18n.t("workspace.referral.apply.confirmTitle");
    },
    get children() {
      var _el$30 = getNextElement(_tmpl$6$1), _el$31 = _el$30.firstChild, _el$35 = _el$31.nextSibling, [_el$36, _co$4] = getNextMarker(_el$35.nextSibling), _el$32 = _el$36.nextSibling, _el$33 = _el$32.firstChild, _el$34 = _el$33.nextSibling;
      insert(_el$31, () => i18n.t("workspace.referral.apply.confirmBody", {
        amount: formatCurrency(selected()?.amount ?? 0)
      }));
      insert(_el$30, createComponent(GoReferralUsagePreview, {
        get preview() {
          return displayPreview();
        }
      }), _el$36, _co$4);
      _el$33.$$click = () => setSelected(void 0);
      insert(_el$33, () => i18n.t("common.cancel"));
      _el$34.$$click = onApply;
      insert(_el$34, (() => {
        var _c$ = memo(() => !!submission.pending);
        return () => _c$() ? i18n.t("workspace.lite.loading") : i18n.t("workspace.referral.apply.confirmAction");
      })());
      createRenderEffect(() => setProperty(_el$34, "disabled", submission.pending));
      runHydrationEvents();
      return _el$30;
    }
  })];
}
function GoReferralUsagePreview(props) {
  const i18n = useI18n();
  return (() => {
    var _el$43 = getNextElement(_tmpl$8), _el$44 = _el$43.firstChild, [_el$45, _co$5] = getNextMarker(_el$44.nextSibling), _el$46 = _el$45.nextSibling, [_el$47, _co$6] = getNextMarker(_el$46.nextSibling), _el$48 = _el$47.nextSibling, [_el$49, _co$7] = getNextMarker(_el$48.nextSibling);
    insert(_el$43, createComponent(GoReferralUsagePreviewRow, {
      get label() {
        return i18n.t("workspace.lite.subscription.rollingUsage");
      },
      get usage() {
        return props.preview.rollingUsage;
      }
    }), _el$45, _co$5);
    insert(_el$43, createComponent(GoReferralUsagePreviewRow, {
      get label() {
        return i18n.t("workspace.lite.subscription.weeklyUsage");
      },
      get usage() {
        return props.preview.weeklyUsage;
      }
    }), _el$47, _co$6);
    insert(_el$43, createComponent(GoReferralUsagePreviewRow, {
      get label() {
        return i18n.t("workspace.lite.subscription.monthlyUsage");
      },
      get usage() {
        return props.preview.monthlyUsage;
      }
    }), _el$49, _co$7);
    return _el$43;
  })();
}
function GoReferralUsagePreviewRow(props) {
  const i18n = useI18n();
  return (() => {
    var _el$50 = getNextElement(_tmpl$9), _el$51 = _el$50.firstChild, _el$52 = _el$51.firstChild, _el$53 = _el$52.nextSibling, _el$54 = _el$53.firstChild, _el$56 = _el$54.firstChild, [_el$57, _co$8] = getNextMarker(_el$56.nextSibling);
    _el$57.nextSibling;
    var _el$58 = _el$54.nextSibling, _el$59 = _el$58.nextSibling, _el$61 = _el$59.firstChild, [_el$62, _co$9] = getNextMarker(_el$61.nextSibling);
    _el$62.nextSibling;
    var _el$63 = _el$51.nextSibling, _el$64 = _el$63.firstChild, _el$65 = _el$64.nextSibling, _el$66 = _el$63.nextSibling, _el$68 = _el$66.firstChild, [_el$69, _co$0] = getNextMarker(_el$68.nextSibling), _el$67 = _el$69.nextSibling, _el$70 = _el$67.nextSibling, [_el$71, _co$1] = getNextMarker(_el$70.nextSibling);
    insert(_el$52, () => props.label);
    insert(_el$54, () => props.usage.beforePercent, _el$57, _co$8);
    insert(_el$59, () => props.usage.afterPercent, _el$62, _co$9);
    insert(_el$66, () => i18n.t("workspace.lite.subscription.resetsIn"), _el$69, _co$0);
    insert(_el$66, () => formatResetTime(props.usage.resetInSec, i18n, liteResetTimeKeys), _el$71, _co$1);
    createRenderEffect((_p$) => {
      var _v$5 = `${props.usage.beforePercent}%`, _v$6 = `${props.usage.afterPercent}%`;
      _v$5 !== _p$.e && setStyleProperty(_el$64, "width", _p$.e = _v$5);
      _v$6 !== _p$.t && setStyleProperty(_el$65, "width", _p$.t = _v$6);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$50;
  })();
}
delegateEvents(["click"]);
const root = "_root_1f73v_1";
const paymentMethodModal = "_paymentMethodModal_1f73v_251";
const styles = {
  root,
  paymentMethodModal
};
var _tmpl$$1 = /* @__PURE__ */ template(`<div data-slot=usage-item><div data-slot=usage-header><span data-slot=usage-label></span><span data-slot=usage-value><!$><!/>%</span></div><div data-slot=progress><div data-slot=progress-bar></div></div><span data-slot=reset-time><!$><!/> <!$><!/>`), _tmpl$2$1 = /* @__PURE__ */ template(`<section><p data-slot=other-message>`), _tmpl$3 = /* @__PURE__ */ template(`<div><div data-slot=modal-actions><button type=button data-slot=method-button data-color=ghost><!$><!/><!$><!/></button><button type=button data-slot=method-button data-color=ghost><!$><!/><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<section><p data-slot=promo-description></p><h3 data-slot=promo-models-title></h3><ul data-slot=promo-models><li>Grok 4.5</li><li>GPT 5.6 Luna</li><li>GLM-5.3</li><li>GLM-5.2</li><li>GLM-5.1</li><li>Kimi K3</li><li>Kimi K2.7 Code</li><li>Kimi K2.6</li><li>MiniMax M3</li><li>MiniMax M2.7</li><li>Muse Spark 1.2 Contributor</li><li>Qwen3.8 Max</li><li>Qwen3.7 Max</li><li>Qwen3.7 Plus</li><li>Qwen3.6 Plus</li><li>DeepSeek V4 Pro</li><li>DeepSeek V4 Flash</li><li>MiMo-V2.5</li><li>MiMo-V2.5-Pro</li><li>Hy3</li></ul><p data-slot=promo-description></p><div data-slot=subscribe-actions><button data-slot=subscribe-button data-color=primary></button><button type=button data-slot=other-methods data-color=ghost><span></span><span data-slot=other-methods-icons><span> </span><!$><!/><span> </span><!$><!/></span></button></div><!$><!/>`), _tmpl$5 = /* @__PURE__ */ template(`<section><div data-slot=section-title><div data-slot=title-row><p></p><button data-color=primary></button></div></div><div data-slot=beta-notice><!$><!/> <a target=_blank rel="noopener noreferrer"></a>.</div><div data-slot=usage><!$><!/><!$><!/><!$><!/></div><form method=post data-slot=setting-row><p></p><input type=hidden name=workspaceID><input type=hidden name=useBalance><label data-slot=toggle-label><input type=checkbox><span></span></label></form><div data-slot=providers-section><div data-slot=providers-header><h3></h3><p></p></div><form method=post data-slot=setting-row><p></p><input type=hidden name=workspaceID><input type=hidden name=allowTraining><label data-slot=toggle-label><input type=checkbox><span></span></label></form><form method=post data-slot=setting-row><p></p><input type=hidden name=workspaceID><input type=hidden name=useChinaProviders><label data-slot=toggle-label><input type=checkbox><span>`), _tmpl$6 = /* @__PURE__ */ template(`<strong>`);
const queryLiteSubscription_query = createServerReference("c7389bd0e731f80f49593e5ee53835475f4e28594dd6bd83eb229bab753498cd");
const queryLiteSubscription = query(queryLiteSubscription_query, "lite.subscription.get");
const createLiteCheckoutUrl_action = createServerReference("cbabaa5c4c213c60729203b45290235929597a87a8d02dc9d5e57b930c939234");
const createLiteCheckoutUrl = action(createLiteCheckoutUrl_action, "liteCheckoutUrl");
const createSessionUrl_action = createServerReference("62ed095777d5415e71394df8ceda4f1141f0ecd5e330f484e4eb5dcfc5b0f1df");
const createSessionUrl = action(createSessionUrl_action, "liteSessionUrl");
const setLiteUseBalance_action = createServerReference("0c8d84b0a700eb0de440ca4c9105b42d6c9ede971d6bf592fa4f91bbeaaa1e6b");
const setLiteUseBalance = action(setLiteUseBalance_action, "setLiteUseBalance");
const setGoProviderRouting_action = createServerReference("57e61af1bc9c8fa15e0c1a880a2a6754484afdd4a3bc4426b3fc02e3a7ff4d69");
const setGoProviderRouting = action(setGoProviderRouting_action, "go.providerRouting.set");
const setGoAllowTraining_action = createServerReference("7537640d1486e48fd79c3abe2f88b8485c436bfc1eca1a5638135b199f050c1b");
const setGoAllowTraining = action(setGoAllowTraining_action, "go.allowTraining.set");
function LiteUsageItem(props) {
  const i18n = useI18n();
  return (() => {
    var _el$ = getNextElement(_tmpl$$1), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$6 = _el$4.firstChild, [_el$7, _co$] = getNextMarker(_el$6.nextSibling);
    _el$7.nextSibling;
    var _el$8 = _el$2.nextSibling, _el$9 = _el$8.firstChild, _el$0 = _el$8.nextSibling, _el$10 = _el$0.firstChild, [_el$11, _co$2] = getNextMarker(_el$10.nextSibling), _el$1 = _el$11.nextSibling, _el$12 = _el$1.nextSibling, [_el$13, _co$3] = getNextMarker(_el$12.nextSibling);
    insert(_el$3, () => props.label);
    insert(_el$4, () => props.usage.usagePercent, _el$7, _co$);
    insert(_el$0, () => i18n.t("workspace.lite.subscription.resetsIn"), _el$11, _co$2);
    insert(_el$0, () => formatResetTime(props.usage.resetInSec, i18n, liteResetTimeKeys), _el$13, _co$3);
    createRenderEffect((_$p) => setStyleProperty(_el$9, "width", `${props.usage.usagePercent}%`));
    return _el$;
  })();
}
function LiteSection(props) {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const isBlack = createMemo(() => billingInfo()?.subscriptionID || billingInfo()?.timeSubscriptionBooked);
  const sessionAction = useAction(createSessionUrl);
  const sessionSubmission = useSubmission(createSessionUrl);
  const checkoutAction = useAction(createLiteCheckoutUrl);
  const checkoutSubmission = useSubmission(createLiteCheckoutUrl);
  const useBalanceSubmission = useSubmission(setLiteUseBalance);
  const providerRoutingSubmission = useSubmission(setGoProviderRouting);
  const allowTrainingSubmission = useSubmission(setGoAllowTraining);
  const [store, setStore] = createStore({
    loading: void 0,
    showModal: false
  });
  const busy = createMemo(() => !!store.loading);
  async function onClickSession() {
    setStore("loading", "session");
    const result = await sessionAction(params.id, window.location.href);
    if (result.data) {
      window.location.href = result.data;
      return;
    }
    setStore("loading", void 0);
  }
  async function onClickSubscribe(method) {
    setStore("loading", method ?? "checkout");
    const result = await checkoutAction(params.id, window.location.href, window.location.href, method);
    if (result.data) {
      window.location.href = result.data;
      return;
    }
    setStore("loading", void 0);
  }
  return [createComponent(Show, {
    get when() {
      return isBlack();
    },
    get children() {
      var _el$14 = getNextElement(_tmpl$2$1), _el$15 = _el$14.firstChild;
      insert(_el$15, () => i18n.t("workspace.lite.black.message"));
      createRenderEffect(() => className(_el$14, styles.root));
      return _el$14;
    }
  }), createComponent(Show, {
    get when() {
      return memo(() => !!(!isBlack() && props.lite && props.lite.mine))() && props.lite;
    },
    children: (sub) => (() => {
      var _el$48 = getNextElement(_tmpl$5), _el$49 = _el$48.firstChild, _el$50 = _el$49.firstChild, _el$51 = _el$50.firstChild, _el$52 = _el$51.nextSibling, _el$53 = _el$49.nextSibling, _el$56 = _el$53.firstChild, [_el$57, _co$1] = getNextMarker(_el$56.nextSibling), _el$54 = _el$57.nextSibling, _el$55 = _el$54.nextSibling, _el$58 = _el$53.nextSibling, _el$59 = _el$58.firstChild, [_el$60, _co$10] = getNextMarker(_el$59.nextSibling), _el$61 = _el$60.nextSibling, [_el$62, _co$11] = getNextMarker(_el$61.nextSibling), _el$63 = _el$62.nextSibling, [_el$64, _co$12] = getNextMarker(_el$63.nextSibling), _el$65 = _el$58.nextSibling, _el$66 = _el$65.firstChild, _el$67 = _el$66.nextSibling, _el$68 = _el$67.nextSibling, _el$69 = _el$68.nextSibling, _el$70 = _el$69.firstChild, _el$71 = _el$65.nextSibling, _el$72 = _el$71.firstChild, _el$73 = _el$72.firstChild, _el$74 = _el$73.nextSibling, _el$75 = _el$72.nextSibling, _el$76 = _el$75.firstChild, _el$77 = _el$76.nextSibling, _el$78 = _el$77.nextSibling, _el$79 = _el$78.nextSibling, _el$80 = _el$79.firstChild, _el$81 = _el$75.nextSibling, _el$82 = _el$81.firstChild, _el$83 = _el$82.nextSibling, _el$84 = _el$83.nextSibling, _el$85 = _el$84.nextSibling, _el$86 = _el$85.firstChild;
      insert(_el$51, () => i18n.t("workspace.lite.subscription.message"));
      _el$52.$$click = onClickSession;
      insert(_el$52, (() => {
        var _c$4 = memo(() => store.loading === "session");
        return () => _c$4() ? i18n.t("workspace.lite.loading") : i18n.t("workspace.lite.subscription.manage");
      })());
      insert(_el$53, () => i18n.t("workspace.lite.subscription.selectProvider"), _el$57, _co$1);
      insert(_el$55, () => i18n.t("common.learnMore"));
      insert(_el$58, createComponent(LiteUsageItem, {
        get label() {
          return i18n.t("workspace.lite.subscription.rollingUsage");
        },
        get usage() {
          return sub().rollingUsage;
        }
      }), _el$60, _co$10);
      insert(_el$58, createComponent(LiteUsageItem, {
        get label() {
          return i18n.t("workspace.lite.subscription.weeklyUsage");
        },
        get usage() {
          return sub().weeklyUsage;
        }
      }), _el$62, _co$11);
      insert(_el$58, createComponent(LiteUsageItem, {
        get label() {
          return i18n.t("workspace.lite.subscription.monthlyUsage");
        },
        get usage() {
          return sub().monthlyUsage;
        }
      }), _el$64, _co$12);
      setAttribute(_el$65, "action", setLiteUseBalance);
      insert(_el$66, () => i18n.t("workspace.lite.subscription.useBalance"));
      _el$70.addEventListener("change", (e) => e.currentTarget.form?.requestSubmit());
      insert(_el$73, () => i18n.t("workspace.lite.providers.title"));
      insert(_el$74, () => i18n.t("workspace.lite.providers.description"));
      setAttribute(_el$75, "action", setGoAllowTraining);
      insert(_el$76, () => i18n.t("workspace.lite.providers.allowTraining"));
      _el$80.addEventListener("change", (e) => e.currentTarget.form?.requestSubmit());
      setAttribute(_el$81, "action", setGoProviderRouting);
      insert(_el$82, () => i18n.t("workspace.lite.providers.useChina"));
      _el$86.addEventListener("change", (e) => e.currentTarget.form?.requestSubmit());
      createRenderEffect((_p$) => {
        var _v$6 = styles.root, _v$7 = sessionSubmission.pending || busy(), _v$8 = language.route("/docs/providers/#opencode-go"), _v$9 = useBalanceSubmission.pending, _v$0 = allowTrainingSubmission.pending, _v$1 = providerRoutingSubmission.pending;
        _v$6 !== _p$.e && className(_el$48, _p$.e = _v$6);
        _v$7 !== _p$.t && setProperty(_el$52, "disabled", _p$.t = _v$7);
        _v$8 !== _p$.a && setAttribute(_el$55, "href", _p$.a = _v$8);
        _v$9 !== _p$.o && setProperty(_el$70, "disabled", _p$.o = _v$9);
        _v$0 !== _p$.i && setProperty(_el$80, "disabled", _p$.i = _v$0);
        _v$1 !== _p$.n && setProperty(_el$86, "disabled", _p$.n = _v$1);
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0,
        n: void 0
      });
      createRenderEffect(() => setProperty(_el$67, "value", params.id));
      createRenderEffect(() => setProperty(_el$68, "value", sub().useBalance ? "false" : "true"));
      createRenderEffect(() => setProperty(_el$70, "checked", sub().useBalance));
      createRenderEffect(() => setProperty(_el$77, "value", params.id));
      createRenderEffect(() => setProperty(_el$78, "value", sub().allowTraining ? "false" : "true"));
      createRenderEffect(() => setProperty(_el$80, "checked", sub().allowTraining));
      createRenderEffect(() => setProperty(_el$83, "value", params.id));
      createRenderEffect(() => setProperty(_el$84, "value", sub().region.includes("cn") ? "true" : "false"));
      createRenderEffect(() => setProperty(_el$86, "checked", sub().region.includes("cn")));
      runHydrationEvents();
      return _el$48;
    })()
  }), createComponent(Show, {
    get when() {
      return memo(() => !!(!isBlack() && props.lite))() && !props.lite.mine;
    },
    get children() {
      var _el$16 = getNextElement(_tmpl$2$1), _el$17 = _el$16.firstChild;
      insert(_el$17, () => i18n.t("workspace.lite.other.message"));
      createRenderEffect(() => className(_el$16, styles.root));
      return _el$16;
    }
  }), createComponent(Show, {
    get when() {
      return memo(() => !!!isBlack())() && props.lite === null;
    },
    get children() {
      var _el$18 = getNextElement(_tmpl$4), _el$19 = _el$18.firstChild, _el$20 = _el$19.nextSibling, _el$21 = _el$20.nextSibling, _el$22 = _el$21.nextSibling, _el$23 = _el$22.nextSibling, _el$24 = _el$23.firstChild, _el$25 = _el$24.nextSibling, _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling, _el$28 = _el$27.firstChild, _el$30 = _el$28.nextSibling, [_el$31, _co$4] = getNextMarker(_el$30.nextSibling), _el$29 = _el$31.nextSibling, _el$32 = _el$29.nextSibling, [_el$33, _co$5] = getNextMarker(_el$32.nextSibling), _el$46 = _el$23.nextSibling, [_el$47, _co$0] = getNextMarker(_el$46.nextSibling);
      insert(_el$19, createComponent(For, {
        get each() {
          return i18n.t("workspace.lite.promo.description").split(/(\{\{price\}\})/g).filter(Boolean);
        },
        children: (part) => {
          if (part === "{{price}}") return (() => {
            var _el$87 = getNextElement(_tmpl$6);
            insert(_el$87, () => i18n.t("workspace.lite.promo.price"));
            return _el$87;
          })();
          return part;
        }
      }));
      insert(_el$20, () => i18n.t("workspace.lite.promo.modelsTitle"));
      insert(_el$22, () => i18n.t("workspace.lite.promo.footer"));
      _el$24.$$click = () => onClickSubscribe();
      insert(_el$24, (() => {
        var _c$ = memo(() => store.loading === "checkout");
        return () => _c$() ? i18n.t("workspace.lite.promo.subscribing") : i18n.t("workspace.lite.promo.subscribe");
      })());
      _el$25.$$click = () => setStore("showModal", true);
      insert(_el$26, () => i18n.t("workspace.lite.promo.otherMethods"));
      insert(_el$27, createComponent(IconAlipay, {
        style: {
          width: "16px",
          height: "16px"
        }
      }), _el$31, _co$4);
      insert(_el$27, createComponent(IconUpi, {
        style: {
          width: "auto",
          height: "10px"
        }
      }), _el$33, _co$5);
      insert(_el$18, createComponent(Modal, {
        get open() {
          return store.showModal;
        },
        onClose: () => setStore("showModal", false),
        get title() {
          return i18n.t("workspace.lite.promo.selectMethod");
        },
        get children() {
          var _el$34 = getNextElement(_tmpl$3), _el$35 = _el$34.firstChild, _el$36 = _el$35.firstChild, _el$37 = _el$36.firstChild, [_el$38, _co$6] = getNextMarker(_el$37.nextSibling), _el$39 = _el$38.nextSibling, [_el$40, _co$7] = getNextMarker(_el$39.nextSibling), _el$41 = _el$36.nextSibling, _el$42 = _el$41.firstChild, [_el$43, _co$8] = getNextMarker(_el$42.nextSibling), _el$44 = _el$43.nextSibling, [_el$45, _co$9] = getNextMarker(_el$44.nextSibling);
          _el$36.$$click = () => onClickSubscribe("alipay");
          insert(_el$36, createComponent(Show, {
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
          }), _el$38, _co$6);
          insert(_el$36, (() => {
            var _c$2 = memo(() => store.loading === "alipay");
            return () => _c$2() ? i18n.t("workspace.lite.promo.subscribing") : "Alipay";
          })(), _el$40, _co$7);
          _el$41.$$click = () => onClickSubscribe("upi");
          insert(_el$41, createComponent(Show, {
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
          }), _el$43, _co$8);
          insert(_el$41, (() => {
            var _c$3 = memo(() => store.loading === "upi");
            return () => _c$3() ? i18n.t("workspace.lite.promo.subscribing") : "UPI";
          })(), _el$45, _co$9);
          createRenderEffect((_p$) => {
            var _v$ = styles.paymentMethodModal, _v$2 = checkoutSubmission.pending || busy(), _v$3 = checkoutSubmission.pending || busy();
            _v$ !== _p$.e && className(_el$34, _p$.e = _v$);
            _v$2 !== _p$.t && setProperty(_el$36, "disabled", _p$.t = _v$2);
            _v$3 !== _p$.a && setProperty(_el$41, "disabled", _p$.a = _v$3);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          });
          runHydrationEvents();
          return _el$34;
        }
      }), _el$47, _co$0);
      createRenderEffect((_p$) => {
        var _v$4 = styles.root, _v$5 = checkoutSubmission.pending || busy();
        _v$4 !== _p$.e && className(_el$18, _p$.e = _v$4);
        _v$5 !== _p$.t && setProperty(_el$24, "disabled", _p$.t = _v$5);
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      runHydrationEvents();
      return _el$18;
    }
  })];
}
delegateEvents(["click"]);
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=workspace-[id]><section data-component=header-section><!$><!/><p><span><!$><!/> <a target=_blank></a>.</span></p></section><div data-slot=sections><!$><!/><!$><!/>`), _tmpl$2 = /* @__PURE__ */ template(`<section>`);
function index() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const referral = createAsync(() => queryGoReferral(params.id));
  const lite = createAsync(() => queryLiteSubscription(params.id));
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$9 = _el$2.firstChild, [_el$0, _co$2] = getNextMarker(_el$9.nextSibling), _el$3 = _el$0.nextSibling, _el$4 = _el$3.firstChild, _el$7 = _el$4.firstChild, [_el$8, _co$] = getNextMarker(_el$7.nextSibling), _el$5 = _el$8.nextSibling, _el$6 = _el$5.nextSibling, _el$1 = _el$2.nextSibling, _el$10 = _el$1.firstChild, [_el$11, _co$3] = getNextMarker(_el$10.nextSibling), _el$12 = _el$11.nextSibling, [_el$13, _co$4] = getNextMarker(_el$12.nextSibling);
    insert(_el$2, createComponent(IconGo, {}), _el$0, _co$2);
    insert(_el$4, () => i18n.t("workspace.lite.banner.beforeLink"), _el$8, _co$);
    insert(_el$6, () => i18n.t("common.learnMore"));
    insert(_el$1, createComponent(LiteSection, {
      get lite() {
        return lite();
      }
    }), _el$11, _co$3);
    insert(_el$1, createComponent(Show, {
      get when() {
        return referral();
      },
      get fallback() {
        return (() => {
          var _el$14 = getNextElement(_tmpl$2);
          insert(_el$14, () => i18n.t("workspace.lite.loading"));
          return _el$14;
        })();
      },
      children: (summary) => createComponent(GoReferralSection, {
        get workspaceID() {
          return params.id;
        },
        get summary() {
          return summary();
        },
        get lite() {
          return lite();
        }
      })
    }), _el$13, _co$4);
    createRenderEffect(() => setAttribute(_el$6, "href", language.route("/docs/go")));
    return _el$;
  })();
}
export {
  index as default
};
