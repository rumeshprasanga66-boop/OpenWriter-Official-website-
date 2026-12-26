import { hq as useNavigate, ho as useLanguage, hn as useI18n, eS as createMemo, gR as ssr, fg as escape, eO as createComponent, gS as ssrAttribute, gU as ssrHydrationKey, aX as For, bh as Title } from "./entry-server.mjs";
import { g as github } from "./github-B48ttmlL.mjs";
import { c as config } from "./config-CLn4Lrfx.mjs";
import { l as list_default } from "./index-DXupGfxV.mjs";
import { L as LanguagePicker } from "./language-picker-D2B92qTO.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./dropdown-siW1he_u.mjs";
import "./icon-jPXYW3P4.mjs";
var _tmpl$ = ["<div", ' data-page="black"><!--$-->', '<!--/--><div data-component="header-gradient"></div><header data-component="header"><div data-component="header-logo"><svg xmlns="http://www.w3.org/2000/svg" width="179" height="32" viewBox="0 0 179 32" fill="none"><g transform="scale(0.7619)"><rect x="6.30" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20" fill="#4B4646"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80" fill="#4B4646"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect></g></svg></div></header><main data-component="content"><div data-slot="hero-black"><svg width="900" height="136" viewBox="0 0 900 136" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(71 0) scale(3.2381)"><rect x="6.30" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="0.90" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="17.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="6.30" y="12.90" width="10.80" height="16.20" fill="#4B4646"></rect><rect x="24.30" y="7.50" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="40.50" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="23.70" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="24.30" y="34.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="29.70" y="12.90" width="10.80" height="10.80" fill="#4B4646"></rect><rect x="53.10" y="7.50" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="63.90" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="18.30" width="16.20" height="5.40" fill="#B7B1B1"></rect><rect x="47.70" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="29.10" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="53.10" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="71.10" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="7.50" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="12.90" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="12.90" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="18.30" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="81.90" y="18.30" width="10.80" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="23.70" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="71.10" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="87.30" y="29.10" width="5.40" height="5.40" fill="#B7B1B1"></rect><rect x="94.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="110.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="94.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="105.30" y="23.70" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="99.90" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="128.70" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="134.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="117.90" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="146.70" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="141.30" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="164.70" y="12.90" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="170.10" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="204.30" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="18.30" width="16.20" height="5.40" fill="#F1ECEC"></rect><rect x="188.10" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="29.10" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="193.50" y="12.90" width="5.40" height="5.40" fill="#4B4646"></rect><rect x="211.50" y="7.50" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="222.30" y="7.50" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="12.90" width="10.80" height="5.40" fill="#F1ECEC"></rect><rect x="227.70" y="12.90" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="18.30" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="23.70" width="5.40" height="5.40" fill="#F1ECEC"></rect><rect x="211.50" y="29.10" width="5.40" height="5.40" fill="#F1ECEC"></rect></g></svg></div><section data-slot="select-workspace"><p data-slot="select-workspace-title">', '</p><ul data-slot="workspaces" tabindex="0">', '</ul></section></main><footer data-component="footer"><div data-slot="footer-content"><span data-slot="anomaly">©<!--$-->', '<!--/--> <a href="https://anoma.ly">Anomaly</a></span><a', ' target="_blank"><!--$-->', '<!--/--> <span data-slot="github-stars">[<!--$-->', "<!--/-->]</span></a><a", ">", "</a><!--$-->", "<!--/--><span>", "</span><span>", '</span></div><span data-slot="anomaly-alt">©<!--$-->', '<!--/--> <a href="https://anoma.ly">Anomaly</a></span></footer></div>'], _tmpl$2 = ["<li", ' data-slot="workspace"', '><span data-slot="selected-icon">[*]</span><a href="', '">', "</a></li>"];
const id$$ = "src/routes/black/workspace.tsx?pick=default&pick=$css";
function BlackWorkspace() {
  useNavigate();
  const language = useLanguage();
  const i18n = useI18n();
  const githubData = createAsync(() => github());
  const starCount = createMemo(() => githubData()?.stars ? new Intl.NumberFormat(language.tag(language.locale()), {
    notation: "compact",
    compactDisplay: "short"
  }).format(githubData().stars) : config.github.starsFormatted.compact);
  const workspaces = [{
    id: "wrk_123",
    n: 1
  }, {
    id: "wrk_456",
    n: 2
  }, {
    id: "wrk_789",
    n: 3
  }, {
    id: "wrk_111",
    n: 4
  }, {
    id: "wrk_222",
    n: 5
  }, {
    id: "wrk_333",
    n: 6
  }, {
    id: "wrk_444",
    n: 7
  }, {
    id: "wrk_555",
    n: 8
  }].map((workspace) => ({
    ...workspace,
    name: i18n.t("black.workspace.name", {
      n: workspace.n
    })
  }));
  const {
    active
  } = list_default({
    items: () => workspaces.map((w) => w.id),
    initialActive: workspaces[0]?.id ?? null,
    handleTab: true
  });
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("black.workspace.title");
    }
  })), escape(i18n.t("black.workspace.selectPlan")), escape(createComponent(For, {
    each: workspaces,
    children: (workspace) => ssr(_tmpl$2, ssrHydrationKey(), ssrAttribute("data-id", escape(workspace.id, true), false) + ssrAttribute("data-active", escape(active(), true) === escape(workspace.id, true), false), `/black/workspace/${escape(workspace.id, true)}`, escape(workspace.name))
  })), escape((/* @__PURE__ */ new Date()).getFullYear()), ssrAttribute("href", escape(config.github.repoUrl, true), false), escape(i18n.t("nav.github")), escape(starCount()), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("nav.docs")), escape(createComponent(LanguagePicker, {
    align: "right"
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
  })), escape((/* @__PURE__ */ new Date()).getFullYear()));
}
export {
  BlackWorkspace as default,
  id$$
};
