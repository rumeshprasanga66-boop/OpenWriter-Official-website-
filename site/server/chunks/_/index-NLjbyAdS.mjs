import { ht as useSearchParams, hn as useI18n, ho as useLanguage, eV as createSignal, eS as createMemo, eO as createComponent, bh as Title, gR as ssr, fg as escape, gU as ssrHydrationKey, gW as ssrStyleProperty, bc as Show, bf as Switch, b5 as Match, aX as For, bb as Resource, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { p as plans, P as PlanIcon } from "./common-Djf8QbCu.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
var _tmpl$ = ["<div", ' data-slot="pricing">', "</div>"], _tmpl$2 = ["<p", ' data-slot="fine-print" style="', '"><!--$-->', "<!--/--> · <!--$-->", "<!--/--></p>"], _tmpl$3 = ["<section", ' data-slot="cta"><!--$-->', "<!--/--><!--$-->", "<!--/--></section>"], _tmpl$4 = ["<p", ' data-slot="paused">', "</p>"], _tmpl$5 = ["<button", ' type="button" data-slot="pricing-card" style="', '"><div data-slot="icon">', '</div><p data-slot="price"><span data-slot="amount">$<!--$-->', '<!--/--></span> <span data-slot="period">', "</span><!--$-->", "<!--/--></p></button>"], _tmpl$6 = ["<span", ' data-slot="multiplier">', "</span>"], _tmpl$7 = ["<div", ' data-slot="selected-plan"><div data-slot="selected-card" style="', '"><div data-slot="icon">', '</div><p data-slot="price"><span data-slot="amount">$<!--$-->', '<!--/--></span> <span data-slot="period">', "</span><!--$-->", '<!--/--></p><ul data-slot="terms" style="', '"><li>', "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", '</li></ul><div data-slot="actions" style="', '"><button type="button" data-slot="cancel">', '</button><a href="', '" data-slot="continue">', "</a></div></div></div>"];
const id$$ = "src/routes/black/index.tsx?pick=default&pick=$css";
const getPaused_query = createServerReference(async () => {
  return Resource.App.stage === "production";
}, "d921a1afe29ef0539957cd5bd776921c92f072b6f5148f1d89f948836c693aa5");
const getPaused = query(getPaused_query, "black.paused");
function Black() {
  const [params] = useSearchParams();
  const i18n = useI18n();
  const language = useLanguage();
  const paused = createAsync(() => getPaused());
  const [selected, setSelected] = createSignal(params.plan || null);
  const [mounted, setMounted] = createSignal(false);
  const selectedPlan = createMemo(() => plans.find((p) => p.id === selected()));
  return [createComponent(Title, {
    get children() {
      return i18n.t("black.title");
    }
  }), ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(Show, {
    get when() {
      return !paused();
    },
    get fallback() {
      return ssr(_tmpl$4, ssrHydrationKey(), escape(i18n.t("black.paused")));
    },
    get children() {
      return createComponent(Switch, {
        get children() {
          return [createComponent(Match, {
            get when() {
              return !selected();
            },
            get children() {
              return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(For, {
                each: plans,
                children: (plan) => ssr(_tmpl$5, ssrHydrationKey(), ssrStyleProperty("view-transition-name:", `card-${escape(plan.id, true)}`), escape(createComponent(PlanIcon, {
                  get plan() {
                    return plan.id;
                  }
                })), escape(plan.id), escape(i18n.t("black.price.perMonth")), escape(createComponent(Show, {
                  get when() {
                    return plan.multiplier;
                  },
                  children: (multiplier) => ssr(_tmpl$6, ssrHydrationKey(), escape(i18n.t(multiplier())))
                })))
              })));
            }
          }), createComponent(Match, {
            get when() {
              return selectedPlan();
            },
            children: (plan) => ssr(_tmpl$7, ssrHydrationKey(), ssrStyleProperty("view-transition-name:", `card-${escape(plan().id, true)}`), escape(createComponent(PlanIcon, {
              get plan() {
                return plan().id;
              }
            })), escape(plan().id), escape(i18n.t("black.price.perPersonBilledMonthly")), escape(createComponent(Show, {
              get when() {
                return plan().multiplier;
              },
              children: (multiplier) => ssr(_tmpl$6, ssrHydrationKey(), escape(i18n.t(multiplier())))
            })), ssrStyleProperty("view-transition-name:", `terms-${escape(plan().id, true)}`), escape(i18n.t("black.terms.1")), escape(i18n.t("black.terms.2")), escape(i18n.t("black.terms.3")), escape(i18n.t("black.terms.4")), escape(i18n.t("black.terms.5")), escape(i18n.t("black.terms.6")), escape(i18n.t("black.terms.7")), ssrStyleProperty("view-transition-name:", `actions-${escape(plan().id, true)}`), escape(i18n.t("common.cancel")), `/black/subscribe/${escape(plan().id, true)}`, escape(i18n.t("black.action.continue")))
          })];
        }
      });
    }
  })), escape(createComponent(Show, {
    get when() {
      return !paused();
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey(), ssrStyleProperty("view-transition-name:", "fine-print"), escape(i18n.t("black.finePrint.beforeTerms")), escape(createComponent(A, {
        get href() {
          return language.route("/legal/terms-of-service");
        },
        get children() {
          return i18n.t("black.finePrint.terms");
        }
      })));
    }
  })))];
}
export {
  Black as default,
  id$$
};
