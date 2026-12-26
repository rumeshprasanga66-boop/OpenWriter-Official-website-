import { m as createMemo, a6 as useI18n, a7 as useLanguage, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, T as setAttribute, n as createRenderEffect, a2 as template, F as For, C as memo, q as createSignal, K as onMount, J as onCleanup, a4 as use, V as setStyleProperty, a0 as style } from "./i18n-DybgTfgx.js";
import { c as createAsync, a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { T as Title, M as Meta } from "./index-B1j_eqcs.js";
import { E as EmailSignup } from "./email-signup-DbdgqtOS.js";
import { F as Faq } from "./faq-C7-rYmZL.js";
import { L as Legal } from "./legal-DdwOx0By.js";
import { H as Header, F as Footer } from "./footer-itHpzlnY.js";
import { c as config } from "./config-BPJui2Ai.js";
import { o as IconMiniMax, z as IconZai, I as IconAlibaba, k as IconDeepSeek, n as IconMiMo } from "./icon-DaAPixBy.js";
import { L as LocaleLinks } from "./locale-links-CwHJFdEx.js";
import { q as query } from "./query-BzeN8g1a.js";
import "./action-CqPuzXS5.js";
import "./index-BAuCaf7g.js";
import "./U42ECMND-CpGP6a5I.js";
import "./language-picker-gzo85X_t.js";
import "./dropdown-C7nMt3Om.js";
import "./components-UdgiSx56.js";
import "./logo-ornate-dark--_3MOe05.js";
const goLogoLight = "data:image/svg+xml,%3csvg%20width='54'%20height='30'%20viewBox='0%200%2054%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M24%2030H0V0H24V6H6V24H18V18H12V12H24V30Z'%20fill='%23211E1E'/%3e%3cpath%20d='M12%2018H18V24H6V12H12V18Z'%20fill='%23CFCECD'/%3e%3cpath%20d='M48%2012V24H36V12H48Z'%20fill='%23CFCECD'/%3e%3cpath%20d='M54%2030H30V0H54V30ZM36%2024H48V6H36V24Z'%20fill='%23211E1E'/%3e%3c/svg%3e";
const goLogoDark = "data:image/svg+xml,%3csvg%20width='54'%20height='30'%20viewBox='0%200%2054%2030'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M24%2030H0V0H24V6H6V24H18V18H12V12H24V30Z'%20fill='%23F1ECEC'/%3e%3cpath%20d='M12%2018H18V24H6V12H12V18Z'%20fill='%234B4646'/%3e%3cpath%20d='M48%2012V24H36V12H48Z'%20fill='%234B4646'/%3e%3cpath%20d='M54%2030H30V0H54V30ZM36%2024H48V6H36V24Z'%20fill='%23F1ECEC'/%3e%3c/svg%3e";
var _tmpl$ = /* @__PURE__ */ template(`<figure data-component=limit-graph><div data-slot=plot><svg preserveAspectRatio=none role=img aria-hidden=true><g data-slot=grid></g><line x1=40 y1=18 x2=40 data-stub></line><g data-slot=bars></g></svg><div data-slot=ylabels aria-hidden=true><span data-ylabel></span></div><div data-slot=xlabels aria-hidden=true></div><div data-slot=pills aria-hidden=true></div></div><figcaption><div data-slot=caption-row><div data-slot=caption-left><div data-slot=caption-meta><span data-slot=caption-label></span><a data-slot=caption-link>`), _tmpl$2 = /* @__PURE__ */ template(`<svg><line y1=18 data-grid></svg>`, false, true, false), _tmpl$3 = /* @__PURE__ */ template(`<svg><g><rect x=40 height=8 data-bar data-kind=go></rect><!$><!/></svg>`, false, true, false), _tmpl$4 = /* @__PURE__ */ template(`<svg><rect height=8 data-bar data-kind=promo></svg>`, false, true, false), _tmpl$5 = /* @__PURE__ */ template(`<span data-xlabel>`), _tmpl$6 = /* @__PURE__ */ template(`<span data-item data-kind=go><span data-value></span><span data-name></span><!$><!/>`), _tmpl$7 = /* @__PURE__ */ template(`<span data-bonus>8x usage`), _tmpl$8 = /* @__PURE__ */ template(`<ul data-slot=faq-models>`), _tmpl$9 = /* @__PURE__ */ template(`<a>`), _tmpl$0 = /* @__PURE__ */ template(`<div data-slot=faq-model-table><table><thead><tr><th></th><th></th><th></th></tr></thead><tbody>`), _tmpl$1 = /* @__PURE__ */ template(`<div data-slot=faq-retention-notes><p><strong>Grok 4.5:</strong> <!$><!/> <a href=https://docs.x.ai/developers/faq/security#what-is-zero-data-retention-zdr></a>.</p><p><strong>GPT 5.6 Luna:</strong> <!$><!/> <a href=https://developers.openai.com/api/docs/guides/your-data#data-retention-controls-for-abuse-monitoring></a>.</p><p><strong>Muse Spark 1.2 Contributor:</strong> <!$><!/> <a href=https://dev.meta.ai/docs/pricing-rate-limits#contributor-tier></a>.</p><p><strong>DeepSeek V4 Flash:</strong> <!$><!/>`), _tmpl$10 = /* @__PURE__ */ template(`<main data-page=go><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><div data-component=container><!$><!/><div data-component=content><section data-component=hero><div data-component=desktop-app-banner><span data-slot=badge></span><div data-slot=content><span data-slot=text></span></div></div><div data-slot=hero-copy><img data-slot="zen logo light"alt><img data-slot="zen logo dark"alt><h1></h1><p></p><div data-slot=model-logos><div></div><div><svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M12.6241 11.346L20.3848 3.44816C20.5309 3.29931 20.4487 3 20.2601 3H16.0842C16.0388 3 15.9949 3.01897 15.9594 3.05541L7.59764 11.5629C7.46721 11.6944 7.27446 11.5771 7.27446 11.3666V3.25183C7.27446 3.11242 7.18515 3 7.07594 3H4.19843C4.08932 3 4 3.11242 4 3.25183V20.7482C4 20.8876 4.08932 21 4.19843 21H7.07594C7.18515 21 7.27446 20.8876 7.27446 20.7482V17.1834C7.27446 17.1073 7.30136 17.0344 7.34815 16.987L9.94075 14.3486C10.0031 14.2853 10.0895 14.2757 10.159 14.3232L17.0934 19.5573C18.2289 20.3412 19.4975 20.8226 20.786 20.9652C20.9008 20.9778 21 20.8606 21 20.7133V17.3559C21 17.2276 20.9249 17.1232 20.8243 17.1073C20.0659 16.9853 19.326 16.6845 18.6569 16.222L12.6538 11.764C12.5291 11.6785 12.5135 11.4584 12.6241 11.346Z"fill=currentColor></path></svg></div><div></div><div></div><div></div><div></div></div><a><span></span><svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M6.5 12L17 12M13 16.5L17.5 12L13 7.5"stroke=currentColor stroke-width=1.5 stroke-linecap=square></path></svg></a></div><div data-slot=pricing-copy><p></p></div></section><section data-component=comparison></section><section data-component=problem><div data-slot=section-title><h3></h3><p></p></div><p></p><ul><li><span>[*]</span> <!$><!/></li><li><span>[*]</span> <!$><!/></li><li><span>[*]</span> <!$><!/></li><li><span>[*]</span> <!$><!/></li></ul></section><section data-component=how><div data-slot=section-title><h3></h3><p></p></div><ul><li><span>[1]</span><div><strong></strong> - <!$><!/> <a></a></div></li><li><span>[2]</span><div><strong></strong> - <a></a> <!$><!/></div></li><li><span>[3]</span><div><strong></strong> - <!$><!/></div></li></ul></section><section data-component=faq><div data-slot=section-title><h3></h3></div><ul><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li></ul></section><!$><!/><!$><!/></div></div><!$><!/>`), _tmpl$11 = /* @__PURE__ */ template(`<span>`), _tmpl$12 = /* @__PURE__ */ template(`<span data-slot=cta-price><span data-slot=cta-price-old></span><span data-slot=cta-price-new>`), _tmpl$13 = /* @__PURE__ */ template(`<li>`), _tmpl$14 = /* @__PURE__ */ template(`<tr><td></td><td></td><td>`);
const checkLoggedIn_query = createServerReference("2ce91b3e3223afcebef79e386bb9ca6d735e38770a345ca9570ace4526a6ae56");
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
  let root;
  const [visible, setVisible] = createSignal(false);
  const i18n = useI18n();
  onMount(() => {
    if (typeof IntersectionObserver === "undefined") return setVisible(true);
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry?.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, {
      threshold: 0.35
    });
    observer.observe(root);
    onCleanup(() => observer.disconnect());
  });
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
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.nextSibling, _el$6 = _el$5.nextSibling, _el$7 = _el$3.nextSibling, _el$8 = _el$7.firstChild, _el$9 = _el$7.nextSibling, _el$0 = _el$9.nextSibling, _el$1 = _el$2.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$10.firstChild, _el$12 = _el$11.firstChild, _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling;
    var _ref$ = root;
    typeof _ref$ === "function" ? use(_ref$, _el$) : root = _el$;
    setAttribute(_el$3, "viewBox", `0 0 ${w} ${h}`);
    setStyleProperty(_el$3, "height", `${h}px`);
    insert(_el$4, createComponent(For, {
      each: ticks,
      children: (t) => (() => {
        var _el$15 = getNextElement(_tmpl$2);
        setAttribute(_el$15, "y2", h - bottom);
        createRenderEffect((_p$) => {
          var _v$5 = x(t), _v$6 = x(t);
          _v$5 !== _p$.e && setAttribute(_el$15, "x1", _p$.e = _v$5);
          _v$6 !== _p$.t && setAttribute(_el$15, "x2", _p$.t = _v$6);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        return _el$15;
      })()
    }));
    setAttribute(_el$5, "y2", h - bottom);
    insert(_el$6, createComponent(For, {
      each: graph,
      children: (m, i) => (() => {
        var _el$16 = getNextElement(_tmpl$3), _el$17 = _el$16.firstChild, _el$18 = _el$17.nextSibling, [_el$19, _co$] = getNextMarker(_el$18.nextSibling);
        insert(_el$16, (() => {
          var _c$ = memo(() => !!m.baseReq);
          return () => _c$() && (() => {
            var _el$20 = getNextElement(_tmpl$4);
            createRenderEffect((_p$) => {
              var _v$1 = x(ratio(m.baseReq)) + 2, _v$10 = gy(i()) - bh / 2, _v$11 = Math.max(0, x(ratio(m.req)) - x(ratio(m.baseReq)) - 2), _v$12 = m.id;
              _v$1 !== _p$.e && setAttribute(_el$20, "x", _p$.e = _v$1);
              _v$10 !== _p$.t && setAttribute(_el$20, "y", _p$.t = _v$10);
              _v$11 !== _p$.a && setAttribute(_el$20, "width", _p$.a = _v$11);
              _v$12 !== _p$.o && setAttribute(_el$20, "data-model", _p$.o = _v$12);
              return _p$;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            });
            return _el$20;
          })();
        })(), _el$19, _co$);
        createRenderEffect((_p$) => {
          var _v$7 = {
            "--d": m.d
          }, _v$8 = gy(i()) - bh / 2, _v$9 = Math.max(0, x(ratio(m.baseReq ?? m.req)) - left), _v$0 = m.id;
          _p$.e = style(_el$16, _v$7, _p$.e);
          _v$8 !== _p$.t && setAttribute(_el$17, "y", _p$.t = _v$8);
          _v$9 !== _p$.a && setAttribute(_el$17, "width", _p$.a = _v$9);
          _v$0 !== _p$.o && setAttribute(_el$17, "data-model", _p$.o = _v$0);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        });
        return _el$16;
      })()
    }));
    insert(_el$8, () => i18n.t("go.graph.go"));
    insert(_el$9, createComponent(For, {
      each: shown,
      children: (t) => (() => {
        var _el$21 = getNextElement(_tmpl$5);
        setAttribute(_el$21, "data-tick", t);
        insert(_el$21, () => i18n.t("go.graph.tick", {
          n: t
        }));
        createRenderEffect((_$p) => style(_el$21, {
          "--x": px(x(t)),
          "--y": ty
        }, _$p));
        return _el$21;
      })()
    }));
    insert(_el$0, createComponent(For, {
      each: graph,
      children: (m, i) => (() => {
        var _el$22 = getNextElement(_tmpl$6), _el$23 = _el$22.firstChild, _el$24 = _el$23.nextSibling, _el$25 = _el$24.nextSibling, [_el$26, _co$2] = getNextMarker(_el$25.nextSibling);
        insert(_el$23, () => m.req.toLocaleString());
        insert(_el$24, () => m.name);
        insert(_el$22, (() => {
          var _c$2 = memo(() => !!m.baseReq);
          return () => _c$2() && getNextElement(_tmpl$7);
        })(), _el$26, _co$2);
        createRenderEffect((_p$) => {
          var _v$13 = m.id, _v$14 = "edge" in m ? "" : void 0, _v$15 = {
            "--x": px(x(ratio(m.req))),
            "--y": py(gy(i())),
            "--d": m.d
          };
          _v$13 !== _p$.e && setAttribute(_el$22, "data-model", _p$.e = _v$13);
          _v$14 !== _p$.t && setAttribute(_el$22, "data-edge", _p$.t = _v$14);
          _p$.a = style(_el$22, _v$15, _p$.a);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        return _el$22;
      })()
    }));
    insert(_el$13, () => i18n.t("go.graph.label"));
    insert(_el$14, () => i18n.t("go.graph.usageLimits"));
    createRenderEffect((_p$) => {
      var _v$ = i18n.t("go.graph.label"), _v$2 = visible() ? "" : void 0, _v$3 = {
        "--x": lx,
        "--y": py(my)
      }, _v$4 = props.href;
      _v$ !== _p$.e && setAttribute(_el$, "aria-label", _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$, "data-visible", _p$.t = _v$2);
      _p$.a = style(_el$8, _v$3, _p$.a);
      _v$4 !== _p$.o && setAttribute(_el$14, "href", _p$.o = _v$4);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    });
    return _el$;
  })();
}
function Home() {
  const workspaceID = createAsync(() => checkLoggedIn());
  const subscribeUrl = createMemo(() => workspaceID() ? `/workspace/${workspaceID()}/go` : "/auth");
  const i18n = useI18n();
  const language = useLanguage();
  return (() => {
    var _el$28 = getNextElement(_tmpl$10), _el$167 = _el$28.firstChild, [_el$168, _co$15] = getNextMarker(_el$167.nextSibling), _el$169 = _el$168.nextSibling, [_el$170, _co$16] = getNextMarker(_el$169.nextSibling), _el$171 = _el$170.nextSibling, [_el$172, _co$17] = getNextMarker(_el$171.nextSibling), _el$173 = _el$172.nextSibling, [_el$174, _co$18] = getNextMarker(_el$173.nextSibling), _el$175 = _el$174.nextSibling, [_el$176, _co$19] = getNextMarker(_el$175.nextSibling), _el$177 = _el$176.nextSibling, [_el$178, _co$20] = getNextMarker(_el$177.nextSibling), _el$179 = _el$178.nextSibling, [_el$180, _co$21] = getNextMarker(_el$179.nextSibling), _el$181 = _el$180.nextSibling, [_el$182, _co$22] = getNextMarker(_el$181.nextSibling), _el$183 = _el$182.nextSibling, [_el$184, _co$23] = getNextMarker(_el$183.nextSibling), _el$185 = _el$184.nextSibling, [_el$186, _co$24] = getNextMarker(_el$185.nextSibling), _el$187 = _el$186.nextSibling, [_el$188, _co$25] = getNextMarker(_el$187.nextSibling), _el$189 = _el$188.nextSibling, [_el$190, _co$26] = getNextMarker(_el$189.nextSibling), _el$191 = _el$190.nextSibling, [_el$192, _co$27] = getNextMarker(_el$191.nextSibling), _el$29 = _el$192.nextSibling, _el$165 = _el$29.firstChild, [_el$166, _co$14] = getNextMarker(_el$165.nextSibling), _el$30 = _el$166.nextSibling, _el$31 = _el$30.firstChild, _el$32 = _el$31.firstChild, _el$33 = _el$32.firstChild, _el$34 = _el$33.nextSibling, _el$35 = _el$34.firstChild, _el$36 = _el$32.nextSibling, _el$37 = _el$36.firstChild, _el$38 = _el$37.nextSibling, _el$39 = _el$38.nextSibling, _el$40 = _el$39.nextSibling, _el$41 = _el$40.nextSibling, _el$42 = _el$41.firstChild, _el$43 = _el$42.nextSibling, _el$44 = _el$43.nextSibling, _el$45 = _el$44.nextSibling, _el$46 = _el$45.nextSibling, _el$47 = _el$46.nextSibling, _el$48 = _el$41.nextSibling, _el$49 = _el$48.firstChild, _el$50 = _el$36.nextSibling, _el$51 = _el$50.firstChild, _el$52 = _el$31.nextSibling, _el$53 = _el$52.nextSibling, _el$54 = _el$53.firstChild, _el$55 = _el$54.firstChild, _el$56 = _el$55.nextSibling, _el$57 = _el$54.nextSibling, _el$58 = _el$57.nextSibling, _el$59 = _el$58.firstChild, _el$60 = _el$59.firstChild, _el$61 = _el$60.nextSibling, _el$62 = _el$61.nextSibling, [_el$63, _co$3] = getNextMarker(_el$62.nextSibling), _el$64 = _el$59.nextSibling, _el$65 = _el$64.firstChild, _el$66 = _el$65.nextSibling, _el$67 = _el$66.nextSibling, [_el$68, _co$4] = getNextMarker(_el$67.nextSibling), _el$69 = _el$64.nextSibling, _el$70 = _el$69.firstChild, _el$71 = _el$70.nextSibling, _el$72 = _el$71.nextSibling, [_el$73, _co$5] = getNextMarker(_el$72.nextSibling), _el$74 = _el$69.nextSibling, _el$75 = _el$74.firstChild, _el$76 = _el$75.nextSibling, _el$77 = _el$76.nextSibling, [_el$78, _co$6] = getNextMarker(_el$77.nextSibling), _el$79 = _el$53.nextSibling, _el$80 = _el$79.firstChild, _el$81 = _el$80.firstChild, _el$82 = _el$81.nextSibling, _el$83 = _el$80.nextSibling, _el$84 = _el$83.firstChild, _el$85 = _el$84.firstChild, _el$86 = _el$85.nextSibling, _el$87 = _el$86.firstChild, _el$88 = _el$87.nextSibling, _el$91 = _el$88.nextSibling, [_el$92, _co$7] = getNextMarker(_el$91.nextSibling), _el$89 = _el$92.nextSibling, _el$90 = _el$89.nextSibling, _el$93 = _el$84.nextSibling, _el$94 = _el$93.firstChild, _el$95 = _el$94.nextSibling, _el$96 = _el$95.firstChild, _el$97 = _el$96.nextSibling, _el$99 = _el$97.nextSibling, _el$100 = _el$99.nextSibling, _el$101 = _el$100.nextSibling, [_el$102, _co$8] = getNextMarker(_el$101.nextSibling), _el$103 = _el$93.nextSibling, _el$104 = _el$103.firstChild, _el$105 = _el$104.nextSibling, _el$106 = _el$105.firstChild, _el$107 = _el$106.nextSibling, _el$108 = _el$107.nextSibling, [_el$109, _co$9] = getNextMarker(_el$108.nextSibling), _el$110 = _el$79.nextSibling, _el$111 = _el$110.firstChild, _el$112 = _el$111.firstChild, _el$113 = _el$111.nextSibling, _el$114 = _el$113.firstChild, _el$115 = _el$114.nextSibling, _el$117 = _el$115.nextSibling, _el$118 = _el$117.nextSibling, _el$119 = _el$118.nextSibling, _el$122 = _el$119.nextSibling, _el$158 = _el$122.nextSibling, _el$159 = _el$158.nextSibling, _el$160 = _el$159.nextSibling, _el$161 = _el$110.nextSibling, [_el$162, _co$12] = getNextMarker(_el$161.nextSibling), _el$163 = _el$162.nextSibling, [_el$164, _co$13] = getNextMarker(_el$163.nextSibling), _el$193 = _el$29.nextSibling, [_el$194, _co$28] = getNextMarker(_el$193.nextSibling);
    insert(_el$28, createComponent(Title, {
      get children() {
        return i18n.t("go.title");
      }
    }), _el$168, _co$15);
    insert(_el$28, createComponent(Meta, {
      name: "description",
      get content() {
        return i18n.t("go.meta.description");
      }
    }), _el$170, _co$16);
    insert(_el$28, createComponent(LocaleLinks, {
      path: "/go"
    }), _el$172, _co$17);
    insert(_el$28, createComponent(Meta, {
      property: "og:type",
      content: "website"
    }), _el$174, _co$18);
    insert(_el$28, createComponent(Meta, {
      property: "og:url",
      get content() {
        return `${config.baseUrl}${language.route("/go")}`;
      }
    }), _el$176, _co$19);
    insert(_el$28, createComponent(Meta, {
      property: "og:title",
      get content() {
        return i18n.t("go.title");
      }
    }), _el$178, _co$20);
    insert(_el$28, createComponent(Meta, {
      property: "og:description",
      get content() {
        return i18n.t("go.meta.description");
      }
    }), _el$180, _co$21);
    insert(_el$28, createComponent(Meta, {
      property: "og:image",
      content: "/social-share-black.png"
    }), _el$182, _co$22);
    insert(_el$28, createComponent(Meta, {
      name: "twitter:card",
      content: "summary_large_image"
    }), _el$184, _co$23);
    insert(_el$28, createComponent(Meta, {
      name: "twitter:title",
      get content() {
        return i18n.t("go.title");
      }
    }), _el$186, _co$24);
    insert(_el$28, createComponent(Meta, {
      name: "twitter:description",
      get content() {
        return i18n.t("go.meta.description");
      }
    }), _el$188, _co$25);
    insert(_el$28, createComponent(Meta, {
      name: "twitter:image",
      content: "/social-share-black.png"
    }), _el$190, _co$26);
    insert(_el$28, createComponent(Meta, {
      name: "opencode:auth",
      get content() {
        return workspaceID() ? "true" : "false";
      }
    }), _el$192, _co$27);
    insert(_el$29, createComponent(Header, {
      go: true,
      hideGetStarted: true
    }), _el$166, _co$14);
    insert(_el$33, () => i18n.t("home.banner.badge"));
    insert(_el$35, () => i18n.t("go.banner.text"));
    setAttribute(_el$37, "src", goLogoLight);
    setAttribute(_el$38, "src", goLogoDark);
    insert(_el$39, () => i18n.t("go.hero.title"));
    insert(_el$40, () => i18n.t("go.hero.body"));
    insert(_el$42, createComponent(IconMiniMax, {
      width: "24",
      height: "24"
    }));
    insert(_el$44, createComponent(IconZai, {
      width: "24",
      height: "24"
    }));
    insert(_el$45, createComponent(IconAlibaba, {
      width: "24",
      height: "24"
    }));
    insert(_el$46, createComponent(IconDeepSeek, {
      width: "24",
      height: "24"
    }));
    insert(_el$47, createComponent(IconMiMo, {
      width: "24",
      height: "24"
    }));
    insert(_el$49, createComponent(For, {
      get each() {
        return i18n.t("go.cta.template").split(/(\{\{text\}\}|\{\{price\}\})/g).filter(Boolean);
      },
      children: (part) => {
        if (part === "{{text}}") return (() => {
          var _el$195 = getNextElement(_tmpl$11);
          insert(_el$195, () => i18n.t("go.cta.text"));
          return _el$195;
        })();
        if (part === "{{price}}") {
          return (() => {
            var _el$196 = getNextElement(_tmpl$12), _el$197 = _el$196.firstChild, _el$198 = _el$197.nextSibling;
            insert(_el$197, () => i18n.t("go.cta.price"));
            insert(_el$198, () => i18n.t("go.cta.promo"));
            return _el$196;
          })();
        }
        return part;
      }
    }));
    insert(_el$51, () => i18n.t("go.pricing.body"));
    insert(_el$52, createComponent(LimitsGraph, {
      get href() {
        return language.route("/docs/go/#usage-limits");
      }
    }));
    insert(_el$55, () => i18n.t("go.problem.title"));
    insert(_el$56, () => i18n.t("go.problem.body"));
    insert(_el$57, () => i18n.t("go.problem.subtitle"));
    insert(_el$59, () => i18n.t("go.problem.item1"), _el$63, _co$3);
    insert(_el$64, () => i18n.t("go.problem.item2"), _el$68, _co$4);
    insert(_el$69, () => i18n.t("go.problem.item3"), _el$73, _co$5);
    insert(_el$74, () => i18n.t("go.problem.item4"), _el$78, _co$6);
    insert(_el$81, () => i18n.t("go.how.title"));
    insert(_el$82, () => i18n.t("go.how.body"));
    insert(_el$87, () => i18n.t("go.how.step1.title"));
    insert(_el$86, () => i18n.t("go.how.step1.beforeLink"), _el$92, _co$7);
    insert(_el$90, () => i18n.t("go.how.step1.link"));
    insert(_el$96, () => i18n.t("go.how.step2.title"));
    insert(_el$99, () => i18n.t("go.how.step2.link"));
    insert(_el$95, () => i18n.t("go.how.step2.afterLink"), _el$102, _co$8);
    insert(_el$106, () => i18n.t("go.how.step3.title"));
    insert(_el$105, () => i18n.t("go.how.step3.body"), _el$109, _co$9);
    insert(_el$112, () => i18n.t("common.faq"));
    insert(_el$114, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q1");
      },
      get children() {
        return i18n.t("go.faq.a1");
      }
    }));
    insert(_el$115, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q2");
      },
      get children() {
        return [memo(() => i18n.t("go.faq.a2")), (() => {
          var _el$116 = getNextElement(_tmpl$8);
          insert(_el$116, createComponent(For, {
            each: models,
            children: (model) => (() => {
              var _el$199 = getNextElement(_tmpl$13);
              insert(_el$199, () => model.name);
              return _el$199;
            })()
          }));
          return _el$116;
        })()];
      }
    }));
    insert(_el$117, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q9");
      },
      get children() {
        return i18n.t("go.faq.a9");
      }
    }));
    insert(_el$118, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q3");
      },
      get children() {
        return i18n.t("go.faq.a3");
      }
    }));
    insert(_el$119, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q4");
      },
      get children() {
        return [memo(() => i18n.t("go.faq.a4.p1.beforePricing")), " ", (() => {
          var _el$120 = getNextElement(_tmpl$9);
          insert(_el$120, () => i18n.t("go.faq.a4.p1.pricingLink"));
          createRenderEffect(() => setAttribute(_el$120, "href", language.route("/docs/go/#pricing")));
          return _el$120;
        })(), " ", memo(() => i18n.t("go.faq.a4.p1.afterPricing")), " ", memo(() => i18n.t("go.faq.a4.p2.beforeAccount")), " ", (() => {
          var _el$121 = getNextElement(_tmpl$9);
          insert(_el$121, () => i18n.t("go.faq.a4.p2.accountLink"));
          createRenderEffect(() => setAttribute(_el$121, "href", subscribeUrl()));
          return _el$121;
        })(), ". ", memo(() => i18n.t("go.faq.a4.p3"))];
      }
    }));
    insert(_el$122, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q5");
      },
      get children() {
        return [(() => {
          var _el$123 = getNextElement(_tmpl$0), _el$124 = _el$123.firstChild, _el$125 = _el$124.firstChild, _el$126 = _el$125.firstChild, _el$127 = _el$126.firstChild, _el$128 = _el$127.nextSibling, _el$129 = _el$128.nextSibling, _el$130 = _el$125.nextSibling;
          insert(_el$127, () => i18n.t("go.faq.a5.model"));
          insert(_el$128, () => i18n.t("go.faq.a5.training"));
          insert(_el$129, () => i18n.t("go.faq.a5.retention"));
          insert(_el$130, createComponent(For, {
            each: models,
            children: (model) => (() => {
              var _el$200 = getNextElement(_tmpl$14), _el$201 = _el$200.firstChild, _el$202 = _el$201.nextSibling, _el$203 = _el$202.nextSibling;
              insert(_el$201, () => model.name);
              insert(_el$202, () => i18n.t(model.training));
              insert(_el$203, () => i18n.t(model.retention));
              return _el$200;
            })()
          }));
          return _el$123;
        })(), (() => {
          var _el$131 = getNextElement(_tmpl$1), _el$132 = _el$131.firstChild, _el$133 = _el$132.firstChild, _el$134 = _el$133.nextSibling, _el$137 = _el$134.nextSibling, [_el$138, _co$0] = getNextMarker(_el$137.nextSibling), _el$135 = _el$138.nextSibling, _el$136 = _el$135.nextSibling, _el$139 = _el$132.nextSibling, _el$140 = _el$139.firstChild, _el$141 = _el$140.nextSibling, _el$144 = _el$141.nextSibling, [_el$145, _co$1] = getNextMarker(_el$144.nextSibling), _el$142 = _el$145.nextSibling, _el$143 = _el$142.nextSibling, _el$146 = _el$139.nextSibling, _el$147 = _el$146.firstChild, _el$148 = _el$147.nextSibling, _el$151 = _el$148.nextSibling, [_el$152, _co$10] = getNextMarker(_el$151.nextSibling), _el$149 = _el$152.nextSibling, _el$150 = _el$149.nextSibling, _el$153 = _el$146.nextSibling, _el$154 = _el$153.firstChild, _el$155 = _el$154.nextSibling, _el$156 = _el$155.nextSibling, [_el$157, _co$11] = getNextMarker(_el$156.nextSibling);
          insert(_el$132, () => i18n.t("go.faq.a5.grokRetention"), _el$138, _co$0);
          insert(_el$136, () => i18n.t("go.faq.a5.learnMore"));
          insert(_el$139, () => i18n.t("go.faq.a5.gptRetention"), _el$145, _co$1);
          insert(_el$143, () => i18n.t("go.faq.a5.learnMore"));
          insert(_el$146, () => i18n.t("go.faq.a5.museRetention"), _el$152, _co$10);
          insert(_el$150, () => i18n.t("go.faq.a5.learnMore"));
          insert(_el$153, () => i18n.t("go.faq.a5.deepseekRetention"), _el$157, _co$11);
          return _el$131;
        })()];
      }
    }));
    insert(_el$158, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q6");
      },
      get children() {
        return i18n.t("go.faq.a6");
      }
    }));
    insert(_el$159, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q7");
      },
      get children() {
        return i18n.t("go.faq.a7");
      }
    }));
    insert(_el$160, createComponent(Faq, {
      get question() {
        return i18n.t("go.faq.q8");
      },
      get children() {
        return i18n.t("go.faq.a8");
      }
    }));
    insert(_el$30, createComponent(EmailSignup, {}), _el$162, _co$12);
    insert(_el$30, createComponent(Footer, {}), _el$164, _co$13);
    insert(_el$28, createComponent(Legal, {}), _el$194, _co$28);
    createRenderEffect((_p$) => {
      var _v$16 = subscribeUrl(), _v$17 = language.route("/docs/go/#how-it-works"), _v$18 = i18n.t("go.how.step1.link"), _v$19 = language.route("/docs/go/#pricing");
      _v$16 !== _p$.e && setAttribute(_el$48, "href", _p$.e = _v$16);
      _v$17 !== _p$.t && setAttribute(_el$90, "href", _p$.t = _v$17);
      _v$18 !== _p$.a && setAttribute(_el$90, "title", _p$.a = _v$18);
      _v$19 !== _p$.o && setAttribute(_el$99, "href", _p$.o = _v$19);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    });
    return _el$28;
  })();
}
export {
  Home as default
};
