import { a6 as useI18n, a7 as useLanguage, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, T as setAttribute, n as createRenderEffect, a2 as template } from "./i18n-DybgTfgx.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { H as HttpStatusCode } from "./HttpStatusCode-qYNerCsA.js";
import { a as logoLight, l as logoDark } from "./logo-ornate-dark--_3MOe05.js";
var _tmpl$ = /* @__PURE__ */ template(`<main data-page=not-found><!$><!/><!$><!/><div data-component=content><section data-component=top><a data-slot=logo-link><img data-slot="logo light"><img data-slot="logo dark"></a><h1 data-slot=title></h1></section><section data-component=actions><div data-slot=action><a></a></div><div data-slot=action><a></a></div><div data-slot=action><a href=https://github.com/rumeshprasanga66-boop/opencode></a></div><div data-slot=action><a>`);
function NotFound() {
  const i18n = useI18n();
  const language = useLanguage();
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$15 = _el$.firstChild, [_el$16, _co$] = getNextMarker(_el$15.nextSibling), _el$17 = _el$16.nextSibling, [_el$18, _co$2] = getNextMarker(_el$17.nextSibling), _el$2 = _el$18.nextSibling, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$7 = _el$4.nextSibling, _el$8 = _el$3.nextSibling, _el$9 = _el$8.firstChild, _el$0 = _el$9.firstChild, _el$1 = _el$9.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$1.nextSibling, _el$12 = _el$11.firstChild, _el$13 = _el$11.nextSibling, _el$14 = _el$13.firstChild;
    insert(_el$, createComponent(Title, {
      get children() {
        return i18n.t("notFound.title");
      }
    }), _el$16, _co$);
    insert(_el$, createComponent(HttpStatusCode, {
      code: 404
    }), _el$18, _co$2);
    setAttribute(_el$5, "src", logoLight);
    setAttribute(_el$6, "src", logoDark);
    insert(_el$7, () => i18n.t("notFound.heading"));
    insert(_el$0, () => i18n.t("notFound.home"));
    insert(_el$10, () => i18n.t("notFound.docs"));
    insert(_el$12, () => i18n.t("notFound.github"));
    insert(_el$14, () => i18n.t("notFound.discord"));
    createRenderEffect((_p$) => {
      var _v$ = language.route("/"), _v$2 = i18n.t("notFound.logoLightAlt"), _v$3 = i18n.t("notFound.logoDarkAlt"), _v$4 = language.route("/"), _v$5 = language.route("/docs"), _v$6 = language.route("/discord");
      _v$ !== _p$.e && setAttribute(_el$4, "href", _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$5, "alt", _p$.t = _v$2);
      _v$3 !== _p$.a && setAttribute(_el$6, "alt", _p$.a = _v$3);
      _v$4 !== _p$.o && setAttribute(_el$0, "href", _p$.o = _v$4);
      _v$5 !== _p$.i && setAttribute(_el$10, "href", _p$.i = _v$5);
      _v$6 !== _p$.n && setAttribute(_el$14, "href", _p$.n = _v$6);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    });
    return _el$;
  })();
}
export {
  NotFound as default
};
