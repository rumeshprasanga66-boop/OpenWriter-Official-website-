import { a6 as useI18n, a7 as useLanguage, K as onMount, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, T as setAttribute, n as createRenderEffect, a2 as template, J as onCleanup } from "./i18n-DybgTfgx.js";
/* empty css               */
import { T as Title } from "./index-B1j_eqcs.js";
import { a as logoLight, l as logoDark } from "./logo-ornate-dark--_3MOe05.js";
import { i as IconCopy, e as IconCheck } from "./icon-DaAPixBy.js";
const IMG_SPLASH = "/_build/assets/screenshot-splash-BB-YURta.png";
var _tmpl$ = /* @__PURE__ */ template(`<div data-component=copy-status><!$><!/><!$><!/>`), _tmpl$2 = /* @__PURE__ */ template(`<main data-page=home><!$><!/><div data-component=content><section data-component=top><img data-slot="logo light"><img data-slot="logo dark"><h1 data-slot=title></h1><div data-slot=login><a href=/auth></a></div></section><section data-component=cta><div data-slot=left><a></a></div><div data-slot=center><a href=/auth></a></div><div data-slot=right><button data-copy data-slot=command><span><span>curl -fsSL </span><span data-slot=protocol>https://</span><span data-slot=highlight>openwriter.ai/install</span><span> | bash</span></span><!$><!/></button></div></section><section data-component=features><ul data-slot=list><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/> <a></a> <!$><!/> <label></label></li><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/></li><li><strong></strong> <!$><!/> <a href=https://models.dev>Models.dev</a><!$><!/></li></ul></section><section data-component=install><div data-component=method><h3 data-component=title>npm</h3><button data-copy data-slot=button><span>npm install -g <strong>opencode-ai</strong></span><!$><!/></button></div><div data-component=method><h3 data-component=title>bun</h3><button data-copy data-slot=button><span>bun install -g <strong>opencode-ai</strong></span><!$><!/></button></div><div data-component=method><h3 data-component=title>homebrew</h3><button data-copy data-slot=button><span>brew install <strong>opencode</strong></span><!$><!/></button></div><div data-component=method><h3 data-component=title>paru</h3><button data-copy data-slot=button><span>paru -S <strong>opencode-bin</strong></span><!$><!/></button></div></section><section data-component=screenshots><figure><figcaption></figcaption><a><img></a></figure></section><footer data-component=footer><div data-slot=cell><a href=https://x.com/openwriter></a></div><div data-slot=cell><a href=https://github.com/rumeshprasanga66-boop/opencode></a></div><div data-slot=cell><a href=https://openwriter.ai/discord></a></div></footer></div><div data-component=legal><span>©2025 <a href=https://anoma.ly>Anomaly`);
function CopyStatus() {
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, [_el$3, _co$] = getNextMarker(_el$2.nextSibling), _el$4 = _el$3.nextSibling, [_el$5, _co$2] = getNextMarker(_el$4.nextSibling);
    insert(_el$, createComponent(IconCopy, {
      "data-slot": "copy"
    }), _el$3, _co$);
    insert(_el$, createComponent(IconCheck, {
      "data-slot": "check"
    }), _el$5, _co$2);
    return _el$;
  })();
}
function Home() {
  const i18n = useI18n();
  const language = useLanguage();
  onMount(() => {
    const commands = document.querySelectorAll("[data-copy]");
    for (const button of commands) {
      const callback = () => {
        const text = button.textContent;
        if (text) {
          void navigator.clipboard.writeText(text);
          button.setAttribute("data-copied", "");
          setTimeout(() => {
            button.removeAttribute("data-copied");
          }, 1500);
        }
      };
      button.addEventListener("click", callback);
      onCleanup(() => {
        button.removeEventListener("click", callback);
      });
    }
  });
  return (() => {
    var _el$6 = getNextElement(_tmpl$2), _el$112 = _el$6.firstChild, [_el$113, _co$16] = getNextMarker(_el$112.nextSibling), _el$7 = _el$113.nextSibling, _el$8 = _el$7.firstChild, _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, _el$1 = _el$0.nextSibling, _el$10 = _el$1.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$8.nextSibling, _el$13 = _el$12.firstChild, _el$14 = _el$13.firstChild, _el$15 = _el$13.nextSibling, _el$16 = _el$15.firstChild, _el$17 = _el$15.nextSibling, _el$18 = _el$17.firstChild, _el$19 = _el$18.firstChild, _el$20 = _el$19.nextSibling, [_el$21, _co$3] = getNextMarker(_el$20.nextSibling), _el$22 = _el$12.nextSibling, _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$26 = _el$25.nextSibling, _el$27 = _el$26.nextSibling, [_el$28, _co$4] = getNextMarker(_el$27.nextSibling), _el$29 = _el$24.nextSibling, _el$30 = _el$29.firstChild, _el$31 = _el$30.nextSibling, _el$32 = _el$31.nextSibling, [_el$33, _co$5] = getNextMarker(_el$32.nextSibling), _el$34 = _el$29.nextSibling, _el$35 = _el$34.firstChild, _el$36 = _el$35.nextSibling, _el$42 = _el$36.nextSibling, [_el$43, _co$6] = getNextMarker(_el$42.nextSibling), _el$37 = _el$43.nextSibling, _el$38 = _el$37.nextSibling, _el$39 = _el$38.nextSibling, _el$44 = _el$39.nextSibling, [_el$45, _co$7] = getNextMarker(_el$44.nextSibling), _el$40 = _el$45.nextSibling, _el$41 = _el$40.nextSibling, _el$46 = _el$34.nextSibling, _el$47 = _el$46.firstChild, _el$48 = _el$47.nextSibling, _el$49 = _el$48.nextSibling, [_el$50, _co$8] = getNextMarker(_el$49.nextSibling), _el$51 = _el$46.nextSibling, _el$52 = _el$51.firstChild, _el$53 = _el$52.nextSibling, _el$54 = _el$53.nextSibling, [_el$55, _co$9] = getNextMarker(_el$54.nextSibling), _el$56 = _el$51.nextSibling, _el$57 = _el$56.firstChild, _el$58 = _el$57.nextSibling, _el$59 = _el$58.nextSibling, [_el$60, _co$0] = getNextMarker(_el$59.nextSibling), _el$61 = _el$56.nextSibling, _el$62 = _el$61.firstChild, _el$63 = _el$62.nextSibling, _el$64 = _el$63.nextSibling, [_el$65, _co$1] = getNextMarker(_el$64.nextSibling), _el$66 = _el$61.nextSibling, _el$67 = _el$66.firstChild, _el$68 = _el$67.nextSibling, _el$71 = _el$68.nextSibling, [_el$72, _co$10] = getNextMarker(_el$71.nextSibling), _el$69 = _el$72.nextSibling, _el$70 = _el$69.nextSibling, _el$73 = _el$70.nextSibling, [_el$74, _co$11] = getNextMarker(_el$73.nextSibling), _el$75 = _el$22.nextSibling, _el$76 = _el$75.firstChild, _el$77 = _el$76.firstChild, _el$78 = _el$77.nextSibling, _el$79 = _el$78.firstChild, _el$80 = _el$79.nextSibling, [_el$81, _co$12] = getNextMarker(_el$80.nextSibling), _el$82 = _el$76.nextSibling, _el$83 = _el$82.firstChild, _el$84 = _el$83.nextSibling, _el$85 = _el$84.firstChild, _el$86 = _el$85.nextSibling, [_el$87, _co$13] = getNextMarker(_el$86.nextSibling), _el$88 = _el$82.nextSibling, _el$89 = _el$88.firstChild, _el$90 = _el$89.nextSibling, _el$91 = _el$90.firstChild, _el$92 = _el$91.nextSibling, [_el$93, _co$14] = getNextMarker(_el$92.nextSibling), _el$94 = _el$88.nextSibling, _el$95 = _el$94.firstChild, _el$96 = _el$95.nextSibling, _el$97 = _el$96.firstChild, _el$98 = _el$97.nextSibling, [_el$99, _co$15] = getNextMarker(_el$98.nextSibling), _el$100 = _el$75.nextSibling, _el$101 = _el$100.firstChild, _el$102 = _el$101.firstChild, _el$103 = _el$102.nextSibling, _el$104 = _el$103.firstChild, _el$105 = _el$100.nextSibling, _el$106 = _el$105.firstChild, _el$107 = _el$106.firstChild, _el$108 = _el$106.nextSibling, _el$109 = _el$108.firstChild, _el$110 = _el$108.nextSibling, _el$111 = _el$110.firstChild;
    insert(_el$6, createComponent(Title, {
      get children() {
        return i18n.t("temp.title");
      }
    }), _el$113, _co$16);
    setAttribute(_el$9, "src", logoLight);
    setAttribute(_el$0, "src", logoDark);
    insert(_el$1, () => i18n.t("temp.hero.title"));
    insert(_el$11, () => i18n.t("temp.zen"));
    insert(_el$14, () => i18n.t("temp.getStarted"));
    insert(_el$16, () => i18n.t("temp.zen"));
    insert(_el$18, createComponent(CopyStatus, {}), _el$21, _co$3);
    insert(_el$25, () => i18n.t("temp.feature.native.title"));
    insert(_el$24, () => i18n.t("temp.feature.native.body"), _el$28, _co$4);
    insert(_el$30, () => i18n.t("home.what.lsp.title"));
    insert(_el$29, () => i18n.t("home.what.lsp.body"), _el$33, _co$5);
    insert(_el$35, () => i18n.t("temp.zen"));
    insert(_el$34, () => i18n.t("temp.feature.zen.beforeLink"), _el$43, _co$6);
    insert(_el$38, () => i18n.t("temp.feature.zen.link"));
    insert(_el$34, () => i18n.t("temp.feature.zen.afterLink"), _el$45, _co$7);
    insert(_el$41, () => i18n.t("home.banner.badge"));
    insert(_el$47, () => i18n.t("home.what.multiSession.title"));
    insert(_el$46, () => i18n.t("home.what.multiSession.body"), _el$50, _co$8);
    insert(_el$52, () => i18n.t("home.what.shareLinks.title"));
    insert(_el$51, () => i18n.t("home.what.shareLinks.body"), _el$55, _co$9);
    insert(_el$57, () => i18n.t("home.what.copilot.title"));
    insert(_el$56, () => i18n.t("home.what.copilot.body"), _el$60, _co$0);
    insert(_el$62, () => i18n.t("home.what.chatgptPlus.title"));
    insert(_el$61, () => i18n.t("home.what.chatgptPlus.body"), _el$65, _co$1);
    insert(_el$67, () => i18n.t("home.what.anyModel.title"));
    insert(_el$66, () => i18n.t("temp.feature.models.beforeLink"), _el$72, _co$10);
    insert(_el$66, () => i18n.t("temp.feature.models.afterLink"), _el$74, _co$11);
    insert(_el$78, createComponent(CopyStatus, {}), _el$81, _co$12);
    insert(_el$84, createComponent(CopyStatus, {}), _el$87, _co$13);
    insert(_el$90, createComponent(CopyStatus, {}), _el$93, _co$14);
    insert(_el$96, createComponent(CopyStatus, {}), _el$99, _co$15);
    insert(_el$102, () => i18n.t("temp.screenshot.caption"));
    setAttribute(_el$104, "src", IMG_SPLASH);
    insert(_el$107, () => i18n.t("footer.x"));
    insert(_el$109, () => i18n.t("footer.github"));
    insert(_el$111, () => i18n.t("footer.discord"));
    createRenderEffect((_p$) => {
      var _v$ = i18n.t("temp.logoLightAlt"), _v$2 = i18n.t("temp.logoDarkAlt"), _v$3 = language.route("/docs"), _v$4 = language.route("/docs/zen"), _v$5 = language.route("/docs/cli"), _v$6 = i18n.t("temp.screenshot.alt");
      _v$ !== _p$.e && setAttribute(_el$9, "alt", _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$0, "alt", _p$.t = _v$2);
      _v$3 !== _p$.a && setAttribute(_el$14, "href", _p$.a = _v$3);
      _v$4 !== _p$.o && setAttribute(_el$38, "href", _p$.o = _v$4);
      _v$5 !== _p$.i && setAttribute(_el$103, "href", _p$.i = _v$5);
      _v$6 !== _p$.n && setAttribute(_el$104, "alt", _p$.n = _v$6);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    });
    return _el$6;
  })();
}
export {
  Home as default
};
