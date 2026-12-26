import { a7 as useLanguage, a6 as useI18n, m as createMemo, K as onMount, l as createEffect, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, n as createRenderEffect, Q as runHydrationEvents, a4 as use, a2 as template, t as delegateEvents, T as setAttribute, F as For } from "./i18n-DybgTfgx.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { g as github, c as config } from "./config-BPJui2Ai.js";
import { l as list_default } from "./index-MiITI37N.js";
import { L as LanguagePicker } from "./language-picker-gzo85X_t.js";
import { o as useNavigate } from "./query-BzeN8g1a.js";
import { c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { A } from "./components-UdgiSx56.js";
import "./U42ECMND-CpGP6a5I.js";
import "./dropdown-C7nMt3Om.js";
import "./icon-DaAPixBy.js";
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=black><!$><!/><div data-component=header-gradient></div><header data-component=header><div data-component=header-logo><svg xmlns=http://www.w3.org/2000/svg width=179 height=32 viewBox="0 0 179 32"fill=none><g transform=scale(0.7619)><rect x=6.30 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=12.90 width=10.80 height=16.20 fill=#4B4646></rect><rect x=24.30 y=7.50 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=23.70 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=34.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=29.70 y=12.90 width=10.80 height=10.80 fill=#4B4646></rect><rect x=53.10 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=63.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=18.30 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=71.10 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=12.90 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=81.90 y=18.30 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=94.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=105.30 y=23.70 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=99.90 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=128.70 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=134.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=164.70 y=12.90 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=204.30 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=18.30 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=211.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=222.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=227.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect></g></svg></div></header><main data-component=content><div data-slot=hero-black><svg width=900 height=136 viewBox="0 0 900 136"fill=none xmlns=http://www.w3.org/2000/svg><g transform="translate(71 0) scale(3.2381)"><rect x=6.30 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=0.90 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=17.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=6.30 y=12.90 width=10.80 height=16.20 fill=#4B4646></rect><rect x=24.30 y=7.50 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=40.50 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=23.70 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=24.30 y=34.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=29.70 y=12.90 width=10.80 height=10.80 fill=#4B4646></rect><rect x=53.10 y=7.50 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=63.90 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=18.30 width=16.20 height=5.40 fill=#B7B1B1></rect><rect x=47.70 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=29.10 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=53.10 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=71.10 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=7.50 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=12.90 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=12.90 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=18.30 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=81.90 y=18.30 width=10.80 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=23.70 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=71.10 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=87.30 y=29.10 width=5.40 height=5.40 fill=#B7B1B1></rect><rect x=94.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=110.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=94.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=105.30 y=23.70 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=99.90 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=128.70 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=134.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=117.90 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=146.70 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=141.30 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=164.70 y=12.90 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=170.10 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=204.30 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=18.30 width=16.20 height=5.40 fill=#F1ECEC></rect><rect x=188.10 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=29.10 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=193.50 y=12.90 width=5.40 height=5.40 fill=#4B4646></rect><rect x=211.50 y=7.50 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=222.30 y=7.50 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=12.90 width=10.80 height=5.40 fill=#F1ECEC></rect><rect x=227.70 y=12.90 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=18.30 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=23.70 width=5.40 height=5.40 fill=#F1ECEC></rect><rect x=211.50 y=29.10 width=5.40 height=5.40 fill=#F1ECEC></rect></g></svg></div><section data-slot=select-workspace><p data-slot=select-workspace-title></p><ul data-slot=workspaces tabindex=0></ul></section></main><footer data-component=footer><div data-slot=footer-content><span data-slot=anomaly>©<!$><!/> <a href=https://anoma.ly>Anomaly</a></span><a target=_blank><!$><!/> <span data-slot=github-stars>[<!$><!/>]</span></a><a></a><!$><!/><span></span><span></span></div><span data-slot=anomaly-alt>©<!$><!/> <a href=https://anoma.ly>Anomaly`), _tmpl$2 = /* @__PURE__ */ template(`<li data-slot=workspace><span data-slot=selected-icon>[*]</span><a>`);
function BlackWorkspace() {
  const navigate = useNavigate();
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
  let listRef;
  const {
    active,
    setActive,
    onKeyDown
  } = list_default({
    items: () => workspaces.map((w) => w.id),
    initialActive: workspaces[0]?.id ?? null,
    handleTab: true
  });
  onMount(() => {
    listRef?.focus();
  });
  createEffect(() => {
    const id = active();
    if (!id || !listRef) return;
    const el = listRef.querySelector(`[data-id="${id}"]`);
    el?.scrollIntoView({
      block: "nearest"
    });
  });
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$33 = _el$.firstChild, [_el$34, _co$6] = getNextMarker(_el$33.nextSibling), _el$2 = _el$34.nextSibling, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling, _el$5 = _el$4.firstChild, _el$6 = _el$5.nextSibling, _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling, _el$9 = _el$4.nextSibling, _el$0 = _el$9.firstChild, _el$1 = _el$0.firstChild, _el$10 = _el$1.firstChild, _el$12 = _el$10.nextSibling, [_el$13, _co$] = getNextMarker(_el$12.nextSibling);
    _el$13.nextSibling;
    var _el$14 = _el$1.nextSibling, _el$21 = _el$14.firstChild, [_el$22, _co$3] = getNextMarker(_el$21.nextSibling), _el$15 = _el$22.nextSibling, _el$16 = _el$15.nextSibling, _el$17 = _el$16.firstChild, _el$19 = _el$17.nextSibling, [_el$20, _co$2] = getNextMarker(_el$19.nextSibling);
    _el$20.nextSibling;
    var _el$23 = _el$14.nextSibling, _el$26 = _el$23.nextSibling, [_el$27, _co$4] = getNextMarker(_el$26.nextSibling), _el$24 = _el$27.nextSibling, _el$25 = _el$24.nextSibling, _el$28 = _el$0.nextSibling, _el$29 = _el$28.firstChild, _el$31 = _el$29.nextSibling, [_el$32, _co$5] = getNextMarker(_el$31.nextSibling);
    _el$32.nextSibling;
    insert(_el$, createComponent(Title, {
      get children() {
        return i18n.t("black.workspace.title");
      }
    }), _el$34, _co$6);
    insert(_el$7, () => i18n.t("black.workspace.selectPlan"));
    _el$8.$$keydown = (e) => {
      if (e.key === "Enter" && active()) {
        navigate(`/black/workspace/${active()}`);
      } else if (e.key === "Tab") {
        e.preventDefault();
        onKeyDown(e);
      } else {
        onKeyDown(e);
      }
    };
    var _ref$ = listRef;
    typeof _ref$ === "function" ? use(_ref$, _el$8) : listRef = _el$8;
    insert(_el$8, createComponent(For, {
      each: workspaces,
      children: (workspace) => (() => {
        var _el$35 = getNextElement(_tmpl$2), _el$36 = _el$35.firstChild, _el$37 = _el$36.nextSibling;
        _el$35.$$click = () => navigate(`/black/workspace/${workspace.id}`);
        _el$35.addEventListener("mouseenter", () => setActive(workspace.id));
        insert(_el$37, () => workspace.name);
        createRenderEffect((_p$) => {
          var _v$3 = workspace.id, _v$4 = active() === workspace.id, _v$5 = `/black/workspace/${workspace.id}`;
          _v$3 !== _p$.e && setAttribute(_el$35, "data-id", _p$.e = _v$3);
          _v$4 !== _p$.t && setAttribute(_el$35, "data-active", _p$.t = _v$4);
          _v$5 !== _p$.a && setAttribute(_el$37, "href", _p$.a = _v$5);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        runHydrationEvents();
        return _el$35;
      })()
    }));
    insert(_el$1, () => (/* @__PURE__ */ new Date()).getFullYear(), _el$13, _co$);
    insert(_el$14, () => i18n.t("nav.github"), _el$22, _co$3);
    insert(_el$16, starCount, _el$20, _co$2);
    insert(_el$23, () => i18n.t("nav.docs"));
    insert(_el$0, createComponent(LanguagePicker, {
      align: "right"
    }), _el$27, _co$4);
    insert(_el$24, createComponent(A, {
      get href() {
        return language.route("/legal/privacy-policy");
      },
      get children() {
        return i18n.t("legal.privacy");
      }
    }));
    insert(_el$25, createComponent(A, {
      get href() {
        return language.route("/legal/terms-of-service");
      },
      get children() {
        return i18n.t("legal.terms");
      }
    }));
    insert(_el$28, () => (/* @__PURE__ */ new Date()).getFullYear(), _el$32, _co$5);
    createRenderEffect((_p$) => {
      var _v$ = config.github.repoUrl, _v$2 = language.route("/docs");
      _v$ !== _p$.e && setAttribute(_el$14, "href", _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$23, "href", _p$.t = _v$2);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    runHydrationEvents();
    return _el$;
  })();
}
delegateEvents(["keydown", "click"]);
export {
  BlackWorkspace as default
};
