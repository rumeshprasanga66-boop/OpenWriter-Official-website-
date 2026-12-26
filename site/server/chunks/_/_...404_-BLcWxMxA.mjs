import { fq as getRequestEvent, gf as onCleanup, hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, gS as ssrAttribute, eO as createComponent, bh as Title, gU as ssrHydrationKey } from "./entry-server.mjs";
import { l as logoDark, a as logoLight } from "./logo-ornate-dark--_3MOe05.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const HttpStatusCode = (props) => {
  const event = getRequestEvent();
  event.response.status = props.code;
  event.response.statusText = props.text;
  onCleanup(() => (
    // !event.nativeEvent.handled &&
    !event.complete && (event.response.status = 200)
  ));
  return null;
};
var _tmpl$ = ["<main", ' data-page="not-found"><!--$-->', "<!--/--><!--$-->", '<!--/--><div data-component="content"><section data-component="top"><a', ' data-slot="logo-link"><img data-slot="logo light"', '><img data-slot="logo dark"', '></a><h1 data-slot="title">', '</h1></section><section data-component="actions"><div data-slot="action"><a', ">", '</a></div><div data-slot="action"><a', ">", '</a></div><div data-slot="action"><a href="https://github.com/rumeshprasanga66-boop/opencode">', '</a></div><div data-slot="action"><a', ">", "</a></div></section></div></main>"];
const id$$ = "src/routes/[...404].tsx?pick=default&pick=$css";
function NotFound() {
  const i18n = useI18n();
  const language = useLanguage();
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("notFound.title");
    }
  })), escape(createComponent(HttpStatusCode, {
    code: 404
  })), ssrAttribute("href", escape(language.route("/"), true), false), ssrAttribute("src", escape(logoLight, true), false) + ssrAttribute("alt", escape(i18n.t("notFound.logoLightAlt"), true), false), ssrAttribute("src", escape(logoDark, true), false) + ssrAttribute("alt", escape(i18n.t("notFound.logoDarkAlt"), true), false), escape(i18n.t("notFound.heading")), ssrAttribute("href", escape(language.route("/"), true), false), escape(i18n.t("notFound.home")), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("notFound.docs")), escape(i18n.t("notFound.github")), ssrAttribute("href", escape(language.route("/discord"), true), false), escape(i18n.t("notFound.discord")));
}
export {
  NotFound as default,
  id$$
};
