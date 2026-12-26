import { t as delegateEvents, a6 as useI18n, r as createStore, l as createEffect, v as getNextElement, w as getNextMarker, z as insert, C as memo, i as createComponent, Q as runHydrationEvents, T as setAttribute, a4 as use, S as Show, n as createRenderEffect, U as setProperty, h as className, a2 as template, m as createMemo, c as Switch, M as Match, F as For, V as setStyleProperty } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { q as queryBillingInfo, c as createCheckoutUrl, f as formatBalance, a as formatDateForTable, b as formatDateUTC, d as querySessionInfo } from "./common-DFiIm3RU.js";
import { l as localizeError } from "./form-error-thufwPMD.js";
import { a as action, c as useSubmission, u as useAction } from "./action-CqPuzXS5.js";
import { p as useParams, q as query } from "./query-BzeN8g1a.js";
import { t as IconStripe, a as IconAlipay, v as IconWechat, u as IconUpi, j as IconCreditCard } from "./icon-DaAPixBy.js";
import { f as formatResetTime, b as blackResetTimeKeys } from "./format-reset-time-Cmk9MQ1k.js";
const root$6 = "_root_al9io_1";
const styles$5 = {
  root: root$6
};
var _tmpl$$6 = /* @__PURE__ */ template(`<button data-color=primary>`), _tmpl$2$5 = /* @__PURE__ */ template(`<p data-slot=usage-status><!$><!/> <!$><!/> <!$><!/><!$><!/>.`), _tmpl$3$5 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p></p></div><div data-slot=section-content><div data-slot=balance><div data-slot=amount><!$><!/><span data-slot=value></span></div><!$><!/></div><!$><!/>`), _tmpl$4$3 = /* @__PURE__ */ template(`<span data-slot=currency>$`), _tmpl$5$2 = /* @__PURE__ */ template(`<form method=post data-slot=create-form><div data-slot=input-container><input required data-component=input name=limit type=number><!$><!/></div><input type=hidden name=workspaceID><div data-slot=form-actions><button type=reset data-color=ghost></button><button type=submit data-color=primary>`), _tmpl$6$2 = /* @__PURE__ */ template(`<div data-slot=form-error>`), _tmpl$7$1 = /* @__PURE__ */ template(`<p data-slot=usage-status>`);
const setMonthlyLimit_action = createServerReference("57febdb66fa462161adef94258b3557858a7bcae013f15c2b7de85d2094182d9");
const setMonthlyLimit = action(setMonthlyLimit_action, "billing.setMonthlyLimit");
function MonthlyLimitSection() {
  const params = useParams();
  const i18n = useI18n();
  const submission = useSubmission(setMonthlyLimit);
  const [store, setStore] = createStore({
    show: false
  });
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  let input;
  createEffect(() => {
    if (!submission.pending && submission.result && !submission.result.error) {
      hide();
    }
  });
  function show() {
    while (true) {
      submission.clear();
      if (!submission.result) break;
    }
    setStore("show", true);
    input.focus();
  }
  function hide() {
    setStore("show", false);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$3$5), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$2.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$9 = _el$7.firstChild, [_el$0, _co$] = getNextMarker(_el$9.nextSibling), _el$8 = _el$0.nextSibling, _el$10 = _el$7.nextSibling, [_el$11, _co$2] = getNextMarker(_el$10.nextSibling), _el$24 = _el$6.nextSibling, [_el$25, _co$7] = getNextMarker(_el$24.nextSibling);
    insert(_el$3, () => i18n.t("workspace.monthlyLimit.title"));
    insert(_el$4, () => i18n.t("workspace.monthlyLimit.subtitle"));
    insert(_el$7, (() => {
      var _c$ = memo(() => !!billingInfo()?.monthlyLimit);
      return () => _c$() ? getNextElement(_tmpl$4$3) : null;
    })(), _el$0, _co$);
    insert(_el$8, () => billingInfo()?.monthlyLimit ?? "-");
    insert(_el$6, createComponent(Show, {
      get when() {
        return !store.show;
      },
      get fallback() {
        return (() => {
          var _el$27 = getNextElement(_tmpl$5$2), _el$28 = _el$27.firstChild, _el$29 = _el$28.firstChild, _el$30 = _el$29.nextSibling, [_el$31, _co$8] = getNextMarker(_el$30.nextSibling), _el$32 = _el$28.nextSibling, _el$33 = _el$32.nextSibling, _el$34 = _el$33.firstChild, _el$35 = _el$34.nextSibling;
          setAttribute(_el$27, "action", setMonthlyLimit);
          use((r) => input = r, _el$29);
          insert(_el$28, createComponent(Show, {
            get when() {
              return memo(() => !!submission.result)() && submission.result.error;
            },
            children: (err) => (() => {
              var _el$36 = getNextElement(_tmpl$6$2);
              insert(_el$36, () => localizeError(i18n.t, err()));
              return _el$36;
            })()
          }), _el$31, _co$8);
          _el$34.$$click = () => hide();
          insert(_el$34, () => i18n.t("common.cancel"));
          insert(_el$35, (() => {
            var _c$3 = memo(() => !!submission.pending);
            return () => _c$3() ? i18n.t("workspace.monthlyLimit.setting") : i18n.t("workspace.monthlyLimit.set");
          })());
          createRenderEffect((_p$) => {
            var _v$ = i18n.t("workspace.monthlyLimit.placeholder"), _v$2 = submission.pending;
            _v$ !== _p$.e && setAttribute(_el$29, "placeholder", _p$.e = _v$);
            _v$2 !== _p$.t && setProperty(_el$35, "disabled", _p$.t = _v$2);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          createRenderEffect(() => setProperty(_el$32, "value", params.id));
          runHydrationEvents();
          return _el$27;
        })();
      },
      get children() {
        var _el$1 = getNextElement(_tmpl$$6);
        _el$1.$$click = () => show();
        insert(_el$1, (() => {
          var _c$2 = memo(() => !!billingInfo()?.monthlyLimit);
          return () => _c$2() ? i18n.t("workspace.monthlyLimit.edit") : i18n.t("workspace.monthlyLimit.set");
        })());
        runHydrationEvents();
        return _el$1;
      }
    }), _el$11, _co$2);
    insert(_el$5, createComponent(Show, {
      get when() {
        return billingInfo()?.monthlyLimit;
      },
      get fallback() {
        return (() => {
          var _el$37 = getNextElement(_tmpl$7$1);
          insert(_el$37, () => i18n.t("workspace.monthlyLimit.noLimit"));
          return _el$37;
        })();
      },
      get children() {
        var _el$12 = getNextElement(_tmpl$2$5), _el$16 = _el$12.firstChild, [_el$17, _co$3] = getNextMarker(_el$16.nextSibling), _el$13 = _el$17.nextSibling, _el$18 = _el$13.nextSibling, [_el$19, _co$4] = getNextMarker(_el$18.nextSibling), _el$14 = _el$19.nextSibling, _el$20 = _el$14.nextSibling, [_el$21, _co$5] = getNextMarker(_el$20.nextSibling), _el$22 = _el$21.nextSibling, [_el$23, _co$6] = getNextMarker(_el$22.nextSibling);
        _el$23.nextSibling;
        insert(_el$12, () => i18n.t("workspace.monthlyLimit.currentUsage.beforeMonth"), _el$17, _co$3);
        insert(_el$12, () => (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
          month: "long",
          timeZone: "UTC"
        }), _el$19, _co$4);
        insert(_el$12, () => i18n.t("workspace.monthlyLimit.currentUsage.beforeAmount"), _el$21, _co$5);
        insert(_el$12, () => {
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
          return ((billingInfo()?.monthlyUsage ?? 0) / 1e8).toFixed(2);
        }, _el$23, _co$6);
        return _el$12;
      }
    }), _el$25, _co$7);
    createRenderEffect(() => className(_el$, styles$5.root));
    return _el$;
  })();
}
delegateEvents(["click"]);
const root$5 = "_root_al2hq_1";
const styles$4 = {
  root: root$5
};
var _tmpl$$5 = /* @__PURE__ */ template(`<button data-color=primary>`), _tmpl$2$4 = /* @__PURE__ */ template(`<span data-slot=secret>••••`), _tmpl$3$4 = /* @__PURE__ */ template(`<span data-slot=number>`), _tmpl$4$2 = /* @__PURE__ */ template(`<span data-slot=type>`), _tmpl$5$1 = /* @__PURE__ */ template(`<div data-slot=balance-right-section><!$><!/><div data-slot=credit-card><div data-slot=card-icon></div><div data-slot=card-details></div><button data-color=ghost>`), _tmpl$6$1 = /* @__PURE__ */ template(`<button data-slot=enable-billing-button data-color=primary>`), _tmpl$7 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p><!$><!/> <a href=mailto:help@anoma.ly></a> <!$><!/></p></div><div data-slot=section-content><div data-slot=balance-display><div data-slot=balance-amount><span data-slot=balance-value>$<!$><!/></span><span data-slot=balance-label></span></div><!$><!/></div><!$><!/>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-slot=add-balance-form-container><div data-slot=add-balance-form><label></label><input data-component=input type=number step=1><div data-slot=form-actions><button data-color=ghost type=button></button><button data-color=primary type=button></button></div></div><!$><!/>`), _tmpl$9 = /* @__PURE__ */ template(`<div data-slot=form-error>`), _tmpl$0 = /* @__PURE__ */ template(`<span data-slot=number>----`);
const createSessionUrl_action$1 = createServerReference("785bbfc6c63270d057f771b7310b8857f4684fba4d952a56c87503e436f0a622");
const createSessionUrl$1 = action(createSessionUrl_action$1, "sessionUrl");
function BillingSection() {
  const params = useParams();
  const i18n = useI18n();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const checkoutAction = useAction(createCheckoutUrl);
  const checkoutSubmission = useSubmission(createCheckoutUrl);
  const sessionAction = useAction(createSessionUrl$1);
  const sessionSubmission = useSubmission(createSessionUrl$1);
  const [store, setStore] = createStore({
    showAddBalanceForm: false,
    addBalanceAmount: billingInfo()?.reloadAmount.toString() ?? "",
    checkoutRedirecting: false,
    sessionRedirecting: false
  });
  createEffect(() => {
    const info = billingInfo();
    if (info) {
      setStore("addBalanceAmount", info.reloadAmount.toString());
    }
  });
  const balance = createMemo(() => formatBalance(billingInfo()?.balance ?? 0));
  async function onClickCheckout() {
    const amount = parseInt(store.addBalanceAmount);
    const baseUrl = window.location.href;
    const checkout = await checkoutAction(params.id, amount, baseUrl, baseUrl);
    if (checkout && checkout.data) {
      setStore("checkoutRedirecting", true);
      window.location.href = checkout.data;
    }
  }
  async function onClickSession() {
    const baseUrl = window.location.href;
    const sessionUrl = await sessionAction(params.id, baseUrl);
    if (sessionUrl && sessionUrl.data) {
      setStore("sessionRedirecting", true);
      window.location.href = sessionUrl.data;
    }
  }
  function showAddBalanceForm() {
    while (true) {
      checkoutSubmission.clear();
      if (!checkoutSubmission.result) break;
    }
    setStore({
      showAddBalanceForm: true
    });
  }
  function hideAddBalanceForm() {
    setStore("showAddBalanceForm", false);
    checkoutSubmission.clear();
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$7), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$8 = _el$4.firstChild, [_el$9, _co$] = getNextMarker(_el$8.nextSibling), _el$5 = _el$9.nextSibling, _el$6 = _el$5.nextSibling, _el$7 = _el$6.nextSibling, _el$0 = _el$7.nextSibling, [_el$1, _co$2] = getNextMarker(_el$0.nextSibling), _el$10 = _el$2.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$11.firstChild, _el$13 = _el$12.firstChild, _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, [_el$16, _co$3] = getNextMarker(_el$15.nextSibling), _el$17 = _el$13.nextSibling, _el$31 = _el$12.nextSibling, [_el$32, _co$5] = getNextMarker(_el$31.nextSibling), _el$34 = _el$11.nextSibling, [_el$35, _co$6] = getNextMarker(_el$34.nextSibling);
    insert(_el$3, () => i18n.t("workspace.billing.title"));
    insert(_el$4, () => i18n.t("workspace.billing.subtitle.beforeLink"), _el$9, _co$);
    insert(_el$6, () => i18n.t("workspace.billing.contactUs"));
    insert(_el$4, () => i18n.t("workspace.billing.subtitle.afterLink"), _el$1, _co$2);
    insert(_el$13, balance, _el$16, _co$3);
    insert(_el$17, () => i18n.t("workspace.billing.currentBalance"));
    insert(_el$11, createComponent(Show, {
      get when() {
        return billingInfo()?.customerID;
      },
      get children() {
        var _el$18 = getNextElement(_tmpl$5$1), _el$29 = _el$18.firstChild, [_el$30, _co$4] = getNextMarker(_el$29.nextSibling), _el$20 = _el$30.nextSibling, _el$21 = _el$20.firstChild, _el$22 = _el$21.nextSibling, _el$28 = _el$22.nextSibling;
        insert(_el$18, createComponent(Show, {
          get when() {
            return !store.showAddBalanceForm;
          },
          get fallback() {
            return (() => {
              var _el$36 = getNextElement(_tmpl$8), _el$37 = _el$36.firstChild, _el$38 = _el$37.firstChild, _el$39 = _el$38.nextSibling, _el$40 = _el$39.nextSibling, _el$41 = _el$40.firstChild, _el$42 = _el$41.nextSibling, _el$43 = _el$37.nextSibling, [_el$44, _co$7] = getNextMarker(_el$43.nextSibling);
              insert(_el$38, () => i18n.t("workspace.billing.add"));
              _el$39.$$input = (e) => {
                setStore("addBalanceAmount", e.currentTarget.value);
                checkoutSubmission.clear();
              };
              _el$41.$$click = () => hideAddBalanceForm();
              insert(_el$41, () => i18n.t("common.cancel"));
              _el$42.$$click = onClickCheckout;
              insert(_el$42, (() => {
                var _c$3 = memo(() => !!(checkoutSubmission.pending || store.checkoutRedirecting));
                return () => _c$3() ? i18n.t("workspace.billing.loading") : i18n.t("workspace.billing.addAction");
              })());
              insert(_el$36, createComponent(Show, {
                get when() {
                  return memo(() => !!checkoutSubmission.result)() && checkoutSubmission.result.error;
                },
                children: (err) => (() => {
                  var _el$45 = getNextElement(_tmpl$9);
                  insert(_el$45, () => localizeError(i18n.t, err()));
                  return _el$45;
                })()
              }), _el$44, _co$7);
              createRenderEffect((_p$) => {
                var _v$ = billingInfo()?.reloadAmountMin.toString(), _v$2 = i18n.t("workspace.billing.enterAmount"), _v$3 = !store.addBalanceAmount || checkoutSubmission.pending || store.checkoutRedirecting;
                _v$ !== _p$.e && setAttribute(_el$39, "min", _p$.e = _v$);
                _v$2 !== _p$.t && setAttribute(_el$39, "placeholder", _p$.t = _v$2);
                _v$3 !== _p$.a && setProperty(_el$42, "disabled", _p$.a = _v$3);
                return _p$;
              }, {
                e: void 0,
                t: void 0,
                a: void 0
              });
              createRenderEffect(() => setProperty(_el$39, "value", store.addBalanceAmount));
              runHydrationEvents();
              return _el$36;
            })();
          },
          get children() {
            var _el$19 = getNextElement(_tmpl$$5);
            _el$19.$$click = () => showAddBalanceForm();
            insert(_el$19, () => i18n.t("workspace.billing.addBalance"));
            runHydrationEvents();
            return _el$19;
          }
        }), _el$30, _co$4);
        insert(_el$21, createComponent(Switch, {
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
        }));
        insert(_el$22, createComponent(Switch, {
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
                    return getNextElement(_tmpl$0);
                  },
                  get children() {
                    return [getNextElement(_tmpl$2$4), (() => {
                      var _el$24 = getNextElement(_tmpl$3$4);
                      insert(_el$24, () => billingInfo()?.paymentMethodLast4);
                      return _el$24;
                    })()];
                  }
                });
              }
            }), createComponent(Match, {
              get when() {
                return billingInfo()?.paymentMethodType === "link";
              },
              get children() {
                var _el$25 = getNextElement(_tmpl$4$2);
                insert(_el$25, () => i18n.t("workspace.billing.linkedToStripe"));
                return _el$25;
              }
            }), createComponent(Match, {
              get when() {
                return billingInfo()?.paymentMethodType === "alipay";
              },
              get children() {
                var _el$26 = getNextElement(_tmpl$4$2);
                insert(_el$26, () => i18n.t("workspace.billing.alipay"));
                return _el$26;
              }
            }), createComponent(Match, {
              get when() {
                return billingInfo()?.paymentMethodType === "wechat_pay";
              },
              get children() {
                var _el$27 = getNextElement(_tmpl$4$2);
                insert(_el$27, () => i18n.t("workspace.billing.wechat"));
                return _el$27;
              }
            })];
          }
        }));
        _el$28.$$click = onClickSession;
        insert(_el$28, (() => {
          var _c$ = memo(() => !!(sessionSubmission.pending || store.sessionRedirecting));
          return () => _c$() ? i18n.t("workspace.billing.loading") : i18n.t("workspace.billing.manage");
        })());
        createRenderEffect(() => setProperty(_el$28, "disabled", sessionSubmission.pending || store.sessionRedirecting));
        runHydrationEvents();
        return _el$18;
      }
    }), _el$32, _co$5);
    insert(_el$10, createComponent(Show, {
      get when() {
        return !billingInfo()?.customerID;
      },
      get children() {
        var _el$33 = getNextElement(_tmpl$6$1);
        _el$33.$$click = onClickCheckout;
        insert(_el$33, (() => {
          var _c$2 = memo(() => !!(checkoutSubmission.pending || store.checkoutRedirecting));
          return () => _c$2() ? i18n.t("workspace.billing.loading") : i18n.t("workspace.billing.enable");
        })());
        createRenderEffect(() => setProperty(_el$33, "disabled", checkoutSubmission.pending || store.checkoutRedirecting));
        runHydrationEvents();
        return _el$33;
      }
    }), _el$35, _co$6);
    createRenderEffect(() => className(_el$, styles$4.root));
    return _el$;
  })();
}
delegateEvents(["click", "input"]);
const root$4 = "_root_1pw8w_1";
const styles$3 = {
  root: root$4
};
var _tmpl$$4 = /* @__PURE__ */ template(`<p><!$><!/> <b></b>. <!$><!/> <b>$<!$><!/></b> (+$<!$><!/> <!$><!/>) <!$><!/> <b>$<!$><!/></b>.`), _tmpl$2$3 = /* @__PURE__ */ template(`<form method=post data-slot=create-form><div data-slot=form-field><label><span data-slot=field-label></span><div data-slot=toggle-container><label data-slot=model-toggle-label><input type=checkbox name=reload value=true><span></span></label></div></label></div><div data-slot=input-row><div data-slot=input-field><p></p><input data-component=input name=reloadAmount type=number step=1></div><div data-slot=input-field><p></p><input data-component=input name=reloadTrigger type=number step=1></div></div><!$><!/><input type=hidden name=workspaceID><div data-slot=form-actions><button type=button data-color=ghost></button><button type=submit data-color=primary>`), _tmpl$3$3 = /* @__PURE__ */ template(`<div data-slot=section-content><div data-slot=reload-error><p><!$><!/> <!$><!/>. <!$><!/> <!$><!/>. <!$><!/></p><form method=post data-slot=create-form><input type=hidden name=workspaceID><button data-color=ghost type=submit>`), _tmpl$4$1 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><div data-slot=title-row><!$><!/><button data-color=primary type=button></button></div></div><!$><!/><!$><!/>`), _tmpl$5 = /* @__PURE__ */ template(`<p><!$><!/> <b></b>. <!$><!/>`), _tmpl$6 = /* @__PURE__ */ template(`<div data-slot=form-error>`);
const reload_action = createServerReference("b4b26ec918494d7ae66ecfa4c32a8c9d10025d1220f792b6a5a65e93df262cbf");
const reload = action(reload_action, "billing.reload");
const setReload_action = createServerReference("eb5b677d5145abcdffbc61bfb3cd15522bd2849bfcf8eeccbbb956614860a5aa");
const setReload = action(setReload_action, "billing.setReload");
function ReloadSection() {
  const params = useParams();
  const i18n = useI18n();
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const setReloadSubmission = useSubmission(setReload);
  const reloadSubmission = useSubmission(reload);
  const [store, setStore] = createStore({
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
  createEffect(() => {
    if (!setReloadSubmission.pending && setReloadSubmission.result && !setReloadSubmission.result.error) {
      setStore("show", false);
    }
  });
  function show() {
    while (true) {
      setReloadSubmission.clear();
      if (!setReloadSubmission.result) break;
    }
    const info = billingInfo();
    setStore("show", true);
    setStore("reload", true);
    setStore("reloadAmount", String(info.reloadAmount));
    setStore("reloadTrigger", String(info.reloadTrigger));
  }
  function hide() {
    setStore("show", false);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$4$1), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$32 = _el$4.firstChild, [_el$33, _co$8] = getNextMarker(_el$32.nextSibling), _el$31 = _el$33.nextSibling, _el$75 = _el$2.nextSibling, [_el$76, _co$13] = getNextMarker(_el$75.nextSibling), _el$77 = _el$76.nextSibling, [_el$78, _co$14] = getNextMarker(_el$77.nextSibling);
    insert(_el$3, () => i18n.t("workspace.reload.title"));
    insert(_el$4, createComponent(Show, {
      get when() {
        return billingInfo()?.reload;
      },
      get fallback() {
        return (() => {
          var _el$79 = getNextElement(_tmpl$5), _el$84 = _el$79.firstChild, [_el$85, _co$15] = getNextMarker(_el$84.nextSibling), _el$80 = _el$85.nextSibling, _el$81 = _el$80.nextSibling, _el$82 = _el$81.nextSibling, _el$86 = _el$82.nextSibling, [_el$87, _co$16] = getNextMarker(_el$86.nextSibling);
          insert(_el$79, () => i18n.t("workspace.reload.disabled.before"), _el$85, _co$15);
          insert(_el$81, () => i18n.t("workspace.reload.disabled.state"));
          insert(_el$79, () => i18n.t("workspace.reload.disabled.after"), _el$87, _co$16);
          return _el$79;
        })();
      },
      get children() {
        var _el$5 = getNextElement(_tmpl$$4), _el$21 = _el$5.firstChild, [_el$22, _co$3] = getNextMarker(_el$21.nextSibling), _el$6 = _el$22.nextSibling, _el$7 = _el$6.nextSibling, _el$8 = _el$7.nextSibling, _el$23 = _el$8.nextSibling, [_el$24, _co$4] = getNextMarker(_el$23.nextSibling), _el$0 = _el$24.nextSibling, _el$1 = _el$0.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, [_el$12, _co$] = getNextMarker(_el$11.nextSibling), _el$13 = _el$1.nextSibling, _el$25 = _el$13.nextSibling, [_el$26, _co$5] = getNextMarker(_el$25.nextSibling), _el$14 = _el$26.nextSibling, _el$27 = _el$14.nextSibling, [_el$28, _co$6] = getNextMarker(_el$27.nextSibling), _el$15 = _el$28.nextSibling, _el$29 = _el$15.nextSibling, [_el$30, _co$7] = getNextMarker(_el$29.nextSibling), _el$16 = _el$30.nextSibling, _el$17 = _el$16.nextSibling, _el$18 = _el$17.firstChild, _el$19 = _el$18.nextSibling, [_el$20, _co$2] = getNextMarker(_el$19.nextSibling);
        insert(_el$5, () => i18n.t("workspace.reload.enabled.before"), _el$22, _co$3);
        insert(_el$7, () => i18n.t("workspace.reload.enabled.state"));
        insert(_el$5, () => i18n.t("workspace.reload.enabled.middle"), _el$24, _co$4);
        insert(_el$1, () => billingInfo()?.reloadAmount, _el$12, _co$);
        insert(_el$5, processingFee, _el$26, _co$5);
        insert(_el$5, () => i18n.t("workspace.reload.processingFee"), _el$28, _co$6);
        insert(_el$5, () => i18n.t("workspace.reload.enabled.after"), _el$30, _co$7);
        insert(_el$17, () => billingInfo()?.reloadTrigger, _el$20, _co$2);
        return _el$5;
      }
    }), _el$33, _co$8);
    _el$31.$$click = () => show();
    insert(_el$31, (() => {
      var _c$ = memo(() => !!billingInfo()?.reload);
      return () => _c$() ? i18n.t("workspace.reload.edit") : i18n.t("workspace.reload.enable");
    })());
    insert(_el$, createComponent(Show, {
      get when() {
        return store.show;
      },
      get children() {
        var _el$34 = getNextElement(_tmpl$2$3), _el$35 = _el$34.firstChild, _el$36 = _el$35.firstChild, _el$37 = _el$36.firstChild, _el$38 = _el$37.nextSibling, _el$39 = _el$38.firstChild, _el$40 = _el$39.firstChild, _el$41 = _el$35.nextSibling, _el$42 = _el$41.firstChild, _el$43 = _el$42.firstChild, _el$44 = _el$43.nextSibling, _el$45 = _el$42.nextSibling, _el$46 = _el$45.firstChild, _el$47 = _el$46.nextSibling, _el$52 = _el$41.nextSibling, [_el$53, _co$9] = getNextMarker(_el$52.nextSibling), _el$48 = _el$53.nextSibling, _el$49 = _el$48.nextSibling, _el$50 = _el$49.firstChild, _el$51 = _el$50.nextSibling;
        setAttribute(_el$34, "action", setReload);
        insert(_el$37, () => i18n.t("workspace.reload.enableAutoReload"));
        _el$40.addEventListener("change", (e) => setStore("reload", e.currentTarget.checked));
        insert(_el$43, () => i18n.t("workspace.reload.reloadAmount"));
        _el$44.$$input = (e) => setStore("reloadAmount", e.currentTarget.value);
        insert(_el$46, () => i18n.t("workspace.reload.whenBalanceReaches"));
        _el$47.$$input = (e) => setStore("reloadTrigger", e.currentTarget.value);
        insert(_el$34, createComponent(Show, {
          get when() {
            return memo(() => !!setReloadSubmission.result)() && setReloadSubmission.result.error;
          },
          children: (err) => (() => {
            var _el$88 = getNextElement(_tmpl$6);
            insert(_el$88, () => localizeError(i18n.t, err()));
            return _el$88;
          })()
        }), _el$53, _co$9);
        _el$50.$$click = () => hide();
        insert(_el$50, () => i18n.t("common.cancel"));
        insert(_el$51, (() => {
          var _c$2 = memo(() => !!setReloadSubmission.pending);
          return () => _c$2() ? i18n.t("workspace.reload.saving") : i18n.t("workspace.reload.save");
        })());
        createRenderEffect((_p$) => {
          var _v$ = String(billingInfo()?.reloadAmountMin ?? ""), _v$2 = String(billingInfo()?.reloadAmount ?? ""), _v$3 = !store.reload, _v$4 = String(billingInfo()?.reloadTriggerMin ?? ""), _v$5 = String(billingInfo()?.reloadTrigger ?? ""), _v$6 = !store.reload, _v$7 = setReloadSubmission.pending;
          _v$ !== _p$.e && setAttribute(_el$44, "min", _p$.e = _v$);
          _v$2 !== _p$.t && setAttribute(_el$44, "placeholder", _p$.t = _v$2);
          _v$3 !== _p$.a && setProperty(_el$44, "disabled", _p$.a = _v$3);
          _v$4 !== _p$.o && setAttribute(_el$47, "min", _p$.o = _v$4);
          _v$5 !== _p$.i && setAttribute(_el$47, "placeholder", _p$.i = _v$5);
          _v$6 !== _p$.n && setProperty(_el$47, "disabled", _p$.n = _v$6);
          _v$7 !== _p$.s && setProperty(_el$51, "disabled", _p$.s = _v$7);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0,
          i: void 0,
          n: void 0,
          s: void 0
        });
        createRenderEffect(() => setProperty(_el$40, "checked", store.reload));
        createRenderEffect(() => setProperty(_el$44, "value", store.reloadAmount));
        createRenderEffect(() => setProperty(_el$47, "value", store.reloadTrigger));
        createRenderEffect(() => setProperty(_el$48, "value", params.id));
        runHydrationEvents();
        return _el$34;
      }
    }), _el$76, _co$13);
    insert(_el$, createComponent(Show, {
      get when() {
        return billingInfo()?.reloadError;
      },
      get children() {
        var _el$54 = getNextElement(_tmpl$3$3), _el$55 = _el$54.firstChild, _el$56 = _el$55.firstChild, _el$62 = _el$56.firstChild, [_el$63, _co$0] = getNextMarker(_el$62.nextSibling), _el$57 = _el$63.nextSibling, _el$64 = _el$57.nextSibling, [_el$65, _co$1] = getNextMarker(_el$64.nextSibling), _el$58 = _el$65.nextSibling, _el$66 = _el$58.nextSibling, [_el$67, _co$10] = getNextMarker(_el$66.nextSibling), _el$59 = _el$67.nextSibling, _el$68 = _el$59.nextSibling, [_el$69, _co$11] = getNextMarker(_el$68.nextSibling), _el$60 = _el$69.nextSibling, _el$70 = _el$60.nextSibling, [_el$71, _co$12] = getNextMarker(_el$70.nextSibling), _el$72 = _el$56.nextSibling, _el$73 = _el$72.firstChild, _el$74 = _el$73.nextSibling;
        insert(_el$56, () => i18n.t("workspace.reload.failedAt"), _el$63, _co$0);
        insert(_el$56, () => billingInfo()?.timeReloadError.toLocaleString(void 0, {
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit"
        }), _el$65, _co$1);
        insert(_el$56, () => i18n.t("workspace.reload.reason"), _el$67, _co$10);
        insert(_el$56, () => localizeError(i18n.t, billingInfo()?.reloadError ?? void 0).replace(/\.$/, ""), _el$69, _co$11);
        insert(_el$56, () => i18n.t("workspace.reload.updatePaymentMethod"), _el$71, _co$12);
        setAttribute(_el$72, "action", reload);
        insert(_el$74, (() => {
          var _c$3 = memo(() => !!reloadSubmission.pending);
          return () => _c$3() ? i18n.t("workspace.reload.retrying") : i18n.t("workspace.reload.retry");
        })());
        createRenderEffect(() => setProperty(_el$74, "disabled", reloadSubmission.pending));
        createRenderEffect(() => setProperty(_el$73, "value", params.id));
        return _el$54;
      }
    }), _el$78, _co$14);
    createRenderEffect(() => className(_el$, styles$3.root));
    runHydrationEvents();
    return _el$;
  })();
}
delegateEvents(["click", "input"]);
const root$3 = "_root_f6xbh_1";
const styles$2 = {
  root: root$3
};
var _tmpl$$3 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p></p></div><div data-slot=payments-table><table data-slot=payments-table-element><thead><tr><th></th><th></th><th></th><th></th></tr></thead><tbody>`), _tmpl$2$2 = /* @__PURE__ */ template(`<tr><td data-slot=payment-date></td><td data-slot=payment-id></td><td data-slot=payment-amount><!$><!/><!$><!/></td><td data-slot=payment-receipt>`), _tmpl$3$2 = /* @__PURE__ */ template(`<button data-slot=receipt-button>`), _tmpl$4 = /* @__PURE__ */ template(`<span>-`);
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
const getPaymentsInfo_query = createServerReference("b5d793c83bf3d968eb8f74ec0416c35494e04234eef719af5302bf6daf669eb0");
const getPaymentsInfo = query(getPaymentsInfo_query, "payment.list");
const downloadReceipt_action = createServerReference("f3ef42b5633518a0595040d04baa42bd85a70efa1a2d45ddbc74ea0e1503c0ad");
const downloadReceipt = action(downloadReceipt_action, "receipt.download");
function PaymentSection() {
  const params = useParams();
  const i18n = useI18n();
  const payments = createAsync(() => getPaymentsInfo(params.id));
  const downloadReceiptAction = useAction(downloadReceipt);
  return createComponent(Show, {
    get when() {
      return memo(() => !!payments())() && payments().length > 0;
    },
    get children() {
      var _el$ = getNextElement(_tmpl$$3), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$2.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$8 = _el$7.firstChild, _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, _el$1 = _el$0.nextSibling, _el$10 = _el$1.nextSibling, _el$11 = _el$7.nextSibling;
      insert(_el$3, () => i18n.t("workspace.payments.title"));
      insert(_el$4, () => i18n.t("workspace.payments.subtitle"));
      insert(_el$9, () => i18n.t("workspace.payments.table.date"));
      insert(_el$0, () => i18n.t("workspace.payments.table.paymentId"));
      insert(_el$1, () => i18n.t("workspace.payments.table.amount"));
      insert(_el$10, () => i18n.t("workspace.payments.table.receipt"));
      insert(_el$11, createComponent(For, {
        get each() {
          return payments();
        },
        children: (payment) => {
          const date = new Date(payment.timeCreated);
          const amount = payment.enrichment?.type === "subscription" && payment.enrichment.couponID ? 0 : payment.amount;
          const currency = payment.enrichment?.type === "subscription" || payment.enrichment?.type === "lite" ? payment.enrichment.currency : void 0;
          return (() => {
            var _el$12 = getNextElement(_tmpl$2$2), _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling, _el$15 = _el$14.nextSibling, _el$16 = _el$15.firstChild, [_el$17, _co$] = getNextMarker(_el$16.nextSibling), _el$18 = _el$17.nextSibling, [_el$19, _co$2] = getNextMarker(_el$18.nextSibling), _el$20 = _el$15.nextSibling;
            insert(_el$13, () => formatDateForTable(date));
            insert(_el$14, () => payment.id);
            insert(_el$15, () => money(amount, currency), _el$17, _co$);
            insert(_el$15, createComponent(Switch, {
              get children() {
                return [createComponent(Match, {
                  get when() {
                    return payment.enrichment?.type === "credit";
                  },
                  get children() {
                    return [" ", "(", memo(() => i18n.t("workspace.payments.type.credit")), ")"];
                  }
                }), createComponent(Match, {
                  get when() {
                    return payment.enrichment?.type === "subscription";
                  },
                  get children() {
                    return ["(", memo(() => i18n.t("workspace.payments.type.subscription")), ")"];
                  }
                })];
              }
            }), _el$19, _co$2);
            insert(_el$20, (() => {
              var _c$ = memo(() => !!payment.paymentID);
              return () => _c$() ? (() => {
                var _el$21 = getNextElement(_tmpl$3$2);
                _el$21.$$click = async () => {
                  const receiptUrl = await downloadReceiptAction(params.id, payment.paymentID);
                  if (receiptUrl) {
                    window.open(receiptUrl, "_blank");
                  }
                };
                insert(_el$21, () => i18n.t("workspace.payments.view"));
                runHydrationEvents();
                return _el$21;
              })() : getNextElement(_tmpl$4);
            })());
            createRenderEffect((_p$) => {
              var _v$ = formatDateUTC(date), _v$2 = !!payment.timeRefunded;
              _v$ !== _p$.e && setAttribute(_el$13, "title", _p$.e = _v$);
              _v$2 !== _p$.t && setAttribute(_el$15, "data-refunded", _p$.t = _v$2);
              return _p$;
            }, {
              e: void 0,
              t: void 0
            });
            return _el$12;
          })();
        }
      }));
      createRenderEffect(() => className(_el$, styles$2.root));
      return _el$;
    }
  });
}
delegateEvents(["click"]);
const root$2 = "_root_nkaro_1";
const styles$1 = {
  root: root$2
};
const root$1 = "_root_eepkt_1";
const waitlistStyles = {
  root: root$1
};
var _tmpl$$2 = /* @__PURE__ */ template(`<div data-slot=enroll-section><button data-slot=enroll-button data-color=primary></button><p data-slot=enroll-note>`), _tmpl$2$1 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><div data-slot=title-row><p></p><button data-color=danger></button></div></div><!$><!/>`), _tmpl$3$1 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><div data-slot=title-row><p></p><button data-color=primary></button></div></div><div data-slot=usage><div data-slot=usage-item><div data-slot=usage-header><span data-slot=usage-label></span><span data-slot=usage-value><!$><!/>%</span></div><div data-slot=progress><div data-slot=progress-bar></div></div><span data-slot=reset-time><!$><!/> <!$><!/></span></div><div data-slot=usage-item><div data-slot=usage-header><span data-slot=usage-label></span><span data-slot=usage-value><!$><!/>%</span></div><div data-slot=progress><div data-slot=progress-bar></div></div><span data-slot=reset-time><!$><!/> <!$><!/></span></div></div><form method=post data-slot=setting-row><p></p><input type=hidden name=workspaceID><input type=hidden name=useBalance><label data-slot=toggle-label><input type=checkbox><span>`);
const querySubscription_query = createServerReference("7abeebee372f304e050aaaf92be863f4a86490e382f8c79db68fd94040d691b4");
const querySubscription = query(querySubscription_query, "subscription.get");
const cancelWaitlist_action = createServerReference("6192fb812ddab90883228e6720ff395c49c278d739b7279bc65666239e70c03c");
const cancelWaitlist = action(cancelWaitlist_action, "cancelWaitlist");
const enroll_action = createServerReference("3cd2120ead8bbf53d4b15ec19098e03da96c1a91109a7d322bd8066675a01bf2");
const enroll = action(enroll_action, "enroll");
const createSessionUrl_action = createServerReference("9df05b63ab07b2f58aa1d6b8737bc39c605ba0e36f6e5787f5eca82984185272");
const createSessionUrl = action(createSessionUrl_action, "sessionUrl");
const setUseBalance_action = createServerReference("d554b8f229e4a1afe01c6135a872a6b6943b8486e4f4ac24a47fd2615ae22f64");
const setUseBalance = action(setUseBalance_action, "setUseBalance");
function BlackSection() {
  const params = useParams();
  const i18n = useI18n();
  const billing = createAsync(() => queryBillingInfo(params.id));
  const subscription = createAsync(() => querySubscription(params.id));
  const sessionAction = useAction(createSessionUrl);
  const sessionSubmission = useSubmission(createSessionUrl);
  const cancelAction = useAction(cancelWaitlist);
  const cancelSubmission = useSubmission(cancelWaitlist);
  const enrollAction = useAction(enroll);
  const enrollSubmission = useSubmission(enroll);
  const useBalanceSubmission = useSubmission(setUseBalance);
  const [store, setStore] = createStore({
    sessionRedirecting: false,
    cancelled: false,
    enrolled: false
  });
  async function onClickSession() {
    const result = await sessionAction(params.id, window.location.href);
    if (result.data) {
      setStore("sessionRedirecting", true);
      window.location.href = result.data;
    }
  }
  async function onClickCancel() {
    const result = await cancelAction(params.id);
    if (!result.error) {
      setStore("cancelled", true);
    }
  }
  async function onClickEnroll() {
    const result = await enrollAction(params.id);
    if (!result.error) {
      setStore("enrolled", true);
    }
  }
  return [createComponent(Show, {
    get when() {
      return subscription();
    },
    children: (sub) => (() => {
      var _el$10 = getNextElement(_tmpl$3$1), _el$11 = _el$10.firstChild, _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling, _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, _el$16 = _el$11.nextSibling, _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, _el$19 = _el$18.firstChild, _el$20 = _el$19.nextSibling, _el$22 = _el$20.firstChild, [_el$23, _co$2] = getNextMarker(_el$22.nextSibling);
      _el$23.nextSibling;
      var _el$24 = _el$18.nextSibling, _el$25 = _el$24.firstChild, _el$26 = _el$24.nextSibling, _el$28 = _el$26.firstChild, [_el$29, _co$3] = getNextMarker(_el$28.nextSibling), _el$27 = _el$29.nextSibling, _el$30 = _el$27.nextSibling, [_el$31, _co$4] = getNextMarker(_el$30.nextSibling), _el$32 = _el$17.nextSibling, _el$33 = _el$32.firstChild, _el$34 = _el$33.firstChild, _el$35 = _el$34.nextSibling, _el$37 = _el$35.firstChild, [_el$38, _co$5] = getNextMarker(_el$37.nextSibling);
      _el$38.nextSibling;
      var _el$39 = _el$33.nextSibling, _el$40 = _el$39.firstChild, _el$41 = _el$39.nextSibling, _el$43 = _el$41.firstChild, [_el$44, _co$6] = getNextMarker(_el$43.nextSibling), _el$42 = _el$44.nextSibling, _el$45 = _el$42.nextSibling, [_el$46, _co$7] = getNextMarker(_el$45.nextSibling), _el$47 = _el$16.nextSibling, _el$48 = _el$47.firstChild, _el$49 = _el$48.nextSibling, _el$50 = _el$49.nextSibling, _el$51 = _el$50.nextSibling, _el$52 = _el$51.firstChild;
      insert(_el$12, () => i18n.t("workspace.black.subscription.title"));
      insert(_el$14, () => i18n.t("workspace.black.subscription.message", {
        plan: sub().plan
      }));
      _el$15.$$click = onClickSession;
      insert(_el$15, (() => {
        var _c$4 = memo(() => !!(sessionSubmission.pending || store.sessionRedirecting));
        return () => _c$4() ? i18n.t("workspace.black.loading") : i18n.t("workspace.black.subscription.manage");
      })());
      insert(_el$19, () => i18n.t("workspace.black.subscription.rollingUsage"));
      insert(_el$20, () => sub().rollingUsage.usagePercent, _el$23, _co$2);
      insert(_el$26, () => i18n.t("workspace.black.subscription.resetsIn"), _el$29, _co$3);
      insert(_el$26, () => formatResetTime(sub().rollingUsage.resetInSec, i18n, blackResetTimeKeys), _el$31, _co$4);
      insert(_el$34, () => i18n.t("workspace.black.subscription.weeklyUsage"));
      insert(_el$35, () => sub().weeklyUsage.usagePercent, _el$38, _co$5);
      insert(_el$41, () => i18n.t("workspace.black.subscription.resetsIn"), _el$44, _co$6);
      insert(_el$41, () => formatResetTime(sub().weeklyUsage.resetInSec, i18n, blackResetTimeKeys), _el$46, _co$7);
      setAttribute(_el$47, "action", setUseBalance);
      insert(_el$48, () => i18n.t("workspace.black.subscription.useBalance"));
      _el$52.addEventListener("change", (e) => e.currentTarget.form?.requestSubmit());
      createRenderEffect((_p$) => {
        var _v$3 = styles$1.root, _v$4 = sessionSubmission.pending || store.sessionRedirecting, _v$5 = `${sub().rollingUsage.usagePercent}%`, _v$6 = `${sub().weeklyUsage.usagePercent}%`, _v$7 = useBalanceSubmission.pending;
        _v$3 !== _p$.e && className(_el$10, _p$.e = _v$3);
        _v$4 !== _p$.t && setProperty(_el$15, "disabled", _p$.t = _v$4);
        _v$5 !== _p$.a && setStyleProperty(_el$25, "width", _p$.a = _v$5);
        _v$6 !== _p$.o && setStyleProperty(_el$40, "width", _p$.o = _v$6);
        _v$7 !== _p$.i && setProperty(_el$52, "disabled", _p$.i = _v$7);
        return _p$;
      }, {
        e: void 0,
        t: void 0,
        a: void 0,
        o: void 0,
        i: void 0
      });
      createRenderEffect(() => setProperty(_el$49, "value", params.id));
      createRenderEffect(() => setProperty(_el$50, "value", sub().useBalance ? "false" : "true"));
      createRenderEffect(() => setProperty(_el$52, "checked", sub().useBalance));
      runHydrationEvents();
      return _el$10;
    })()
  }), createComponent(Show, {
    get when() {
      return billing()?.timeSubscriptionBooked;
    },
    get children() {
      var _el$ = getNextElement(_tmpl$2$1), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$0 = _el$2.nextSibling, [_el$1, _co$] = getNextMarker(_el$0.nextSibling);
      insert(_el$3, () => i18n.t("workspace.black.waitlist.title"));
      insert(_el$5, (() => {
        var _c$ = memo(() => !!billing()?.timeSubscriptionSelected);
        return () => _c$() ? i18n.t("workspace.black.waitlist.ready", {
          plan: billing()?.subscriptionPlan ?? ""
        }) : i18n.t("workspace.black.waitlist.joined", {
          plan: billing()?.subscriptionPlan ?? ""
        });
      })());
      _el$6.$$click = onClickCancel;
      insert(_el$6, (() => {
        var _c$2 = memo(() => !!cancelSubmission.pending);
        return () => _c$2() ? i18n.t("workspace.black.waitlist.leaving") : memo(() => !!store.cancelled)() ? i18n.t("workspace.black.waitlist.left") : i18n.t("workspace.black.waitlist.leave");
      })());
      insert(_el$, createComponent(Show, {
        get when() {
          return billing()?.timeSubscriptionSelected;
        },
        get children() {
          var _el$7 = getNextElement(_tmpl$$2), _el$8 = _el$7.firstChild, _el$9 = _el$8.nextSibling;
          _el$8.$$click = onClickEnroll;
          insert(_el$8, (() => {
            var _c$3 = memo(() => !!enrollSubmission.pending);
            return () => _c$3() ? i18n.t("workspace.black.waitlist.enrolling") : memo(() => !!store.enrolled)() ? i18n.t("workspace.black.waitlist.enrolled") : i18n.t("workspace.black.waitlist.enroll");
          })());
          insert(_el$9, () => i18n.t("workspace.black.waitlist.enrollNote"));
          createRenderEffect(() => setProperty(_el$8, "disabled", enrollSubmission.pending || store.enrolled));
          runHydrationEvents();
          return _el$7;
        }
      }), _el$1, _co$);
      createRenderEffect((_p$) => {
        var _v$ = waitlistStyles.root, _v$2 = cancelSubmission.pending || store.cancelled;
        _v$ !== _p$.e && className(_el$, _p$.e = _v$);
        _v$2 !== _p$.t && setProperty(_el$6, "disabled", _p$.t = _v$2);
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      runHydrationEvents();
      return _el$;
    }
  })];
}
delegateEvents(["click"]);
const root = "_root_1kbia_1";
const styles = {
  root
};
var _tmpl$$1 = /* @__PURE__ */ template(`<div data-slot=form-success>`), _tmpl$2 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p></p></div><div data-slot=redeem-container><form method=post data-slot=redeem-form><div data-slot=input-row><input required data-component=input name=code type=text autocomplete=off><button type=submit data-color=primary></button></div><!$><!/><!$><!/><input type=hidden name=workspaceID>`), _tmpl$3 = /* @__PURE__ */ template(`<div data-slot=form-error>`);
const redeem_action = createServerReference("c44650bb99a739c42a1802a25ccdf543b42d633c1e9f0cb92342798d41aee175");
const redeem = action(redeem_action, "billing.redeemCoupon");
function RedeemSection() {
  const params = useParams();
  const i18n = useI18n();
  const submission = useSubmission(redeem);
  return (() => {
    var _el$ = getNextElement(_tmpl$2), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$2.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$8 = _el$7.firstChild, _el$9 = _el$8.nextSibling, _el$10 = _el$7.nextSibling, [_el$11, _co$] = getNextMarker(_el$10.nextSibling), _el$12 = _el$11.nextSibling, [_el$13, _co$2] = getNextMarker(_el$12.nextSibling), _el$1 = _el$13.nextSibling;
    insert(_el$3, () => i18n.t("workspace.redeem.title"));
    insert(_el$4, () => i18n.t("workspace.redeem.subtitle"));
    setAttribute(_el$6, "action", redeem);
    insert(_el$9, (() => {
      var _c$ = memo(() => !!submission.pending);
      return () => _c$() ? i18n.t("workspace.redeem.redeeming") : i18n.t("workspace.redeem.redeem");
    })());
    insert(_el$6, createComponent(Show, {
      get when() {
        return memo(() => !!submission.result)() && submission.result.error;
      },
      children: (err) => (() => {
        var _el$14 = getNextElement(_tmpl$3);
        insert(_el$14, () => localizeError(i18n.t, err()));
        return _el$14;
      })()
    }), _el$11, _co$);
    insert(_el$6, createComponent(Show, {
      get when() {
        return memo(() => !!(submission.result && !submission.result.error))() && submission.result.data;
      },
      get children() {
        var _el$0 = getNextElement(_tmpl$$1);
        insert(_el$0, () => i18n.t("workspace.redeem.success"));
        return _el$0;
      }
    }), _el$13, _co$2);
    createRenderEffect((_p$) => {
      var _v$ = styles.root, _v$2 = i18n.t("workspace.redeem.placeholder"), _v$3 = submission.pending;
      _v$ !== _p$.e && className(_el$, _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$8, "placeholder", _p$.t = _v$2);
      _v$3 !== _p$.a && setProperty(_el$9, "disabled", _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    createRenderEffect(() => setProperty(_el$1, "value", params.id));
    return _el$;
  })();
}
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=workspace-[id]><div data-slot=sections>`);
function index() {
  const params = useParams();
  const sessionInfo = createAsync(() => querySessionInfo(params.id));
  const billingInfo = createAsync(() => queryBillingInfo(params.id));
  const isBlack = createMemo(() => billingInfo()?.subscriptionID || billingInfo()?.timeSubscriptionBooked);
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild;
    insert(_el$2, createComponent(Show, {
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
    }));
    return _el$;
  })();
}
export {
  index as default
};
