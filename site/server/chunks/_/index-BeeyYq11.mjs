import { eS as createMemo, hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, aX as For, gS as ssrAttribute, b6 as Meta, bh as Title, eV as createSignal, gV as ssrStyle, gW as ssrStyleProperty, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { E as EmailSignup } from "./email-signup-BtkoFGMP.mjs";
import { F as Faq } from "./faq-LjE6U_h0.mjs";
import { L as Legal } from "./legal-DpueimJr.mjs";
import { F as Footer, H as Header } from "./footer-C3bumeBd.mjs";
import { c as config } from "./config-CLn4Lrfx.mjs";
import { g as getLastSeenWorkspaceID } from "./common-Nu0zwS-I.mjs";
import { n as IconMiMo, k as IconDeepSeek, I as IconAlibaba, z as IconZai, o as IconMiniMax } from "./icon-jPXYW3P4.mjs";
import { L as LocaleLinks } from "./locale-links-CIDaVXV9.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./index-CW0XzkQI.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./language-picker-D2B92qTO.mjs";
import "./dropdown-siW1he_u.mjs";
import "./components-CZQiyGKl.mjs";
import "./logo-ornate-dark--_3MOe05.mjs";
import "./github-B48ttmlL.mjs";
import "./auth.withActor-DqiL5wyX.mjs";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const goLogoLight = "data:image/svg+xml,%3csvg%20width='54'%20height='30'%20viewBox='0%200%2054%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M24%2030H0V0H24V6H6V24H18V18H12V12H24V30Z'%20fill='%23211E1E'/%3e%3cpath%20d='M12%2018H18V24H6V12H12V18Z'%20fill='%23CFCECD'/%3e%3cpath%20d='M48%2012V24H36V12H48Z'%20fill='%23CFCECD'/%3e%3cpath%20d='M54%2030H30V0H54V30ZM36%2024H48V6H36V24Z'%20fill='%23211E1E'/%3e%3c/svg%3e";
const goLogoDark = "data:image/svg+xml,%3csvg%20width='54'%20height='30'%20viewBox='0%200%2054%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M24%2030H0V0H24V6H6V24H18V18H12V12H24V30Z'%20fill='%23F1ECEC'/%3e%3cpath%20d='M12%2018H18V24H6V12H12V18Z'%20fill='%234B4646'/%3e%3cpath%20d='M48%2012V24H36V12H48Z'%20fill='%234B4646'/%3e%3cpath%20d='M54%2030H30V0H54V30ZM36%2024H48V6H36V24Z'%20fill='%23F1ECEC'/%3e%3c/svg%3e";
var _tmpl$ = ["<figure", ' data-component="limit-graph"', '><div data-slot="plot"><svg viewBox="', '" preserveAspectRatio="none" role="img" aria-hidden="true" style="', '"><g data-slot="grid">', '</g><line x1="40" y1="18" x2="40"', ' data-stub></line><g data-slot="bars">', '</g></svg><div data-slot="ylabels" aria-hidden="true"><span data-ylabel style="', '">', '</span></div><div data-slot="xlabels" aria-hidden="true">', '</div><div data-slot="pills" aria-hidden="true">', '</div></div><figcaption><div data-slot="caption-row"><div data-slot="caption-left"><div data-slot="caption-meta"><span data-slot="caption-label">', '</span><a data-slot="caption-link"', ">", "</a></div></div></div></figcaption></figure>"], _tmpl$2 = ["<line", ' y1="18"', " data-grid></line>"], _tmpl$3 = ["<g", ' style="', '"><rect x="40"', ' height="8" data-bar data-kind="go"', "></rect><!--$-->", "<!--/--></g>"], _tmpl$4 = ["<rect", ' height="8" data-bar data-kind="promo"', "></rect>"], _tmpl$5 = ["<span", " data-xlabel", ' style="', '">', "</span>"], _tmpl$6 = ["<span", ' data-item data-kind="go"', ' style="', '"><span data-value>', "</span><span data-name>", "</span><!--$-->", "<!--/--></span>"], _tmpl$7 = ["<span", " data-bonus>8x usage</span>"], _tmpl$8 = ["<ul", ' data-slot="faq-models">', "</ul>"], _tmpl$9 = ["<a", ">", "</a>"], _tmpl$0 = ["<div", ' data-slot="faq-model-table"><table><thead><tr><th>', "</th><th>", "</th><th>", "</th></tr></thead><tbody>", "</tbody></table></div>"], _tmpl$1 = ["<div", ' data-slot="faq-retention-notes"><p><strong>Grok 4.5:</strong> <!--$-->', '<!--/--> <a href="https://docs.x.ai/developers/faq/security#what-is-zero-data-retention-zdr">', "</a>.</p><p><strong>GPT 5.6 Luna:</strong> <!--$-->", '<!--/--> <a href="https://developers.openai.com/api/docs/guides/your-data#data-retention-controls-for-abuse-monitoring">', "</a>.</p><p><strong>Muse Spark 1.2 Contributor:</strong> <!--$-->", '<!--/--> <a href="https://dev.meta.ai/docs/pricing-rate-limits#contributor-tier">', "</a>.</p><p><strong>DeepSeek V4 Flash:</strong> <!--$-->", "<!--/--></p></div>"], _tmpl$10 = ["<main", ' data-page="go"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><div data-component="container"><!--$-->', '<!--/--><div data-component="content"><section data-component="hero"><div data-component="desktop-app-banner"><span data-slot="badge">', '</span><div data-slot="content"><span data-slot="text">', '</span></div></div><div data-slot="hero-copy"><img data-slot="zen logo light"', ' alt><img data-slot="zen logo dark"', " alt><h1>", "</h1><p>", '</p><div data-slot="model-logos"><div>', '</div><div><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.6241 11.346L20.3848 3.44816C20.5309 3.29931 20.4487 3 20.2601 3H16.0842C16.0388 3 15.9949 3.01897 15.9594 3.05541L7.59764 11.5629C7.46721 11.6944 7.27446 11.5771 7.27446 11.3666V3.25183C7.27446 3.11242 7.18515 3 7.07594 3H4.19843C4.08932 3 4 3.11242 4 3.25183V20.7482C4 20.8876 4.08932 21 4.19843 21H7.07594C7.18515 21 7.27446 20.8876 7.27446 20.7482V17.1834C7.27446 17.1073 7.30136 17.0344 7.34815 16.987L9.94075 14.3486C10.0031 14.2853 10.0895 14.2757 10.159 14.3232L17.0934 19.5573C18.2289 20.3412 19.4975 20.8226 20.786 20.9652C20.9008 20.9778 21 20.8606 21 20.7133V17.3559C21 17.2276 20.9249 17.1232 20.8243 17.1073C20.0659 16.9853 19.326 16.6845 18.6569 16.222L12.6538 11.764C12.5291 11.6785 12.5135 11.4584 12.6241 11.346Z" fill="currentColor"></path></svg></div><div>', "</div><div>", "</div><div>", "</div><div>", "</div></div><a", "><span>", '</span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 12L17 12M13 16.5L17.5 12L13 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"></path></svg></a></div><div data-slot="pricing-copy"><p>', '</p></div></section><section data-component="comparison">', '</section><section data-component="problem"><div data-slot="section-title"><h3>', "</h3><p>", "</p></div><p>", "</p><ul><li><span>[*]</span> <!--$-->", "<!--/--></li><li><span>[*]</span> <!--$-->", "<!--/--></li><li><span>[*]</span> <!--$-->", "<!--/--></li><li><span>[*]</span> <!--$-->", '<!--/--></li></ul></section><section data-component="how"><div data-slot="section-title"><h3>', "</h3><p>", "</p></div><ul><li><span>[1]</span><div><strong>", "</strong> - <!--$-->", "<!--/--> <a", ">", "</a></div></li><li><span>[2]</span><div><strong>", "</strong> - <a", ">", "</a> <!--$-->", "<!--/--></div></li><li><span>[3]</span><div><strong>", "</strong> - <!--$-->", '<!--/--></div></li></ul></section><section data-component="faq"><div data-slot="section-title"><h3>', "</h3></div><ul><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li><li>", "</li></ul></section><!--$-->", "<!--/--><!--$-->", "<!--/--></div></div><!--$-->", "<!--/--></main>"], _tmpl$11 = ["<span", ">", "</span>"], _tmpl$12 = ["<span", ' data-slot="cta-price"><span data-slot="cta-price-old">', '</span><span data-slot="cta-price-new">', "</span></span>"], _tmpl$13 = ["<li", ">", "</li>"], _tmpl$14 = ["<tr", "><td>", "</td><td>", "</td><td>", "</td></tr>"];
const id$$ = "src/routes/go/index.tsx?pick=default&pick=$css";
const checkLoggedIn_query = createServerReference(async () => {
  return await getLastSeenWorkspaceID().catch(() => void 0);
}, "2ce91b3e3223afcebef79e386bb9ca6d735e38770a345ca9570ace4526a6ae56");
const checkLoggedIn = query(checkLoggedIn_query, "checkLoggedIn.get");
const models = [{
  name: "Grok 4.5",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention30"
}, {
  name: "GPT 5.6 Luna",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention30"
}, {
  name: "GLM-5.3",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "GLM-5.2",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "GLM-5.1",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Kimi K3",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Kimi K2.7 Code",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Kimi K2.6",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "MiMo-V2.5-Pro",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "MiMo-V2.5",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Qwen3.8 Max",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Qwen3.7 Max",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Qwen3.7 Plus",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Qwen3.6 Plus",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "MiniMax M3",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "MiniMax M2.7",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Muse Spark 1.2 Contributor",
  training: "go.faq.a5.used",
  retention: "go.faq.a5.notZdr"
}, {
  name: "DeepSeek V4 Pro",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "DeepSeek V4 Flash",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}, {
  name: "Hy3",
  training: "go.faq.a5.notUsed",
  retention: "go.faq.a5.retention0"
}];
function LimitsGraph(props) {
  const [visible, setVisible] = createSignal(false);
  const i18n = useI18n();
  const baseline = 100;
  const graph = [{
    id: "kimi-k3",
    name: "Kimi K3",
    req: 110,
    d: "50ms"
  }, {
    id: "grok-4.5",
    name: "Grok 4.5",
    req: 120,
    d: "75ms"
  }, {
    id: "qwen3.8-max",
    name: "Qwen3.8 Max",
    req: 160,
    d: "90ms"
  }, {
    id: "glm-5.2",
    name: "GLM-5.2",
    req: 880,
    d: "100ms"
  }, {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    req: 1050,
    d: "150ms"
  }, {
    id: "gpt-5.6-luna",
    name: "GPT 5.6 Luna",
    req: 2050,
    d: "290ms"
  }, {
    id: "minimax-m3",
    name: "MiniMax M3",
    req: 3200,
    d: "210ms"
  }, {
    id: "qwen3.7-plus",
    name: "Qwen3.7 Plus",
    req: 4300,
    d: "300ms"
  }, {
    id: "deepseek-v4-flash",
    name: "DeepSeek V4 Flash",
    req: 7600,
    d: "330ms"
  }, {
    id: "mimo-v2.5",
    name: "MiMo-V2.5",
    req: 30100,
    d: "340ms"
  }, {
    id: "hy3",
    name: "Hy3",
    req: 34400,
    baseReq: 4300,
    d: "320ms"
  }, {
    id: "muse-spark-1.2-contributor",
    name: "Muse Spark 1.2 Contributor",
    req: 45300,
    edge: true,
    d: "360ms"
  }];
  const w = 1040;
  const chartW = 720;
  const left = 40;
  const right = 60;
  const top = 18;
  const bottom = 44;
  const plot = chartW - left - right;
  const ratio = (n) => n / baseline;
  const rmax = Math.max(1, ...graph.map((m) => ratio(m.req)));
  const log = (n) => Math.log10(Math.max(n, 1));
  const base = 24;
  const p = 2.2;
  const x = (r) => left + base + Math.pow(log(r) / log(rmax), p) * (plot - base);
  const ticks = [1, 5, 10, 25, 50, 100, 250].filter((t) => t <= rmax);
  const labels = (() => {
    const set = /* @__PURE__ */ new Set();
    let last = -Infinity;
    for (const t of ticks) {
      if (t === 1) {
        set.add(t);
        last = x(t);
        continue;
      }
      const pos = x(t);
      if (pos - last < 44) continue;
      set.add(t);
      last = pos;
    }
    return set;
  })();
  const shown = ticks.filter((t) => labels.has(t));
  const bh = 8;
  const gap = 20;
  const step = bh + gap;
  const gy = (i) => top + 22 + step * i;
  const h = gy(graph.length - 1) + bottom;
  const my = graph.length < 2 ? gy(0) : (gy(0) + gy(graph.length - 1)) / 2;
  const px = (n) => `${n / w * 100}%`;
  const py = (n) => `${n / h * 100}%`;
  const lx = px(left - 16);
  const ty = py(h - 18);
  return ssr(_tmpl$, ssrHydrationKey(), ssrAttribute("aria-label", escape(i18n.t("go.graph.label"), true), false) + ssrAttribute("data-visible", visible() ? "" : escape(void 0, true), false), `0 0 ${escape(w, true)} ${escape(h, true)}`, ssrStyleProperty("height:", `${escape(h, true)}px`), escape(createComponent(For, {
    each: ticks,
    children: (t) => ssr(_tmpl$2, ssrHydrationKey() + ssrAttribute("x1", escape(x(t), true), false), ssrAttribute("x2", escape(x(t), true), false) + ssrAttribute("y2", escape(h, true) - escape(bottom, true), false))
  })), ssrAttribute("y2", escape(h, true) - escape(bottom, true), false), escape(createComponent(For, {
    each: graph,
    children: (m, i) => ssr(_tmpl$3, ssrHydrationKey(), ssrStyle({
      "--d": m.d
    }), ssrAttribute("y", escape(gy(i()), true) - escape(bh, true) / 2, false) + ssrAttribute("width", escape(Math.max(0, x(ratio(m.baseReq ?? m.req)) - left), true), false), ssrAttribute("data-model", escape(m.id, true), false), m.baseReq && ssr(_tmpl$4, ssrHydrationKey() + ssrAttribute("x", escape(x(ratio(m.baseReq)), true) + 2, false) + ssrAttribute("y", escape(gy(i()), true) - escape(bh, true) / 2, false) + ssrAttribute("width", escape(Math.max(0, x(ratio(m.req)) - x(ratio(m.baseReq)) - 2), true), false), ssrAttribute("data-model", escape(m.id, true), false)))
  })), ssrStyle({
    "--x": lx,
    "--y": py(my)
  }), escape(i18n.t("go.graph.go")), escape(createComponent(For, {
    each: shown,
    children: (t) => ssr(_tmpl$5, ssrHydrationKey(), ssrAttribute("data-tick", escape(t, true), false), ssrStyle({
      "--x": px(x(t)),
      "--y": ty
    }), escape(i18n.t("go.graph.tick", {
      n: t
    })))
  })), escape(createComponent(For, {
    each: graph,
    children: (m, i) => ssr(_tmpl$6, ssrHydrationKey(), ssrAttribute("data-model", escape(m.id, true), false) + ssrAttribute("data-edge", "edge" in m ? "" : escape(void 0, true), false), ssrStyle({
      "--x": px(x(ratio(m.req))),
      "--y": py(gy(i())),
      "--d": m.d
    }), escape(m.req.toLocaleString()), escape(m.name), m.baseReq && _tmpl$7[0] + ssrHydrationKey() + _tmpl$7[1])
  })), escape(i18n.t("go.graph.label")), ssrAttribute("href", escape(props.href, true), false), escape(i18n.t("go.graph.usageLimits")));
}
function Home() {
  const workspaceID = createAsync(() => checkLoggedIn());
  const subscribeUrl = createMemo(() => workspaceID() ? `/workspace/${workspaceID()}/go` : "/auth");
  const i18n = useI18n();
  const language = useLanguage();
  return ssr(_tmpl$10, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("go.title");
    }
  })), escape(createComponent(Meta, {
    name: "description",
    get content() {
      return i18n.t("go.meta.description");
    }
  })), escape(createComponent(LocaleLinks, {
    path: "/go"
  })), escape(createComponent(Meta, {
    property: "og:type",
    content: "website"
  })), escape(createComponent(Meta, {
    property: "og:url",
    get content() {
      return `${config.baseUrl}${language.route("/go")}`;
    }
  })), escape(createComponent(Meta, {
    property: "og:title",
    get content() {
      return i18n.t("go.title");
    }
  })), escape(createComponent(Meta, {
    property: "og:description",
    get content() {
      return i18n.t("go.meta.description");
    }
  })), escape(createComponent(Meta, {
    property: "og:image",
    content: "/social-share-black.png"
  })), escape(createComponent(Meta, {
    name: "twitter:card",
    content: "summary_large_image"
  })), escape(createComponent(Meta, {
    name: "twitter:title",
    get content() {
      return i18n.t("go.title");
    }
  })), escape(createComponent(Meta, {
    name: "twitter:description",
    get content() {
      return i18n.t("go.meta.description");
    }
  })), escape(createComponent(Meta, {
    name: "twitter:image",
    content: "/social-share-black.png"
  })), escape(createComponent(Meta, {
    name: "opencode:auth",
    get content() {
      return workspaceID() ? "true" : "false";
    }
  })), escape(createComponent(Header, {
    go: true,
    hideGetStarted: true
  })), escape(i18n.t("home.banner.badge")), escape(i18n.t("go.banner.text")), ssrAttribute("src", escape(goLogoLight, true), false), ssrAttribute("src", escape(goLogoDark, true), false), escape(i18n.t("go.hero.title")), escape(i18n.t("go.hero.body")), escape(createComponent(IconMiniMax, {
    width: "24",
    height: "24"
  })), escape(createComponent(IconZai, {
    width: "24",
    height: "24"
  })), escape(createComponent(IconAlibaba, {
    width: "24",
    height: "24"
  })), escape(createComponent(IconDeepSeek, {
    width: "24",
    height: "24"
  })), escape(createComponent(IconMiMo, {
    width: "24",
    height: "24"
  })), ssrAttribute("href", escape(subscribeUrl(), true), false), escape(createComponent(For, {
    get each() {
      return i18n.t("go.cta.template").split(/(\{\{text\}\}|\{\{price\}\})/g).filter(Boolean);
    },
    children: (part) => {
      if (part === "{{text}}") return ssr(_tmpl$11, ssrHydrationKey(), escape(i18n.t("go.cta.text")));
      if (part === "{{price}}") {
        return ssr(_tmpl$12, ssrHydrationKey(), escape(i18n.t("go.cta.price")), escape(i18n.t("go.cta.promo")));
      }
      return part;
    }
  })), escape(i18n.t("go.pricing.body")), escape(createComponent(LimitsGraph, {
    get href() {
      return language.route("/docs/go/#usage-limits");
    }
  })), escape(i18n.t("go.problem.title")), escape(i18n.t("go.problem.body")), escape(i18n.t("go.problem.subtitle")), escape(i18n.t("go.problem.item1")), escape(i18n.t("go.problem.item2")), escape(i18n.t("go.problem.item3")), escape(i18n.t("go.problem.item4")), escape(i18n.t("go.how.title")), escape(i18n.t("go.how.body")), escape(i18n.t("go.how.step1.title")), escape(i18n.t("go.how.step1.beforeLink")), ssrAttribute("href", escape(language.route("/docs/go/#how-it-works"), true), false) + ssrAttribute("title", escape(i18n.t("go.how.step1.link"), true), false), escape(i18n.t("go.how.step1.link")), escape(i18n.t("go.how.step2.title")), ssrAttribute("href", escape(language.route("/docs/go/#pricing"), true), false), escape(i18n.t("go.how.step2.link")), escape(i18n.t("go.how.step2.afterLink")), escape(i18n.t("go.how.step3.title")), escape(i18n.t("go.how.step3.body")), escape(i18n.t("common.faq")), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q1");
    },
    get children() {
      return i18n.t("go.faq.a1");
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q2");
    },
    get children() {
      return [i18n.t("go.faq.a2"), ssr(_tmpl$8, ssrHydrationKey(), escape(createComponent(For, {
        each: models,
        children: (model) => ssr(_tmpl$13, ssrHydrationKey(), escape(model.name))
      })))];
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q9");
    },
    get children() {
      return i18n.t("go.faq.a9");
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q3");
    },
    get children() {
      return i18n.t("go.faq.a3");
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q4");
    },
    get children() {
      return [i18n.t("go.faq.a4.p1.beforePricing"), " ", ssr(_tmpl$9, ssrHydrationKey() + ssrAttribute("href", escape(language.route("/docs/go/#pricing"), true), false), escape(i18n.t("go.faq.a4.p1.pricingLink"))), " ", i18n.t("go.faq.a4.p1.afterPricing"), " ", i18n.t("go.faq.a4.p2.beforeAccount"), " ", ssr(_tmpl$9, ssrHydrationKey() + ssrAttribute("href", escape(subscribeUrl(), true), false), escape(i18n.t("go.faq.a4.p2.accountLink"))), ". ", i18n.t("go.faq.a4.p3")];
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q5");
    },
    get children() {
      return [ssr(_tmpl$0, ssrHydrationKey(), escape(i18n.t("go.faq.a5.model")), escape(i18n.t("go.faq.a5.training")), escape(i18n.t("go.faq.a5.retention")), escape(createComponent(For, {
        each: models,
        children: (model) => ssr(_tmpl$14, ssrHydrationKey(), escape(model.name), escape(i18n.t(model.training)), escape(i18n.t(model.retention)))
      }))), ssr(_tmpl$1, ssrHydrationKey(), escape(i18n.t("go.faq.a5.grokRetention")), escape(i18n.t("go.faq.a5.learnMore")), escape(i18n.t("go.faq.a5.gptRetention")), escape(i18n.t("go.faq.a5.learnMore")), escape(i18n.t("go.faq.a5.museRetention")), escape(i18n.t("go.faq.a5.learnMore")), escape(i18n.t("go.faq.a5.deepseekRetention")))];
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q6");
    },
    get children() {
      return i18n.t("go.faq.a6");
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q7");
    },
    get children() {
      return i18n.t("go.faq.a7");
    }
  })), escape(createComponent(Faq, {
    get question() {
      return i18n.t("go.faq.q8");
    },
    get children() {
      return i18n.t("go.faq.a8");
    }
  })), escape(createComponent(EmailSignup, {})), escape(createComponent(Footer, {})), escape(createComponent(Legal, {})));
}
export {
  Home as default,
  id$$
};
