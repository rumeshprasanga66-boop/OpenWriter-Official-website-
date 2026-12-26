import { hn as useI18n, eO as createComponent, b5 as Match, gR as ssr, fg as escape, gU as ssrHydrationKey, bf as Switch } from "./entry-server.mjs";
var _tmpl$ = ["<svg", ' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>', '</title><rect x="0.5" y="0.5" width="23" height="23" stroke="currentColor"></rect></svg>'], _tmpl$2 = ["<svg", ' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>', '</title><rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor"></rect><rect x="0.5" y="14.5" width="9" height="9" stroke="currentColor"></rect><rect x="14.5" y="0.5" width="9" height="9" stroke="currentColor"></rect><rect x="14.5" y="14.5" width="9" height="9" stroke="currentColor"></rect></svg>'], _tmpl$3 = ["<svg", ' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>', '</title><rect x="0.5" y="0.5" width="3" height="3" stroke="currentColor"></rect><rect x="0.5" y="5.5" width="3" height="3" stroke="currentColor"></rect><rect x="0.5" y="10.5" width="3" height="3" stroke="currentColor"></rect><rect x="0.5" y="15.5" width="3" height="3" stroke="currentColor"></rect><rect x="0.5" y="20.5" width="3" height="3" stroke="currentColor"></rect><rect x="5.5" y="0.5" width="3" height="3" stroke="currentColor"></rect><rect x="5.5" y="5.5" width="3" height="3" stroke="currentColor"></rect><rect x="5.5" y="10.5" width="3" height="3" stroke="currentColor"></rect><rect x="5.5" y="15.5" width="3" height="3" stroke="currentColor"></rect><rect x="5.5" y="20.5" width="3" height="3" stroke="currentColor"></rect><rect x="10.5" y="0.5" width="3" height="3" stroke="currentColor"></rect><rect x="10.5" y="5.5" width="3" height="3" stroke="currentColor"></rect><rect x="10.5" y="10.5" width="3" height="3" stroke="currentColor"></rect><rect x="10.5" y="15.5" width="3" height="3" stroke="currentColor"></rect><rect x="10.5" y="20.5" width="3" height="3" stroke="currentColor"></rect><rect x="15.5" y="0.5" width="3" height="3" stroke="currentColor"></rect><rect x="15.5" y="5.5" width="3" height="3" stroke="currentColor"></rect><rect x="15.5" y="10.5" width="3" height="3" stroke="currentColor"></rect><rect x="15.5" y="15.5" width="3" height="3" stroke="currentColor"></rect><rect x="15.5" y="20.5" width="3" height="3" stroke="currentColor"></rect><rect x="20.5" y="0.5" width="3" height="3" stroke="currentColor"></rect><rect x="20.5" y="5.5" width="3" height="3" stroke="currentColor"></rect><rect x="20.5" y="10.5" width="3" height="3" stroke="currentColor"></rect><rect x="20.5" y="15.5" width="3" height="3" stroke="currentColor"></rect><rect x="20.5" y="20.5" width="3" height="3" stroke="currentColor"></rect></svg>'];
const plans = [{
  id: "20",
  multiplier: null
}, {
  id: "100",
  multiplier: "black.plan.multiplier100"
}, {
  id: "200",
  multiplier: "black.plan.multiplier200"
}];
function PlanIcon(props) {
  const i18n = useI18n();
  return createComponent(Switch, {
    get children() {
      return [createComponent(Match, {
        get when() {
          return props.plan === "20";
        },
        get children() {
          return ssr(_tmpl$, ssrHydrationKey(), escape(i18n.t("black.plan.icon20")));
        }
      }), createComponent(Match, {
        get when() {
          return props.plan === "100";
        },
        get children() {
          return ssr(_tmpl$2, ssrHydrationKey(), escape(i18n.t("black.plan.icon100")));
        }
      }), createComponent(Match, {
        get when() {
          return props.plan === "200";
        },
        get children() {
          return ssr(_tmpl$3, ssrHydrationKey(), escape(i18n.t("black.plan.icon200")));
        }
      })];
    }
  });
}
export {
  PlanIcon as P,
  plans as p
};
