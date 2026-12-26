import { t as delegateEvents, a6 as useI18n, a7 as useLanguage, r as createStore, l as createEffect, J as onCleanup, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, T as setAttribute, n as createRenderEffect, a0 as style, Q as runHydrationEvents, S as Show, C as memo, M as Match, c as Switch, a2 as template, m as createMemo } from "./i18n-DybgTfgx.js";
import { a as logoLight, l as logoDark } from "./logo-ornate-dark--_3MOe05.js";
import { c as config, g as github } from "./config-BPJui2Ai.js";
import { o as useNavigate } from "./query-BzeN8g1a.js";
import { A } from "./components-UdgiSx56.js";
import { c as createAsync } from "./server-runtime-Mfs0mq9h.js";
const copyLogoLight = "data:image/svg+xml,%3csvg%20width='32'%20height='40'%20viewBox='0%200%2032%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M32%2040H0V0H32V40ZM24%2032H8V8H24V32Z'%20fill='%23211E1E'/%3e%3cpath%20d='M10%2012L13.2%2028L16%2019L18.8%2028L22%2012'%20stroke='%23211E1E'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3cpath%20d='M10%2012L13.2%2028'%20stroke='%23CFCECD'%20stroke-width='1.1'%20stroke-linecap='square'%20fill='none'%20opacity='0.55'/%3e%3c/svg%3e";
const copyLogoDark = "data:image/svg+xml,%3csvg%20width='32'%20height='40'%20viewBox='0%200%2032%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M32%2040H0V0H32V40ZM24%2032H8V8H24V32Z'%20fill='%23F1ECEC'/%3e%3cpath%20d='M10%2012L13.2%2028L16%2019L18.8%2028L22%2012'%20stroke='%23F1ECEC'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3cpath%20d='M10%2012L13.2%2028'%20stroke='%234B4646'%20stroke-width='1.1'%20stroke-linecap='square'%20fill='none'%20opacity='0.55'/%3e%3c/svg%3e";
const copyWordmarkLight = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%206L7.2%2022L11%2013L14.8%2022L18%206'%20stroke='%23211E1E'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3c/svg%3e";
const copyWordmarkDark = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%206L7.2%2022L11%2013L14.8%2022L18%206'%20stroke='%23F1ECEC'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3c/svg%3e";
const copyBrandAssetsLight = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='3'%20y='3'%20width='16'%20height='20'%20stroke='%23211E1E'%20stroke-width='2'%20fill='none'/%3e%3cline%20x1='3'%20y1='7'%20x2='19'%20y2='7'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='13'%20x2='19'%20y2='13'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='19'%20x2='19'%20y2='19'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='8'%20y1='3'%20x2='8'%20y2='23'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='14'%20y1='3'%20x2='14'%20y2='23'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3crect%20x='8'%20y='7'%20width='6'%20height='6'%20fill='%23211E1E'%20opacity='0.35'/%3e%3c/svg%3e";
const copyBrandAssetsDark = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='3'%20y='3'%20width='16'%20height='20'%20stroke='%23F1ECEC'%20stroke-width='2'%20fill='none'/%3e%3cline%20x1='3'%20y1='7'%20x2='19'%20y2='7'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='13'%20x2='19'%20y2='13'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='19'%20x2='19'%20y2='19'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='8'%20y1='3'%20x2='8'%20y2='23'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='14'%20y1='3'%20x2='14'%20y2='23'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3crect%20x='8'%20y='7'%20width='6'%20height='6'%20fill='%23F1ECEC'%20opacity='0.35'/%3e%3c/svg%3e";
const copyLogoSvgLight = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSIjMjExRTFFIi8+Cjx0ZXh0IHg9IjI1NiIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0idWktbW9ub3NwYWNlLCBTRk1vbm8tUmVndWxhciwgTWVubG8sIG1vbm9zcGFjZSIgZm9udC13ZWlnaHQ9IjcwMCIgZm9udC1zaXplPSIzMDAiIGZpbGw9IiNGMUVDRUMiPlc8L3RleHQ+CjxyZWN0IHg9IjE0NiIgeT0iMzkyIiB3aWR0aD0iMjIwIiBoZWlnaHQ9IjE2IiBmaWxsPSIjQ0ZDRUNEIi8+Cjwvc3ZnPgo=";
const copyLogoSvgDark = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgdmlld0JveD0iMCAwIDUxMiA1MTIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiBmaWxsPSIjRjFFQ0VDIi8+Cjx0ZXh0IHg9IjI1NiIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0idWktbW9ub3NwYWNlLCBTRk1vbm8tUmVndWxhciwgTWVubG8sIG1vbm9zcGFjZSIgZm9udC13ZWlnaHQ9IjcwMCIgZm9udC1zaXplPSIzMDAiIGZpbGw9IiMyMTFFMUUiPlc8L3RleHQ+CjxyZWN0IHg9IjE0NiIgeT0iMzkyIiB3aWR0aD0iMjIwIiBoZWlnaHQ9IjE2IiBmaWxsPSIjQ0ZDRUNEIi8+Cjwvc3ZnPgo=";
const copyWordmarkSvgLight = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQwIiBoZWlnaHQ9IjExNSIgdmlld0JveD0iMCAwIDY0MCAxMTUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+Cjx0ZXh0IHg9IjEyIiB5PSI4NCIgZm9udC1mYW1pbHk9InVpLW1vbm9zcGFjZSwgU0ZNb25vLVJlZ3VsYXIsIE1lbmxvLCBtb25vc3BhY2UiIGZvbnQtd2VpZ2h0PSI3MDAiIGZvbnQtc2l6ZT0iODYiIGxldHRlci1zcGFjaW5nPSI0IiBmaWxsPSIjMjExRTFFIj5vcGVud3JpdGVyPC90ZXh0Pgo8L3N2Zz4K";
const copyWordmarkSvgDark = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQwIiBoZWlnaHQ9IjExNSIgdmlld0JveD0iMCAwIDY0MCAxMTUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+Cjx0ZXh0IHg9IjEyIiB5PSI4NCIgZm9udC1mYW1pbHk9InVpLW1vbm9zcGFjZSwgU0ZNb25vLVJlZ3VsYXIsIE1lbmxvLCBtb25vc3BhY2UiIGZvbnQtd2VpZ2h0PSI3MDAiIGZvbnQtc2l6ZT0iODYiIGxldHRlci1zcGFjaW5nPSI0IiBmaWxsPSIjRjFFQ0VDIj5vcGVud3JpdGVyPC90ZXh0Pgo8L3N2Zz4K";
var _tmpl$$1 = /* @__PURE__ */ template(`<img data-slot="logo light"width=189 height=34>`), _tmpl$2 = /* @__PURE__ */ template(`<img data-slot="logo dark"width=189 height=34>`), _tmpl$3 = /* @__PURE__ */ template(`<div class=context-menu><button class=context-menu-item><img data-slot="copy light"alt><img data-slot="copy dark"alt><!$><!/></button><button class=context-menu-item><img data-slot="copy light"alt><img data-slot="copy dark"alt><!$><!/></button><button class=context-menu-item><img data-slot="copy light"alt><img data-slot="copy dark"alt><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<li><a href=/auth>`), _tmpl$5 = /* @__PURE__ */ template(`<svg width=18 height=18 viewBox="0 0 18 18"fill=none xmlns=http://www.w3.org/2000/svg style=flex-shrink:0><path d="M12.1875 9.75L9.00001 12.9375L5.8125 9.75M9.00001 2.0625L9 12.375M14.4375 15.9375H3.5625"stroke=currentColor stroke-width=1.5 stroke-linecap=square>`), _tmpl$6 = /* @__PURE__ */ template(`<li>`), _tmpl$7 = /* @__PURE__ */ template(`<svg class="icon icon-close"width=24 height=24 viewBox="0 0 24 24"fill=none aria-hidden=true xmlns=http://www.w3.org/2000/svg><path d="M12.7071 11.9993L18.0104 17.3026L17.3033 18.0097L12 12.7064L6.6967 18.0097L5.98959 17.3026L11.2929 11.9993L5.98959 6.69595L6.6967 5.98885L12 11.2921L17.3033 5.98885L18.0104 6.69595L12.7071 11.9993Z"fill=currentColor>`), _tmpl$8 = /* @__PURE__ */ template(`<svg class="icon icon-hamburger"width=24 height=24 viewBox="0 0 24 24"fill=none aria-hidden=true xmlns=http://www.w3.org/2000/svg><path d="M19 17H5V16H19V17Z"fill=currentColor></path><path d="M19 8H5V7H19V8Z"fill=currentColor>`), _tmpl$9 = /* @__PURE__ */ template(`<div id=nav-mobile-menu data-component=nav-mobile><nav data-component=nav-mobile-menu-list><ul><li></li><li><a target=_blank style=white-space:nowrap></a></li><li><a></a></li><li><a></a></li><!$><!/><!$><!/><li></li><!$><!/><!$><!/>`), _tmpl$0 = /* @__PURE__ */ template(`<section data-component=top><div></div><!$><!/><nav data-component=nav-desktop><ul><li><a target=_blank style=white-space:nowrap></a></li><li><a></a></li><li><a></a></li><li></li><li></li><li></li><!$><!/><!$><!/></ul></nav><nav data-component=nav-mobile><button type=button data-component=nav-mobile-toggle aria-expanded=false aria-controls=nav-mobile-menu class=nav-toggle><span class=sr-only></span><!$><!/></button><!$><!/>`);
const isDarkMode = () => window.matchMedia("(prefers-color-scheme: dark)").matches;
const fetchSvgContent = async (svgPath) => {
  try {
    const response = await fetch(svgPath);
    const svgText = await response.text();
    return svgText;
  } catch (err) {
    console.error("Failed to fetch SVG content:", err);
    throw err;
  }
};
function Header(props) {
  const navigate = useNavigate();
  const i18n = useI18n();
  const language = useLanguage();
  const [store, setStore] = createStore({
    mobileMenuOpen: false,
    contextMenuOpen: false,
    contextMenuPosition: {
      x: 0,
      y: 0
    }
  });
  createEffect(() => {
    const handleClickOutside = () => {
      setStore("contextMenuOpen", false);
    };
    const handleContextMenu = (event) => {
      event.preventDefault();
      setStore("contextMenuOpen", false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setStore("contextMenuOpen", false);
      }
    };
    if (store.contextMenuOpen) {
      document.addEventListener("click", handleClickOutside);
      document.addEventListener("contextmenu", handleContextMenu);
      document.addEventListener("keydown", handleKeyDown);
      onCleanup(() => {
        document.removeEventListener("click", handleClickOutside);
        document.removeEventListener("contextmenu", handleContextMenu);
        document.removeEventListener("keydown", handleKeyDown);
      });
    }
  });
  const handleLogoContextMenu = (event) => {
    event.preventDefault();
    const logoElement = event.currentTarget.querySelector("a");
    if (logoElement) {
      const rect = logoElement.getBoundingClientRect();
      setStore("contextMenuPosition", {
        x: rect.left - 16,
        y: rect.bottom + 8
      });
    }
    setStore("contextMenuOpen", true);
  };
  const copyWordmarkToClipboard = async () => {
    try {
      const isDark = isDarkMode();
      const wordmarkSvgPath = isDark ? copyWordmarkSvgDark : copyWordmarkSvgLight;
      const wordmarkSvg = await fetchSvgContent(wordmarkSvgPath);
      await navigator.clipboard.writeText(wordmarkSvg);
    } catch (err) {
      console.error("Failed to copy wordmark to clipboard:", err);
    }
  };
  const copyLogoToClipboard = async () => {
    try {
      const isDark = isDarkMode();
      const logoSvgPath = isDark ? copyLogoSvgDark : copyLogoSvgLight;
      const logoSvg = await fetchSvgContent(logoSvgPath);
      await navigator.clipboard.writeText(logoSvg);
    } catch (err) {
      console.error("Failed to copy logo to clipboard:", err);
    }
  };
  return (() => {
    var _el$ = getNextElement(_tmpl$0), _el$2 = _el$.firstChild, _el$71 = _el$2.nextSibling, [_el$72, _co$10] = getNextMarker(_el$71.nextSibling), _el$19 = _el$72.nextSibling, _el$20 = _el$19.firstChild, _el$21 = _el$20.firstChild, _el$22 = _el$21.firstChild, _el$23 = _el$21.nextSibling, _el$24 = _el$23.firstChild, _el$25 = _el$23.nextSibling, _el$26 = _el$25.firstChild, _el$27 = _el$25.nextSibling, _el$28 = _el$27.nextSibling, _el$29 = _el$28.nextSibling, _el$34 = _el$29.nextSibling, [_el$35, _co$4] = getNextMarker(_el$34.nextSibling), _el$36 = _el$35.nextSibling, [_el$37, _co$5] = getNextMarker(_el$36.nextSibling), _el$38 = _el$19.nextSibling, _el$39 = _el$38.firstChild, _el$40 = _el$39.firstChild, _el$43 = _el$40.nextSibling, [_el$44, _co$6] = getNextMarker(_el$43.nextSibling), _el$69 = _el$39.nextSibling, [_el$70, _co$1] = getNextMarker(_el$69.nextSibling);
    _el$2.$$contextmenu = handleLogoContextMenu;
    insert(_el$2, createComponent(A, {
      get href() {
        return language.route("/");
      },
      get children() {
        return [(() => {
          var _el$3 = getNextElement(_tmpl$$1);
          setAttribute(_el$3, "src", logoLight);
          createRenderEffect(() => setAttribute(_el$3, "alt", i18n.t("nav.logoAlt")));
          return _el$3;
        })(), (() => {
          var _el$4 = getNextElement(_tmpl$2);
          setAttribute(_el$4, "src", logoDark);
          createRenderEffect(() => setAttribute(_el$4, "alt", i18n.t("nav.logoAlt")));
          return _el$4;
        })()];
      }
    }));
    insert(_el$, createComponent(Show, {
      get when() {
        return store.contextMenuOpen;
      },
      get children() {
        var _el$5 = getNextElement(_tmpl$3), _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$8 = _el$7.nextSibling, _el$9 = _el$8.nextSibling, [_el$0, _co$] = getNextMarker(_el$9.nextSibling), _el$1 = _el$6.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, _el$12 = _el$11.nextSibling, [_el$13, _co$2] = getNextMarker(_el$12.nextSibling), _el$14 = _el$1.nextSibling, _el$15 = _el$14.firstChild, _el$16 = _el$15.nextSibling, _el$17 = _el$16.nextSibling, [_el$18, _co$3] = getNextMarker(_el$17.nextSibling);
        _el$6.$$click = copyLogoToClipboard;
        setAttribute(_el$7, "src", copyLogoLight);
        setAttribute(_el$8, "src", copyLogoDark);
        insert(_el$6, () => i18n.t("nav.context.copyLogo"), _el$0, _co$);
        _el$1.$$click = copyWordmarkToClipboard;
        setAttribute(_el$10, "src", copyWordmarkLight);
        setAttribute(_el$11, "src", copyWordmarkDark);
        insert(_el$1, () => i18n.t("nav.context.copyWordmark"), _el$13, _co$2);
        _el$14.$$click = () => navigate(language.route("/brand"));
        setAttribute(_el$15, "src", copyBrandAssetsLight);
        setAttribute(_el$16, "src", copyBrandAssetsDark);
        insert(_el$14, () => i18n.t("nav.context.brandAssets"), _el$18, _co$3);
        createRenderEffect((_$p) => style(_el$5, `left: ${store.contextMenuPosition.x}px; top: ${store.contextMenuPosition.y}px;`, _$p));
        runHydrationEvents();
        return _el$5;
      }
    }), _el$72, _co$10);
    insert(_el$22, () => i18n.t("nav.github"));
    insert(_el$24, () => i18n.t("nav.docs"));
    insert(_el$26, () => i18n.t("nav.data"));
    insert(_el$27, createComponent(A, {
      get href() {
        return language.route("/zen");
      },
      get children() {
        return i18n.t("nav.zen");
      }
    }));
    insert(_el$28, createComponent(A, {
      get href() {
        return language.route("/go");
      },
      get children() {
        return i18n.t("nav.go");
      }
    }));
    insert(_el$29, createComponent(A, {
      get href() {
        return language.route("/enterprise");
      },
      get children() {
        return i18n.t("nav.enterprise");
      }
    }));
    insert(_el$20, createComponent(Show, {
      get when() {
        return props.zen || props.go;
      },
      get children() {
        var _el$30 = getNextElement(_tmpl$4), _el$31 = _el$30.firstChild;
        insert(_el$31, () => i18n.t("nav.login"));
        return _el$30;
      }
    }), _el$35, _co$4);
    insert(_el$20, createComponent(Show, {
      get when() {
        return !props.hideGetStarted;
      },
      get children() {
        var _el$32 = getNextElement(_tmpl$6);
        insert(_el$32, createComponent(A, {
          get href() {
            return language.route("/download");
          },
          "data-slot": "cta-button",
          get children() {
            return [getNextElement(_tmpl$5), memo(() => i18n.t("nav.free"))];
          }
        }));
        return _el$32;
      }
    }), _el$37, _co$5);
    _el$39.$$click = () => setStore("mobileMenuOpen", !store.mobileMenuOpen);
    insert(_el$40, () => i18n.t("nav.openMenu"));
    insert(_el$39, createComponent(Switch, {
      get children() {
        return [createComponent(Match, {
          get when() {
            return store.mobileMenuOpen;
          },
          get children() {
            return getNextElement(_tmpl$7);
          }
        }), createComponent(Match, {
          get when() {
            return !store.mobileMenuOpen;
          },
          get children() {
            return getNextElement(_tmpl$8);
          }
        })];
      }
    }), _el$44, _co$6);
    insert(_el$38, createComponent(Show, {
      get when() {
        return store.mobileMenuOpen;
      },
      get children() {
        var _el$45 = getNextElement(_tmpl$9), _el$46 = _el$45.firstChild, _el$47 = _el$46.firstChild, _el$48 = _el$47.firstChild, _el$49 = _el$48.nextSibling, _el$50 = _el$49.firstChild, _el$51 = _el$49.nextSibling, _el$52 = _el$51.firstChild, _el$53 = _el$51.nextSibling, _el$54 = _el$53.firstChild, _el$61 = _el$53.nextSibling, [_el$62, _co$7] = getNextMarker(_el$61.nextSibling), _el$63 = _el$62.nextSibling, [_el$64, _co$8] = getNextMarker(_el$63.nextSibling), _el$57 = _el$64.nextSibling, _el$65 = _el$57.nextSibling, [_el$66, _co$9] = getNextMarker(_el$65.nextSibling), _el$67 = _el$66.nextSibling, [_el$68, _co$0] = getNextMarker(_el$67.nextSibling);
        insert(_el$48, createComponent(A, {
          get href() {
            return language.route("/");
          },
          get children() {
            return i18n.t("nav.home");
          }
        }));
        insert(_el$50, () => i18n.t("nav.github"));
        insert(_el$52, () => i18n.t("nav.docs"));
        insert(_el$54, () => i18n.t("nav.data"));
        insert(_el$47, createComponent(Show, {
          get when() {
            return !props.zen;
          },
          get children() {
            var _el$55 = getNextElement(_tmpl$6);
            insert(_el$55, createComponent(A, {
              get href() {
                return language.route("/zen");
              },
              get children() {
                return i18n.t("nav.zen");
              }
            }));
            return _el$55;
          }
        }), _el$62, _co$7);
        insert(_el$47, createComponent(Show, {
          get when() {
            return !props.go;
          },
          get children() {
            var _el$56 = getNextElement(_tmpl$6);
            insert(_el$56, createComponent(A, {
              get href() {
                return language.route("/go");
              },
              get children() {
                return i18n.t("nav.go");
              }
            }));
            return _el$56;
          }
        }), _el$64, _co$8);
        insert(_el$57, createComponent(A, {
          get href() {
            return language.route("/enterprise");
          },
          get children() {
            return i18n.t("nav.enterprise");
          }
        }));
        insert(_el$47, createComponent(Show, {
          get when() {
            return props.zen || props.go;
          },
          get children() {
            var _el$58 = getNextElement(_tmpl$4), _el$59 = _el$58.firstChild;
            insert(_el$59, () => i18n.t("nav.login"));
            return _el$58;
          }
        }), _el$66, _co$9);
        insert(_el$47, createComponent(Show, {
          get when() {
            return !props.hideGetStarted;
          },
          get children() {
            var _el$60 = getNextElement(_tmpl$6);
            insert(_el$60, createComponent(A, {
              get href() {
                return language.route("/download");
              },
              "data-slot": "cta-button",
              get children() {
                return i18n.t("nav.getStartedFree");
              }
            }));
            return _el$60;
          }
        }), _el$68, _co$0);
        createRenderEffect((_p$) => {
          var _v$ = config.github.repoUrl, _v$2 = language.route("/docs"), _v$3 = language.route("/data");
          _v$ !== _p$.e && setAttribute(_el$50, "href", _p$.e = _v$);
          _v$2 !== _p$.t && setAttribute(_el$52, "href", _p$.t = _v$2);
          _v$3 !== _p$.a && setAttribute(_el$54, "href", _p$.a = _v$3);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        return _el$45;
      }
    }), _el$70, _co$1);
    createRenderEffect((_p$) => {
      var _v$4 = config.github.repoUrl, _v$5 = language.route("/docs"), _v$6 = language.route("/data");
      _v$4 !== _p$.e && setAttribute(_el$22, "href", _p$.e = _v$4);
      _v$5 !== _p$.t && setAttribute(_el$24, "href", _p$.t = _v$5);
      _v$6 !== _p$.a && setAttribute(_el$26, "href", _p$.a = _v$6);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    runHydrationEvents();
    return _el$;
  })();
}
delegateEvents(["contextmenu", "click"]);
var _tmpl$ = /* @__PURE__ */ template(`<footer data-component=footer><div data-slot=cell><a target=_blank><!$><!/> <span>[<!$><!/>]</span></a></div><div data-slot=cell><a></a></div><div data-slot=cell><a></a></div><div data-slot=cell><a></a></div><div data-slot=cell><a>`);
function Footer() {
  const language = useLanguage();
  const i18n = useI18n();
  const community = createMemo(() => {
    const locale = language.locale();
    return locale === "zh" || locale === "zht" ? {
      key: "footer.feishu",
      link: language.route("/feishu")
    } : {
      key: "footer.discord",
      link: language.route("/discord")
    };
  });
  const githubData = createAsync(() => github());
  const starCount = createMemo(() => githubData()?.stars ? new Intl.NumberFormat(language.tag(language.locale()), {
    notation: "compact",
    compactDisplay: "short"
  }).format(githubData().stars) : config.github.starsFormatted.compact);
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$0 = _el$3.firstChild, [_el$1, _co$2] = getNextMarker(_el$0.nextSibling), _el$4 = _el$1.nextSibling, _el$5 = _el$4.nextSibling, _el$6 = _el$5.firstChild, _el$8 = _el$6.nextSibling, [_el$9, _co$] = getNextMarker(_el$8.nextSibling);
    _el$9.nextSibling;
    var _el$10 = _el$2.nextSibling, _el$11 = _el$10.firstChild, _el$12 = _el$10.nextSibling, _el$13 = _el$12.firstChild, _el$14 = _el$12.nextSibling, _el$15 = _el$14.firstChild, _el$16 = _el$14.nextSibling, _el$17 = _el$16.firstChild;
    insert(_el$3, () => i18n.t("footer.github"), _el$1, _co$2);
    insert(_el$5, starCount, _el$9, _co$);
    insert(_el$11, () => i18n.t("footer.docs"));
    insert(_el$13, () => i18n.t("footer.changelog"));
    insert(_el$15, () => i18n.t(community().key));
    insert(_el$17, () => i18n.t("footer.x"));
    createRenderEffect((_p$) => {
      var _v$ = config.github.repoUrl, _v$2 = language.route("/docs"), _v$3 = language.route("/changelog"), _v$4 = community().link, _v$5 = config.social.twitter;
      _v$ !== _p$.e && setAttribute(_el$3, "href", _p$.e = _v$);
      _v$2 !== _p$.t && setAttribute(_el$11, "href", _p$.t = _v$2);
      _v$3 !== _p$.a && setAttribute(_el$13, "href", _p$.a = _v$3);
      _v$4 !== _p$.o && setAttribute(_el$15, "href", _p$.o = _v$4);
      _v$5 !== _p$.i && setAttribute(_el$17, "href", _p$.i = _v$5);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0
    });
    return _el$;
  })();
}
export {
  Footer as F,
  Header as H
};
