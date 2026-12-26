import { hr as useParams, eS as createMemo, gR as ssr, fg as escape, eO as createComponent, bc as Show, gU as ssrHydrationKey, hn as useI18n, hk as useAction, hv as useSubmission, gS as ssrAttribute, gW as ssrStyleProperty, eW as createStore, bf as Switch, b5 as Match, aX as For, ew as action, aP as Billing, aU as Database, aQ as BillingTable, ff as eq, gQ as sql, aT as CouponType, aN as Actor, bj as User, gv as query, be as SubscriptionTable, ex as and, fL as isNull, aR as BlackData, bd as Subscription } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { c as createCheckoutUrl, f as formatBalance, b as formatDateUTC, a as formatDateForTable, q as queryBillingInfo, d as querySessionInfo } from "./common-Nu0zwS-I.mjs";
import { l as localizeError, f as formError, a as formErrorReloadAmountMin, b as formErrorReloadTriggerMin } from "./form-error-DkPInooP.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import { t as IconStripe, a as IconAlipay, v as IconWechat, u as IconUpi, j as IconCreditCard } from "./icon-jPXYW3P4.mjs";
import { f as formatResetTime, b as blackResetTimeKeys } from "./format-reset-time-Cmk9MQ1k.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
const root$6 = "_root_al9io_1";
const styles$5 = {
  root: root$6
};
var _tmpl$$6 = ["<button", ' data-color="primary">', "</button>"], _tmpl$2$5 = ["<p", ' data-slot="usage-status"><!--$-->', "<!--/--> <!--$-->", "<!--/--> <!--$-->", "<!--/--><!--$-->", "<!--/-->.</p>"], _tmpl$3$5 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="section-content"><div data-slot="balance"><div data-slot="amount"><!--$-->', '<!--/--><span data-slot="value">', "</span></div><!--$-->", "<!--/--></div><!--$-->", "<!--/--></div></section>"], _tmpl$4$3 = ["<span", ' data-slot="currency">$</span>'], _tmpl$5$2 = ["<form", ' method="post" data-slot="create-form"><div data-slot="input-container"><input required data-component="input" name="limit" type="number"', "><!--$-->", '<!--/--></div><input type="hidden" name="workspaceID"', '><div data-slot="form-actions"><button type="reset" data-color="ghost">', '</button><button type="submit" data-color="primary"', ">", "</button></div></form>"], _tmpl$6$2 = ["<div", ' data-slot="form-error">', "</div>"], _tmpl$7$1 = ["<p", ' data-slot="usage-status">', "</p>"];
const setMonthlyLimit_action = createServerReference(async (form) => {
  const limit = form.get("limit");
  if (!limit) return {
    error: formError.limitRequired
  };
  const numericLimit = parseInt(limit);
  if (numericLimit < 0) return {
    error: formError.monthlyLimitInvalid
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Billing.setMonthlyLimit(numericLimit).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "57febdb66fa462161adef94258b3557858a7bcae013f15c2b7de85d2094182d9");
const setMonthlyLimit = action(setMonthlyLimit_action, "billing.setMonthlyLimit");
function MonthlyLimitSection() {
  const params = useParams();
  const i18n = useI18n();
  const submission = useSubmission(setMonthlyLimit);
  const [store] = createStore({
    show: false
  });
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  return ssr(_tmpl$3$5, ssrHydrationKey() + ssrAttribute("class", escape(styles$5.root, true), false), escape(i18n.t("workspace.monthlyLimit.title")), escape(i18n.t("workspace.monthlyLimit.subtitle")), billingInfo()?.monthlyLimit ? _tmpl$4$3[0] + ssrHydrationKey() + _tmpl$4$3[1] : escape(null), escape(billingInfo()?.monthlyLimit ?? "-"), escape(createComponent(Show, {
    get when() {
      return !store.show;
    },
    get fallback() {
      return ssr(_tmpl$5$2, ssrHydrationKey() + ssrAttribute("action", escape(setMonthlyLimit, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.monthlyLimit.placeholder"), true), false), escape(createComponent(Show, {
        get when() {
          return submission.result && submission.result.error;
        },
        children: (err) => ssr(_tmpl$6$2, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })), ssrAttribute("value", escape(params.id, true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.monthlyLimit.setting")) : escape(i18n.t("workspace.monthlyLimit.set")));
    },
    get children() {
      return ssr(_tmpl$$6, ssrHydrationKey(), billingInfo()?.monthlyLimit ? escape(i18n.t("workspace.monthlyLimit.edit")) : escape(i18n.t("workspace.monthlyLimit.set")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return billingInfo()?.monthlyLimit;
    },
    get fallback() {
      return ssr(_tmpl$7$1, ssrHydrationKey(), escape(i18n.t("workspace.monthlyLimit.noLimit")));
    },
    get children() {
      return ssr(_tmpl$2$5, ssrHydrationKey(), escape(i18n.t("workspace.monthlyLimit.currentUsage.beforeMonth")), escape((/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
        month: "long",
        timeZone: "UTC"
      })), escape(i18n.t("workspace.monthlyLimit.currentUsage.beforeAmount")), (() => {
        const dateLastUsed = billingInfo()?.timeMonthlyUsageUpdated;
        if (!dateLastUsed) return "0";
        const current = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
          year: "numeric",
          month: "long",
          timeZone: "UTC"
        });
        const lastUsed = dateLastUsed.toLocaleDateString(void 0, {
          year: "numeric",
          month: "long",
          timeZone: "UTC"
        });
        if (current !== lastUsed) return "0";
        return escape(((billingInfo()?.monthlyUsage ?? 0) / 1e8).toFixed(2));
      })());
    }
  })));
}
const root$5 = "_root_al2hq_1";
const styles$4 = {
  root: root$5
};
var _tmpl$$5 = ["<button", ' data-color="primary">', "</button>"], _tmpl$2$4 = ["<span", ' data-slot="secret">••••</span>'], _tmpl$3$4 = ["<span", ' data-slot="number">', "</span>"], _tmpl$4$2 = ["<span", ' data-slot="type">', "</span>"], _tmpl$5$1 = ["<div", ' data-slot="balance-right-section"><!--$-->', '<!--/--><div data-slot="credit-card"><div data-slot="card-icon">', '</div><div data-slot="card-details">', '</div><button data-color="ghost"', ">", "</button></div></div>"], _tmpl$6$1 = ["<button", ' data-slot="enable-billing-button" data-color="primary"', ">", "</button>"], _tmpl$7 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p><!--$-->", '<!--/--> <a href="mailto:help@anoma.ly">', "</a> <!--$-->", '<!--/--></p></div><div data-slot="section-content"><div data-slot="balance-display"><div data-slot="balance-amount"><span data-slot="balance-value">$<!--$-->', '<!--/--></span><span data-slot="balance-label">', "</span></div><!--$-->", "<!--/--></div><!--$-->", "<!--/--></div></section>"], _tmpl$8 = ["<div", ' data-slot="add-balance-form-container"><div data-slot="add-balance-form"><label>', '</label><input data-component="input" type="number"', ' step="1"', '><div data-slot="form-actions"><button data-color="ghost" type="button">', '</button><button data-color="primary" type="button"', ">", "</button></div></div><!--$-->", "<!--/--></div>"], _tmpl$9 = ["<div", ' data-slot="form-error">', "</div>"], _tmpl$0 = ["<span", ' data-slot="number">----</span>'];
const createSessionUrl_action$1 = createServerReference(async (workspaceID, returnUrl) => {
  return json(await withActor(() => Billing.generateSessionUrl({
    returnUrl
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message,
    data: void 0
  })), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "785bbfc6c63270d057f771b7310b8857f4684fba4d952a56c87503e436f0a622");
const createSessionUrl$1 = action(createSessionUrl_action$1, "sessionUrl");
function BillingSection() {
  const params = useParams();
  const i18n = useI18n();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  useAction(createCheckoutUrl);
  const checkoutSubmission = useSubmission(createCheckoutUrl);
  useAction(createSessionUrl$1);
  const sessionSubmission = useSubmission(createSessionUrl$1);
  const [store] = createStore({
    showAddBalanceForm: false,
    addBalanceAmount: billingInfo()?.reloadAmount.toString() ?? "",
    checkoutRedirecting: false,
    sessionRedirecting: false
  });
  const balance = createMemo(() => formatBalance(billingInfo()?.balance ?? 0));
  return ssr(_tmpl$7, ssrHydrationKey() + ssrAttribute("class", escape(styles$4.root, true), false), escape(i18n.t("workspace.billing.title")), escape(i18n.t("workspace.billing.subtitle.beforeLink")), escape(i18n.t("workspace.billing.contactUs")), escape(i18n.t("workspace.billing.subtitle.afterLink")), escape(balance()), escape(i18n.t("workspace.billing.currentBalance")), escape(createComponent(Show, {
    get when() {
      return billingInfo()?.customerID;
    },
    get children() {
      return ssr(_tmpl$5$1, ssrHydrationKey(), escape(createComponent(Show, {
        get when() {
          return !store.showAddBalanceForm;
        },
        get fallback() {
          return ssr(_tmpl$8, ssrHydrationKey(), escape(i18n.t("workspace.billing.add")), ssrAttribute("min", escape(billingInfo()?.reloadAmountMin.toString(), true), false), ssrAttribute("value", escape(store.addBalanceAmount, true), false) + ssrAttribute("placeholder", escape(i18n.t("workspace.billing.enterAmount"), true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", !store.addBalanceAmount || checkoutSubmission.pending || store.checkoutRedirecting, true), checkoutSubmission.pending || store.checkoutRedirecting ? escape(i18n.t("workspace.billing.loading")) : escape(i18n.t("workspace.billing.addAction")), escape(createComponent(Show, {
            get when() {
              return checkoutSubmission.result && checkoutSubmission.result.error;
            },
            children: (err) => ssr(_tmpl$9, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
          })));
        },
        get children() {
          return ssr(_tmpl$$5, ssrHydrationKey(), escape(i18n.t("workspace.billing.addBalance")));
        }
      })), escape(createComponent(Switch, {
        get fallback() {
          return createComponent(IconCreditCard, {
            style: {
              width: "24px",
              height: "24px"
            }
          });
        },
        get children() {
          return [createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "link";
            },
            get children() {
              return createComponent(IconStripe, {
                style: {
                  width: "24px",
                  height: "24px"
                }
              });
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "alipay";
            },
            get children() {
              return createComponent(IconAlipay, {
                style: {
                  width: "24px",
                  height: "24px"
                }
              });
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "wechat_pay";
            },
            get children() {
              return createComponent(IconWechat, {
                style: {
                  width: "24px",
                  height: "24px"
                }
              });
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "upi";
            },
            get children() {
              return createComponent(IconUpi, {
                style: {
                  width: "auto",
                  height: "16px"
                }
              });
            }
          })];
        }
      })), escape(createComponent(Switch, {
        get children() {
          return [createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "card";
            },
            get children() {
              return createComponent(Show, {
                get when() {
                  return billingInfo()?.paymentMethodLast4;
                },
                get fallback() {
                  return ssr(_tmpl$0, ssrHydrationKey());
                },
                get children() {
                  return [ssr(_tmpl$2$4, ssrHydrationKey()), ssr(_tmpl$3$4, ssrHydrationKey(), escape(billingInfo()?.paymentMethodLast4))];
                }
              });
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "link";
            },
            get children() {
              return ssr(_tmpl$4$2, ssrHydrationKey(), escape(i18n.t("workspace.billing.linkedToStripe")));
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "alipay";
            },
            get children() {
              return ssr(_tmpl$4$2, ssrHydrationKey(), escape(i18n.t("workspace.billing.alipay")));
            }
          }), createComponent(Match, {
            get when() {
              return billingInfo()?.paymentMethodType === "wechat_pay";
            },
            get children() {
              return ssr(_tmpl$4$2, ssrHydrationKey(), escape(i18n.t("workspace.billing.wechat")));
            }
          })];
        }
      })), ssrAttribute("disabled", sessionSubmission.pending || store.sessionRedirecting, true), sessionSubmission.pending || store.sessionRedirecting ? escape(i18n.t("workspace.billing.loading")) : escape(i18n.t("workspace.billing.manage")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return !billingInfo()?.customerID;
    },
    get children() {
      return ssr(_tmpl$6$1, ssrHydrationKey(), ssrAttribute("disabled", checkoutSubmission.pending || store.checkoutRedirecting, true), checkoutSubmission.pending || store.checkoutRedirecting ? escape(i18n.t("workspace.billing.loading")) : escape(i18n.t("workspace.billing.enable")));
    }
  })));
}
const root$4 = "_root_1pw8w_1";
const styles$3 = {
  root: root$4
};
var _tmpl$$4 = ["<p", "><!--$-->", "<!--/--> <b>", "</b>. <!--$-->", "<!--/--> <b>$<!--$-->", "<!--/--></b> (+$<!--$-->", "<!--/--> <!--$-->", "<!--/-->) <!--$-->", "<!--/--> <b>$<!--$-->", "<!--/--></b>.</p>"], _tmpl$2$3 = ["<form", ' method="post" data-slot="create-form"><div data-slot="form-field"><label><span data-slot="field-label">', '</span><div data-slot="toggle-container"><label data-slot="model-toggle-label"><input type="checkbox" name="reload" value="true"', '><span></span></label></div></label></div><div data-slot="input-row"><div data-slot="input-field"><p>', '</p><input data-component="input" name="reloadAmount" type="number"', ' step="1"', "", '></div><div data-slot="input-field"><p>', '</p><input data-component="input" name="reloadTrigger" type="number"', ' step="1"', "", "></div></div><!--$-->", '<!--/--><input type="hidden" name="workspaceID"', '><div data-slot="form-actions"><button type="button" data-color="ghost">', '</button><button type="submit" data-color="primary"', ">", "</button></div></form>"], _tmpl$3$3 = ["<div", ' data-slot="section-content"><div data-slot="reload-error"><p><!--$-->', "<!--/--> <!--$-->", "<!--/-->. <!--$-->", "<!--/--> <!--$-->", "<!--/-->. <!--$-->", "<!--/--></p><form", ' method="post" data-slot="create-form"><input type="hidden" name="workspaceID"', '><button data-color="ghost" type="submit"', ">", "</button></form></div></div>"], _tmpl$4$1 = ["<section", '><div data-slot="section-title"><h2>', '</h2><div data-slot="title-row"><!--$-->', '<!--/--><button data-color="primary" type="button">', "</button></div></div><!--$-->", "<!--/--><!--$-->", "<!--/--></section>"], _tmpl$5 = ["<p", "><!--$-->", "<!--/--> <b>", "</b>. <!--$-->", "<!--/--></p>"], _tmpl$6 = ["<div", ' data-slot="form-error">', "</div>"];
const reload_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Billing.reload(), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "b4b26ec918494d7ae66ecfa4c32a8c9d10025d1220f792b6a5a65e93df262cbf");
const reload = action(reload_action, "billing.reload");
const setReload_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const reloadValue = form.get("reload") === "true";
  const amountStr = form.get("reloadAmount");
  const triggerStr = form.get("reloadTrigger");
  const reloadAmount = amountStr && amountStr.trim() !== "" ? parseInt(amountStr) : null;
  const reloadTrigger = triggerStr && triggerStr.trim() !== "" ? parseInt(triggerStr) : null;
  if (reloadValue) {
    if (reloadAmount === null || reloadAmount < Billing.RELOAD_AMOUNT_MIN) return {
      error: formErrorReloadAmountMin(Billing.RELOAD_AMOUNT_MIN)
    };
    if (reloadTrigger === null || reloadTrigger < Billing.RELOAD_TRIGGER_MIN) return {
      error: formErrorReloadTriggerMin(Billing.RELOAD_TRIGGER_MIN)
    };
  }
  return json(await Database.use((tx) => tx.update(BillingTable).set({
    reload: reloadValue,
    ...reloadAmount !== null ? {
      reloadAmount
    } : {},
    ...reloadTrigger !== null ? {
      reloadTrigger
    } : {},
    ...reloadValue ? {
      reloadError: null,
      timeReloadError: null
    } : {}
  }).where(eq(BillingTable.workspaceID, workspaceID))), {
    revalidate: queryBillingInfo.key
  });
}, "eb5b677d5145abcdffbc61bfb3cd15522bd2849bfcf8eeccbbb956614860a5aa");
const setReload = action(setReload_action, "billing.setReload");
function ReloadSection() {
  const params = useParams();
  const i18n = useI18n();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const setReloadSubmission = useSubmission(setReload);
  const reloadSubmission = useSubmission(reload);
  const [store] = createStore({
    show: false,
    reload: false,
    reloadAmount: "",
    reloadTrigger: ""
  });
  const processingFee = createMemo(() => {
    const reloadAmount = billingInfo()?.reloadAmount;
    if (!reloadAmount) return "0.00";
    return ((reloadAmount + 0.3) / 0.956 * 0.044 + 0.3).toFixed(2);
  });
  return ssr(_tmpl$4$1, ssrHydrationKey() + ssrAttribute("class", escape(styles$3.root, true), false), escape(i18n.t("workspace.reload.title")), escape(createComponent(Show, {
    get when() {
      return billingInfo()?.reload;
    },
    get fallback() {
      return ssr(_tmpl$5, ssrHydrationKey(), escape(i18n.t("workspace.reload.disabled.before")), escape(i18n.t("workspace.reload.disabled.state")), escape(i18n.t("workspace.reload.disabled.after")));
    },
    get children() {
      return ssr(_tmpl$$4, ssrHydrationKey(), escape(i18n.t("workspace.reload.enabled.before")), escape(i18n.t("workspace.reload.enabled.state")), escape(i18n.t("workspace.reload.enabled.middle")), escape(billingInfo()?.reloadAmount), escape(processingFee()), escape(i18n.t("workspace.reload.processingFee")), escape(i18n.t("workspace.reload.enabled.after")), escape(billingInfo()?.reloadTrigger));
    }
  })), billingInfo()?.reload ? escape(i18n.t("workspace.reload.edit")) : escape(i18n.t("workspace.reload.enable")), escape(createComponent(Show, {
    get when() {
      return store.show;
    },
    get children() {
      return ssr(_tmpl$2$3, ssrHydrationKey() + ssrAttribute("action", escape(setReload, true), false), escape(i18n.t("workspace.reload.enableAutoReload")), ssrAttribute("checked", store.reload, true), escape(i18n.t("workspace.reload.reloadAmount")), ssrAttribute("min", escape(String(billingInfo()?.reloadAmountMin ?? ""), true), false), ssrAttribute("value", escape(store.reloadAmount, true), false) + ssrAttribute("placeholder", escape(String(billingInfo()?.reloadAmount ?? ""), true), false), ssrAttribute("disabled", !store.reload, true), escape(i18n.t("workspace.reload.whenBalanceReaches")), ssrAttribute("min", escape(String(billingInfo()?.reloadTriggerMin ?? ""), true), false), ssrAttribute("value", escape(store.reloadTrigger, true), false) + ssrAttribute("placeholder", escape(String(billingInfo()?.reloadTrigger ?? ""), true), false), ssrAttribute("disabled", !store.reload, true), escape(createComponent(Show, {
        get when() {
          return setReloadSubmission.result && setReloadSubmission.result.error;
        },
        children: (err) => ssr(_tmpl$6, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })), ssrAttribute("value", escape(params.id, true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", setReloadSubmission.pending, true), setReloadSubmission.pending ? escape(i18n.t("workspace.reload.saving")) : escape(i18n.t("workspace.reload.save")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return billingInfo()?.reloadError;
    },
    get children() {
      return ssr(_tmpl$3$3, ssrHydrationKey(), escape(i18n.t("workspace.reload.failedAt")), escape(billingInfo()?.timeReloadError.toLocaleString(void 0, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
      })), escape(i18n.t("workspace.reload.reason")), escape(localizeError(i18n.t, billingInfo()?.reloadError ?? void 0).replace(/\.$/, "")), escape(i18n.t("workspace.reload.updatePaymentMethod")), ssrAttribute("action", escape(reload, true), false), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("disabled", reloadSubmission.pending, true), reloadSubmission.pending ? escape(i18n.t("workspace.reload.retrying")) : escape(i18n.t("workspace.reload.retry")));
    }
  })));
}
const root$3 = "_root_f6xbh_1";
const styles$2 = {
  root: root$3
};
var _tmpl$$3 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="payments-table"><table data-slot="payments-table-element"><thead><tr><th>', "</th><th>", "</th><th>", "</th><th>", "</th></tr></thead><tbody>", "</tbody></table></div></section>"], _tmpl$2$2 = ["<tr", '><td data-slot="payment-date"', ">", '</td><td data-slot="payment-id">', '</td><td data-slot="payment-amount"', "><!--$-->", "<!--/--><!--$-->", '<!--/--></td><td data-slot="payment-receipt">', "</td></tr>"], _tmpl$3$2 = ["<button", ' data-slot="receipt-button">', "</button>"], _tmpl$4 = ["<span", ">-</span>"];
function money(amount, currency) {
  const formatter = currency === "inr" ? new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }) : new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  });
  return formatter.format(amount / 1e8);
}
const getPaymentsInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return await Billing.payments();
  }, workspaceID);
}, "b5d793c83bf3d968eb8f74ec0416c35494e04234eef719af5302bf6daf669eb0");
const getPaymentsInfo = query(getPaymentsInfo_query, "payment.list");
const downloadReceipt_action = createServerReference(async (workspaceID, paymentID) => {
  return withActor(() => Billing.generateReceiptUrl({
    paymentID
  }), workspaceID);
}, "f3ef42b5633518a0595040d04baa42bd85a70efa1a2d45ddbc74ea0e1503c0ad");
const downloadReceipt = action(downloadReceipt_action, "receipt.download");
function PaymentSection() {
  const params = useParams();
  const i18n = useI18n();
  const payments = createAsync(() => getPaymentsInfo(params.id));
  useAction(downloadReceipt);
  return createComponent(Show, {
    get when() {
      return payments() && payments().length > 0;
    },
    get children() {
      return ssr(_tmpl$$3, ssrHydrationKey() + ssrAttribute("class", escape(styles$2.root, true), false), escape(i18n.t("workspace.payments.title")), escape(i18n.t("workspace.payments.subtitle")), escape(i18n.t("workspace.payments.table.date")), escape(i18n.t("workspace.payments.table.paymentId")), escape(i18n.t("workspace.payments.table.amount")), escape(i18n.t("workspace.payments.table.receipt")), escape(createComponent(For, {
        get each() {
          return payments();
        },
        children: (payment) => {
          const date = new Date(payment.timeCreated);
          const amount = payment.enrichment?.type === "subscription" && payment.enrichment.couponID ? 0 : payment.amount;
          const currency = payment.enrichment?.type === "subscription" || payment.enrichment?.type === "lite" ? payment.enrichment.currency : void 0;
          return ssr(_tmpl$2$2, ssrHydrationKey(), ssrAttribute("title", escape(formatDateUTC(date), true), false), escape(formatDateForTable(date)), escape(payment.id), ssrAttribute("data-refunded", !!payment.timeRefunded, false), escape(money(amount, currency)), escape(createComponent(Switch, {
            get children() {
              return [createComponent(Match, {
                get when() {
                  return payment.enrichment?.type === "credit";
                },
                get children() {
                  return [" ", "(", i18n.t("workspace.payments.type.credit"), ")"];
                }
              }), createComponent(Match, {
                get when() {
                  return payment.enrichment?.type === "subscription";
                },
                get children() {
                  return ["(", i18n.t("workspace.payments.type.subscription"), ")"];
                }
              })];
            }
          })), payment.paymentID ? ssr(_tmpl$3$2, ssrHydrationKey(), escape(i18n.t("workspace.payments.view"))) : _tmpl$4[0] + ssrHydrationKey() + _tmpl$4[1]);
        }
      })));
    }
  });
}
const root$2 = "_root_nkaro_1";
const styles$1 = {
  root: root$2
};
const root$1 = "_root_eepkt_1";
const waitlistStyles = {
  root: root$1
};
var _tmpl$$2 = ["<div", ' data-slot="enroll-section"><button data-slot="enroll-button" data-color="primary"', ">", '</button><p data-slot="enroll-note">', "</p></div>"], _tmpl$2$1 = ["<section", '><div data-slot="section-title"><h2>', '</h2><div data-slot="title-row"><p>', '</p><button data-color="danger"', ">", "</button></div></div><!--$-->", "<!--/--></section>"], _tmpl$3$1 = ["<section", '><div data-slot="section-title"><h2>', '</h2><div data-slot="title-row"><p>', '</p><button data-color="primary"', ">", '</button></div></div><div data-slot="usage"><div data-slot="usage-item"><div data-slot="usage-header"><span data-slot="usage-label">', '</span><span data-slot="usage-value"><!--$-->', '<!--/-->%</span></div><div data-slot="progress"><div data-slot="progress-bar" style="', '"></div></div><span data-slot="reset-time"><!--$-->', "<!--/--> <!--$-->", '<!--/--></span></div><div data-slot="usage-item"><div data-slot="usage-header"><span data-slot="usage-label">', '</span><span data-slot="usage-value"><!--$-->', '<!--/-->%</span></div><div data-slot="progress"><div data-slot="progress-bar" style="', '"></div></div><span data-slot="reset-time"><!--$-->', "<!--/--> <!--$-->", "<!--/--></span></div></div><form", ' method="post" data-slot="setting-row"><p>', '</p><input type="hidden" name="workspaceID"', '><input type="hidden" name="useBalance"', '><label data-slot="toggle-label"><input type="checkbox"', "", "><span></span></label></form></section>"];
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
const cancelWaitlist = action(cancelWaitlist_action, "cancelWaitlist");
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
const enroll = action(enroll_action, "enroll");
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
const createSessionUrl = action(createSessionUrl_action, "sessionUrl");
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
const setUseBalance = action(setUseBalance_action, "setUseBalance");
function BlackSection() {
  const params = useParams();
  const i18n = useI18n();
  const billing = createAsync(() => queryBillingInfo(params.id));
  const subscription = createAsync(() => querySubscription(params.id));
  useAction(createSessionUrl);
  const sessionSubmission = useSubmission(createSessionUrl);
  useAction(cancelWaitlist);
  const cancelSubmission = useSubmission(cancelWaitlist);
  useAction(enroll);
  const enrollSubmission = useSubmission(enroll);
  const useBalanceSubmission = useSubmission(setUseBalance);
  const [store] = createStore({
    sessionRedirecting: false,
    cancelled: false,
    enrolled: false
  });
  return [createComponent(Show, {
    get when() {
      return subscription();
    },
    children: (sub) => ssr(_tmpl$3$1, ssrHydrationKey() + ssrAttribute("class", escape(styles$1.root, true), false), escape(i18n.t("workspace.black.subscription.title")), escape(i18n.t("workspace.black.subscription.message", {
      plan: sub().plan
    })), ssrAttribute("disabled", sessionSubmission.pending || store.sessionRedirecting, true), sessionSubmission.pending || store.sessionRedirecting ? escape(i18n.t("workspace.black.loading")) : escape(i18n.t("workspace.black.subscription.manage")), escape(i18n.t("workspace.black.subscription.rollingUsage")), escape(sub().rollingUsage.usagePercent), ssrStyleProperty("width:", `${escape(sub().rollingUsage.usagePercent, true)}%`), escape(i18n.t("workspace.black.subscription.resetsIn")), escape(formatResetTime(sub().rollingUsage.resetInSec, i18n, blackResetTimeKeys)), escape(i18n.t("workspace.black.subscription.weeklyUsage")), escape(sub().weeklyUsage.usagePercent), ssrStyleProperty("width:", `${escape(sub().weeklyUsage.usagePercent, true)}%`), escape(i18n.t("workspace.black.subscription.resetsIn")), escape(formatResetTime(sub().weeklyUsage.resetInSec, i18n, blackResetTimeKeys)), ssrAttribute("action", escape(setUseBalance, true), false), escape(i18n.t("workspace.black.subscription.useBalance")), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("value", sub().useBalance ? "false" : "true", false), ssrAttribute("checked", sub().useBalance, true), ssrAttribute("disabled", useBalanceSubmission.pending, true))
  }), createComponent(Show, {
    get when() {
      return billing()?.timeSubscriptionBooked;
    },
    get children() {
      return ssr(_tmpl$2$1, ssrHydrationKey() + ssrAttribute("class", escape(waitlistStyles.root, true), false), escape(i18n.t("workspace.black.waitlist.title")), billing()?.timeSubscriptionSelected ? escape(i18n.t("workspace.black.waitlist.ready", {
        plan: billing()?.subscriptionPlan ?? ""
      })) : escape(i18n.t("workspace.black.waitlist.joined", {
        plan: billing()?.subscriptionPlan ?? ""
      })), ssrAttribute("disabled", cancelSubmission.pending || store.cancelled, true), cancelSubmission.pending ? escape(i18n.t("workspace.black.waitlist.leaving")) : store.cancelled ? escape(i18n.t("workspace.black.waitlist.left")) : escape(i18n.t("workspace.black.waitlist.leave")), escape(createComponent(Show, {
        get when() {
          return billing()?.timeSubscriptionSelected;
        },
        get children() {
          return ssr(_tmpl$$2, ssrHydrationKey(), ssrAttribute("disabled", enrollSubmission.pending || store.enrolled, true), enrollSubmission.pending ? escape(i18n.t("workspace.black.waitlist.enrolling")) : store.enrolled ? escape(i18n.t("workspace.black.waitlist.enrolled")) : escape(i18n.t("workspace.black.waitlist.enroll")), escape(i18n.t("workspace.black.waitlist.enrollNote")));
        }
      })));
    }
  })];
}
const root = "_root_1kbia_1";
const styles = {
  root
};
var _tmpl$$1 = ["<div", ' data-slot="form-success">', "</div>"], _tmpl$2 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="redeem-container"><form', ' method="post" data-slot="redeem-form"><div data-slot="input-row"><input required data-component="input" name="code" type="text" autocomplete="off"', '><button type="submit" data-color="primary"', ">", "</button></div><!--$-->", "<!--/--><!--$-->", '<!--/--><input type="hidden" name="workspaceID"', "></form></div></section>"], _tmpl$3 = ["<div", ' data-slot="form-error">', "</div>"];
const redeem_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const code = form.get("code")?.trim().toUpperCase();
  if (!code) return {
    error: "Coupon code is required."
  };
  if (!CouponType.includes(code)) return {
    error: "Invalid coupon code."
  };
  return json(await withActor(async () => {
    const actor = Actor.assert("user");
    const email = await User.getAuthEmail(actor.properties.userID);
    if (!email) return {
      error: "No email on account."
    };
    return Billing.redeemCoupon(email, code).then(() => ({
      error: void 0,
      data: true
    })).catch((e) => ({
      error: e.message
    }));
  }, workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "c44650bb99a739c42a1802a25ccdf543b42d633c1e9f0cb92342798d41aee175");
const redeem = action(redeem_action, "billing.redeemCoupon");
function RedeemSection() {
  const params = useParams();
  const i18n = useI18n();
  const submission = useSubmission(redeem);
  return ssr(_tmpl$2, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.redeem.title")), escape(i18n.t("workspace.redeem.subtitle")), ssrAttribute("action", escape(redeem, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.redeem.placeholder"), true), false), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.redeem.redeeming")) : escape(i18n.t("workspace.redeem.redeem")), escape(createComponent(Show, {
    get when() {
      return submission.result && submission.result.error;
    },
    children: (err) => ssr(_tmpl$3, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
  })), escape(createComponent(Show, {
    get when() {
      return submission.result && !submission.result.error && submission.result.data;
    },
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey(), escape(i18n.t("workspace.redeem.success")));
    }
  })), ssrAttribute("value", escape(params.id, true), false));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><div data-slot="sections">', "</div></div>"];
const id$$ = "src/routes/workspace/[id]/billing/index.tsx?pick=default&pick=$css";
function index() {
  const params = useParams();
  const sessionInfo = createAsync(() => querySessionInfo(params.id));
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const isBlack = createMemo(() => billingInfo()?.subscriptionID || billingInfo()?.timeSubscriptionBooked);
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(Show, {
    get when() {
      return sessionInfo()?.isAdmin;
    },
    get children() {
      return [createComponent(Show, {
        get when() {
          return isBlack();
        },
        get children() {
          return createComponent(BlackSection, {});
        }
      }), createComponent(BillingSection, {}), createComponent(RedeemSection, {}), createComponent(Show, {
        get when() {
          return billingInfo()?.customerID;
        },
        get children() {
          return [createComponent(ReloadSection, {}), createComponent(MonthlyLimitSection, {}), createComponent(PaymentSection, {})];
        }
      })];
    }
  })));
}
export {
  index as default,
  id$$
};
