import { a6 as useI18n, i as createComponent, M as Match, v as getNextElement, z as insert, c as Switch, a2 as template } from "./i18n-DybgTfgx.js";
var _tmpl$ = /* @__PURE__ */ template(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><title></title><rect x=0.5 y=0.5 width=23 height=23 stroke=currentColor>`), _tmpl$2 = /* @__PURE__ */ template(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><title></title><rect x=0.5 y=0.5 width=9 height=9 stroke=currentColor></rect><rect x=0.5 y=14.5 width=9 height=9 stroke=currentColor></rect><rect x=14.5 y=0.5 width=9 height=9 stroke=currentColor></rect><rect x=14.5 y=14.5 width=9 height=9 stroke=currentColor>`), _tmpl$3 = /* @__PURE__ */ template(`<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><title></title><rect x=0.5 y=0.5 width=3 height=3 stroke=currentColor></rect><rect x=0.5 y=5.5 width=3 height=3 stroke=currentColor></rect><rect x=0.5 y=10.5 width=3 height=3 stroke=currentColor></rect><rect x=0.5 y=15.5 width=3 height=3 stroke=currentColor></rect><rect x=0.5 y=20.5 width=3 height=3 stroke=currentColor></rect><rect x=5.5 y=0.5 width=3 height=3 stroke=currentColor></rect><rect x=5.5 y=5.5 width=3 height=3 stroke=currentColor></rect><rect x=5.5 y=10.5 width=3 height=3 stroke=currentColor></rect><rect x=5.5 y=15.5 width=3 height=3 stroke=currentColor></rect><rect x=5.5 y=20.5 width=3 height=3 stroke=currentColor></rect><rect x=10.5 y=0.5 width=3 height=3 stroke=currentColor></rect><rect x=10.5 y=5.5 width=3 height=3 stroke=currentColor></rect><rect x=10.5 y=10.5 width=3 height=3 stroke=currentColor></rect><rect x=10.5 y=15.5 width=3 height=3 stroke=currentColor></rect><rect x=10.5 y=20.5 width=3 height=3 stroke=currentColor></rect><rect x=15.5 y=0.5 width=3 height=3 stroke=currentColor></rect><rect x=15.5 y=5.5 width=3 height=3 stroke=currentColor></rect><rect x=15.5 y=10.5 width=3 height=3 stroke=currentColor></rect><rect x=15.5 y=15.5 width=3 height=3 stroke=currentColor></rect><rect x=15.5 y=20.5 width=3 height=3 stroke=currentColor></rect><rect x=20.5 y=0.5 width=3 height=3 stroke=currentColor></rect><rect x=20.5 y=5.5 width=3 height=3 stroke=currentColor></rect><rect x=20.5 y=10.5 width=3 height=3 stroke=currentColor></rect><rect x=20.5 y=15.5 width=3 height=3 stroke=currentColor></rect><rect x=20.5 y=20.5 width=3 height=3 stroke=currentColor>`);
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
          var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild;
          insert(_el$2, () => i18n.t("black.plan.icon20"));
          return _el$;
        }
      }), createComponent(Match, {
        get when() {
          return props.plan === "100";
        },
        get children() {
          var _el$3 = getNextElement(_tmpl$2), _el$4 = _el$3.firstChild;
          insert(_el$4, () => i18n.t("black.plan.icon100"));
          return _el$3;
        }
      }), createComponent(Match, {
        get when() {
          return props.plan === "200";
        },
        get children() {
          var _el$5 = getNextElement(_tmpl$3), _el$6 = _el$5.firstChild;
          insert(_el$6, () => i18n.t("black.plan.icon200"));
          return _el$5;
        }
      })];
    }
  });
}
export {
  PlanIcon as P,
  plans as p
};
