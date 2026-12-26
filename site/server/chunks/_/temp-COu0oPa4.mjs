import { hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, gS as ssrAttribute, eO as createComponent, bh as Title, gU as ssrHydrationKey } from "./entry-server.mjs";
import { l as logoDark, a as logoLight } from "./logo-ornate-dark--_3MOe05.mjs";
import { e as IconCheck, i as IconCopy } from "./icon-jPXYW3P4.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const IMG_SPLASH = "/_build/assets/screenshot-splash-BB-YURta.png";
var _tmpl$ = ["<div", ' data-component="copy-status"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"], _tmpl$2 = ["<main", ' data-page="home"><!--$-->', '<!--/--><div data-component="content"><section data-component="top"><img data-slot="logo light"', '><img data-slot="logo dark"', '><h1 data-slot="title">', '</h1><div data-slot="login"><a href="/auth">', '</a></div></section><section data-component="cta"><div data-slot="left"><a', ">", '</a></div><div data-slot="center"><a href="/auth">', '</a></div><div data-slot="right"><button data-copy data-slot="command"><span><span>curl -fsSL </span><span data-slot="protocol">https://</span><span data-slot="highlight">openwriter.ai/install</span><span> | bash</span></span><!--$-->', '<!--/--></button></div></section><section data-component="features"><ul data-slot="list"><li><strong>', "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", "<!--/--> <a", ">", "</a> <!--$-->", "<!--/--> <label>", "</label></li><li><strong>", "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", "<!--/--></li><li><strong>", "</strong> <!--$-->", '<!--/--> <a href="https://models.dev">Models.dev</a><!--$-->', '<!--/--></li></ul></section><section data-component="install"><div data-component="method"><h3 data-component="title">npm</h3><button data-copy data-slot="button"><span>npm install -g <strong>opencode-ai</strong></span><!--$-->', '<!--/--></button></div><div data-component="method"><h3 data-component="title">bun</h3><button data-copy data-slot="button"><span>bun install -g <strong>opencode-ai</strong></span><!--$-->', '<!--/--></button></div><div data-component="method"><h3 data-component="title">homebrew</h3><button data-copy data-slot="button"><span>brew install <strong>opencode</strong></span><!--$-->', '<!--/--></button></div><div data-component="method"><h3 data-component="title">paru</h3><button data-copy data-slot="button"><span>paru -S <strong>opencode-bin</strong></span><!--$-->', '<!--/--></button></div></section><section data-component="screenshots"><figure><figcaption>', "</figcaption><a", "><img", '></a></figure></section><footer data-component="footer"><div data-slot="cell"><a href="https://x.com/openwriter">', '</a></div><div data-slot="cell"><a href="https://github.com/rumeshprasanga66-boop/opencode">', '</a></div><div data-slot="cell"><a href="https://openwriter.ai/discord">', '</a></div></footer></div><div data-component="legal"><span>©2025 <a href="https://anoma.ly">Anomaly</a></span></div></main>'];
const id$$ = "src/routes/temp.tsx?pick=default&pick=$css";
function CopyStatus() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(IconCopy, {
    "data-slot": "copy"
  })), escape(createComponent(IconCheck, {
    "data-slot": "check"
  })));
}
function Home() {
  const i18n = useI18n();
  const language = useLanguage();
  return ssr(_tmpl$2, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("temp.title");
    }
  })), ssrAttribute("src", escape(logoLight, true), false) + ssrAttribute("alt", escape(i18n.t("temp.logoLightAlt"), true), false), ssrAttribute("src", escape(logoDark, true), false) + ssrAttribute("alt", escape(i18n.t("temp.logoDarkAlt"), true), false), escape(i18n.t("temp.hero.title")), escape(i18n.t("temp.zen")), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("temp.getStarted")), escape(i18n.t("temp.zen")), escape(createComponent(CopyStatus, {})), escape(i18n.t("temp.feature.native.title")), escape(i18n.t("temp.feature.native.body")), escape(i18n.t("home.what.lsp.title")), escape(i18n.t("home.what.lsp.body")), escape(i18n.t("temp.zen")), escape(i18n.t("temp.feature.zen.beforeLink")), ssrAttribute("href", escape(language.route("/docs/zen"), true), false), escape(i18n.t("temp.feature.zen.link")), escape(i18n.t("temp.feature.zen.afterLink")), escape(i18n.t("home.banner.badge")), escape(i18n.t("home.what.multiSession.title")), escape(i18n.t("home.what.multiSession.body")), escape(i18n.t("home.what.shareLinks.title")), escape(i18n.t("home.what.shareLinks.body")), escape(i18n.t("home.what.copilot.title")), escape(i18n.t("home.what.copilot.body")), escape(i18n.t("home.what.chatgptPlus.title")), escape(i18n.t("home.what.chatgptPlus.body")), escape(i18n.t("home.what.anyModel.title")), escape(i18n.t("temp.feature.models.beforeLink")), escape(i18n.t("temp.feature.models.afterLink")), escape(createComponent(CopyStatus, {})), escape(createComponent(CopyStatus, {})), escape(createComponent(CopyStatus, {})), escape(createComponent(CopyStatus, {})), escape(i18n.t("temp.screenshot.caption")), ssrAttribute("href", escape(language.route("/docs/cli"), true), false), ssrAttribute("src", escape(IMG_SPLASH, true), false) + ssrAttribute("alt", escape(i18n.t("temp.screenshot.alt"), true), false), escape(i18n.t("footer.x")), escape(i18n.t("footer.github")), escape(i18n.t("footer.discord")));
}
export {
  Home as default,
  id$$
};
