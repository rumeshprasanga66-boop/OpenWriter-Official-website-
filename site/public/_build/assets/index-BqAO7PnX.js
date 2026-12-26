import { a6 as useI18n, a7 as useLanguage, q as createSignal, m as createMemo, K as onMount, i as createComponent, v as getNextElement, w as getNextMarker, z as insert, a2 as template, t as delegateEvents, c as Switch, M as Match, F as For, S as Show, n as createRenderEffect, V as setStyleProperty, Q as runHydrationEvents, T as setAttribute } from "./i18n-DybgTfgx.js";
import { c as createAsync, a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { p as plans, P as PlanIcon } from "./common-B37zjhAL.js";
import { w as useSearchParams, q as query } from "./query-BzeN8g1a.js";
import { A } from "./components-UdgiSx56.js";
var _tmpl$ = /* @__PURE__ */ template(`<div data-slot=pricing>`), _tmpl$2 = /* @__PURE__ */ template(`<p data-slot=fine-print style=view-transition-name:fine-print><!$><!/> · <!$><!/>`), _tmpl$3 = /* @__PURE__ */ template(`<section data-slot=cta><!$><!/><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<p data-slot=paused>`), _tmpl$5 = /* @__PURE__ */ template(`<button type=button data-slot=pricing-card><div data-slot=icon></div><p data-slot=price><span data-slot=amount>$<!$><!/></span> <span data-slot=period></span><!$><!/>`), _tmpl$6 = /* @__PURE__ */ template(`<span data-slot=multiplier>`), _tmpl$7 = /* @__PURE__ */ template(`<div data-slot=selected-plan><div data-slot=selected-card><div data-slot=icon></div><p data-slot=price><span data-slot=amount>$<!$><!/></span> <span data-slot=period></span><!$><!/></p><ul data-slot=terms><li></li><li></li><li></li><li></li><li></li><li></li><li></li></ul><div data-slot=actions><button type=button data-slot=cancel></button><a data-slot=continue>`);
const getPaused_query = createServerReference("d921a1afe29ef0539957cd5bd776921c92f072b6f5148f1d89f948836c693aa5");
const getPaused = query(getPaused_query, "black.paused");
function Black() {
  const [params] = useSearchParams();
  const i18n = useI18n();
  const language = useLanguage();
  const paused = createAsync(() => getPaused());
  const [selected, setSelected] = createSignal(params.plan || null);
  const [mounted, setMounted] = createSignal(false);
  const selectedPlan = createMemo(() => plans.find((p) => p.id === selected()));
  onMount(() => {
    requestAnimationFrame(() => setMounted(true));
  });
  const transition = (action) => {
    if (mounted() && "startViewTransition" in document) {
      document.startViewTransition(action);
      return;
    }
    action();
  };
  const select = (planId) => {
    if (selected() === planId) {
      return;
    }
    transition(() => setSelected(planId));
  };
  const cancel = () => {
    transition(() => setSelected(null));
  };
  return [createComponent(Title, {
    get children() {
      return i18n.t("black.title");
    }
  }), (() => {
    var _el$ = getNextElement(_tmpl$3), _el$0 = _el$.firstChild, [_el$1, _co$3] = getNextMarker(_el$0.nextSibling), _el$10 = _el$1.nextSibling, [_el$11, _co$4] = getNextMarker(_el$10.nextSibling);
    insert(_el$, createComponent(Show, {
      get when() {
        return !paused();
      },
      get fallback() {
        return (() => {
          var _el$12 = getNextElement(_tmpl$4);
          insert(_el$12, () => i18n.t("black.paused"));
          return _el$12;
        })();
      },
      get children() {
        return createComponent(Switch, {
          get children() {
            return [createComponent(Match, {
              get when() {
                return !selected();
              },
              get children() {
                var _el$2 = getNextElement(_tmpl$);
                insert(_el$2, createComponent(For, {
                  each: plans,
                  children: (plan) => (() => {
                    var _el$13 = getNextElement(_tmpl$5), _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$16.firstChild, _el$18 = _el$17.nextSibling, [_el$19, _co$5] = getNextMarker(_el$18.nextSibling), _el$20 = _el$16.nextSibling, _el$21 = _el$20.nextSibling, _el$22 = _el$21.nextSibling, [_el$23, _co$6] = getNextMarker(_el$22.nextSibling);
                    _el$13.$$click = () => select(plan.id);
                    insert(_el$14, createComponent(PlanIcon, {
                      get plan() {
                        return plan.id;
                      }
                    }));
                    insert(_el$16, () => plan.id, _el$19, _co$5);
                    insert(_el$21, () => i18n.t("black.price.perMonth"));
                    insert(_el$15, createComponent(Show, {
                      get when() {
                        return plan.multiplier;
                      },
                      children: (multiplier) => (() => {
                        var _el$24 = getNextElement(_tmpl$6);
                        insert(_el$24, () => i18n.t(multiplier()));
                        return _el$24;
                      })()
                    }), _el$23, _co$6);
                    createRenderEffect((_$p) => setStyleProperty(_el$13, "view-transition-name", `card-${plan.id}`));
                    runHydrationEvents();
                    return _el$13;
                  })()
                }));
                return _el$2;
              }
            }), createComponent(Match, {
              get when() {
                return selectedPlan();
              },
              children: (plan) => (() => {
                var _el$25 = getNextElement(_tmpl$7), _el$26 = _el$25.firstChild, _el$27 = _el$26.firstChild, _el$28 = _el$27.nextSibling, _el$29 = _el$28.firstChild, _el$30 = _el$29.firstChild, _el$31 = _el$30.nextSibling, [_el$32, _co$7] = getNextMarker(_el$31.nextSibling), _el$33 = _el$29.nextSibling, _el$34 = _el$33.nextSibling, _el$35 = _el$34.nextSibling, [_el$36, _co$8] = getNextMarker(_el$35.nextSibling), _el$37 = _el$28.nextSibling, _el$38 = _el$37.firstChild, _el$39 = _el$38.nextSibling, _el$40 = _el$39.nextSibling, _el$41 = _el$40.nextSibling, _el$42 = _el$41.nextSibling, _el$43 = _el$42.nextSibling, _el$44 = _el$43.nextSibling, _el$45 = _el$37.nextSibling, _el$46 = _el$45.firstChild, _el$47 = _el$46.nextSibling;
                insert(_el$27, createComponent(PlanIcon, {
                  get plan() {
                    return plan().id;
                  }
                }));
                insert(_el$29, () => plan().id, _el$32, _co$7);
                insert(_el$34, () => i18n.t("black.price.perPersonBilledMonthly"));
                insert(_el$28, createComponent(Show, {
                  get when() {
                    return plan().multiplier;
                  },
                  children: (multiplier) => (() => {
                    var _el$48 = getNextElement(_tmpl$6);
                    insert(_el$48, () => i18n.t(multiplier()));
                    return _el$48;
                  })()
                }), _el$36, _co$8);
                insert(_el$38, () => i18n.t("black.terms.1"));
                insert(_el$39, () => i18n.t("black.terms.2"));
                insert(_el$40, () => i18n.t("black.terms.3"));
                insert(_el$41, () => i18n.t("black.terms.4"));
                insert(_el$42, () => i18n.t("black.terms.5"));
                insert(_el$43, () => i18n.t("black.terms.6"));
                insert(_el$44, () => i18n.t("black.terms.7"));
                _el$46.$$click = () => cancel();
                insert(_el$46, () => i18n.t("common.cancel"));
                insert(_el$47, () => i18n.t("black.action.continue"));
                createRenderEffect((_p$) => {
                  var _v$ = `card-${plan().id}`, _v$2 = `terms-${plan().id}`, _v$3 = `actions-${plan().id}`, _v$4 = `/black/subscribe/${plan().id}`;
                  _v$ !== _p$.e && setStyleProperty(_el$26, "view-transition-name", _p$.e = _v$);
                  _v$2 !== _p$.t && setStyleProperty(_el$37, "view-transition-name", _p$.t = _v$2);
                  _v$3 !== _p$.a && setStyleProperty(_el$45, "view-transition-name", _p$.a = _v$3);
                  _v$4 !== _p$.o && setAttribute(_el$47, "href", _p$.o = _v$4);
                  return _p$;
                }, {
                  e: void 0,
                  t: void 0,
                  a: void 0,
                  o: void 0
                });
                runHydrationEvents();
                return _el$25;
              })()
            })];
          }
        });
      }
    }), _el$1, _co$3);
    insert(_el$, createComponent(Show, {
      get when() {
        return !paused();
      },
      get children() {
        var _el$3 = getNextElement(_tmpl$2), _el$6 = _el$3.firstChild, [_el$7, _co$] = getNextMarker(_el$6.nextSibling), _el$4 = _el$7.nextSibling, _el$8 = _el$4.nextSibling, [_el$9, _co$2] = getNextMarker(_el$8.nextSibling);
        insert(_el$3, () => i18n.t("black.finePrint.beforeTerms"), _el$7, _co$);
        insert(_el$3, createComponent(A, {
          get href() {
            return language.route("/legal/terms-of-service");
          },
          get children() {
            return i18n.t("black.finePrint.terms");
          }
        }), _el$9, _co$2);
        return _el$3;
      }
    }), _el$11, _co$4);
    return _el$;
  })()];
}
delegateEvents(["click"]);
export {
  Black as default
};
