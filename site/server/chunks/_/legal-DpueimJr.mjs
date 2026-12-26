import { hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey } from "./entry-server.mjs";
import { L as LanguagePicker } from "./language-picker-D2B92qTO.mjs";
import { A } from "./components-CZQiyGKl.mjs";
var _tmpl$ = ["<div", ' data-component="legal"><span>©<!--$-->', '<!--/--> <a href="https://anoma.ly">Anomaly</a></span><span>', "</span><span>", "</span><span>", "</span><span>", "</span></div>"];
function Legal() {
  const i18n = useI18n();
  const language = useLanguage();
  return ssr(_tmpl$, ssrHydrationKey(), escape((/* @__PURE__ */ new Date()).getFullYear()), escape(createComponent(A, {
    get href() {
      return language.route("/brand");
    },
    get children() {
      return i18n.t("legal.brand");
    }
  })), escape(createComponent(A, {
    get href() {
      return language.route("/legal/privacy-policy");
    },
    get children() {
      return i18n.t("legal.privacy");
    }
  })), escape(createComponent(A, {
    get href() {
      return language.route("/legal/terms-of-service");
    },
    get children() {
      return i18n.t("legal.terms");
    }
  })), escape(createComponent(LanguagePicker, {
    align: "right"
  })));
}
export {
  Legal as L
};
