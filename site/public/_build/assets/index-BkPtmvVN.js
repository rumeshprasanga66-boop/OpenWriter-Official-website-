import { a6 as useI18n, a7 as useLanguage, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, a2 as template, t as delegateEvents, n as createRenderEffect, T as setAttribute, S as Show, F as For, C as memo, q as createSignal, Q as runHydrationEvents } from "./i18n-DybgTfgx.js";
import { T as Title, M as Meta } from "./index-B1j_eqcs.js";
import { H as Header, F as Footer } from "./footer-itHpzlnY.js";
import { L as Legal } from "./legal-DdwOx0By.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { q as query } from "./query-BzeN8g1a.js";
import { L as LocaleLinks } from "./locale-links-CwHJFdEx.js";
import "./logo-ornate-dark--_3MOe05.js";
import "./config-BPJui2Ai.js";
import "./components-UdgiSx56.js";
import "./language-picker-gzo85X_t.js";
import "./dropdown-C7nMt3Om.js";
import "./icon-DaAPixBy.js";
const changelog_query = createServerReference("19b64dfae6b9d973a68cf204d4b233b8cbc1fd64a65b9835a63fb833ea871c8a");
const changelog = query(changelog_query, "changelog");
var _tmpl$ = /* @__PURE__ */ template(`<a data-slot=author target=_blank rel="noopener noreferrer">(@<!$><!/>)`), _tmpl$2 = /* @__PURE__ */ template(`<li><span></span><!$><!/>`), _tmpl$3 = /* @__PURE__ */ template(`<div data-component=highlight><h4></h4><hr><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<video controls autoplay loop muted playsinline>`), _tmpl$5 = /* @__PURE__ */ template(`<img>`), _tmpl$6 = /* @__PURE__ */ template(`<div data-slot=highlight-item><p data-slot=title></p><p></p><!$><!/><!$><!/>`), _tmpl$7 = /* @__PURE__ */ template(`<ul>`), _tmpl$8 = /* @__PURE__ */ template(`<div data-component=collapsible-section><button data-slot=toggle><span data-slot=icon></span><span></span></button><!$><!/>`), _tmpl$9 = /* @__PURE__ */ template(`<div data-component=collapsible-sections>`), _tmpl$0 = /* @__PURE__ */ template(`<p><!$><!/> <a>`), _tmpl$1 = /* @__PURE__ */ template(`<main data-page=changelog><!$><!/><!$><!/><!$><!/><div data-component=container><!$><!/><div data-component=content><section data-component=changelog-hero><h1></h1><p></p></section><section data-component=releases><!$><!/><!$><!/></section></div><!$><!/></div><!$><!/>`), _tmpl$10 = /* @__PURE__ */ template(`<div data-component=highlights>`), _tmpl$11 = /* @__PURE__ */ template(`<article data-component=release><header><div data-slot=version><a target=_blank rel="noopener noreferrer"></a></div><time></time></header><div data-slot=content><!$><!/><!$><!/><!$><!/>`), _tmpl$12 = /* @__PURE__ */ template(`<div data-component=section><h3></h3><ul>`);
function formatDate(dateString, locale) {
  const date = new Date(dateString);
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function ReleaseItem(props) {
  const parts = () => {
    const match = props.item.match(/^(.+?)(\s*\(@([\w-]+)\))?$/);
    if (match) {
      return {
        text: match[1],
        username: match[3]
      };
    }
    return {
      text: props.item,
      username: void 0
    };
  };
  return (() => {
    var _el$ = getNextElement(_tmpl$2), _el$2 = _el$.firstChild, _el$8 = _el$2.nextSibling, [_el$9, _co$2] = getNextMarker(_el$8.nextSibling);
    insert(_el$2, () => parts().text);
    insert(_el$, createComponent(Show, {
      get when() {
        return parts().username;
      },
      get children() {
        var _el$3 = getNextElement(_tmpl$), _el$4 = _el$3.firstChild, _el$6 = _el$4.nextSibling, [_el$7, _co$] = getNextMarker(_el$6.nextSibling);
        _el$7.nextSibling;
        insert(_el$3, () => parts().username, _el$7, _co$);
        createRenderEffect(() => setAttribute(_el$3, "href", `https://github.com/${parts().username}`));
        return _el$3;
      }
    }), _el$9, _co$2);
    return _el$;
  })();
}
function HighlightSection(props) {
  return (() => {
    var _el$0 = getNextElement(_tmpl$3), _el$1 = _el$0.firstChild, _el$10 = _el$1.nextSibling, _el$11 = _el$10.nextSibling, [_el$12, _co$3] = getNextMarker(_el$11.nextSibling);
    insert(_el$1, () => props.group.source);
    insert(_el$0, createComponent(For, {
      get each() {
        return props.group.items;
      },
      children: (item) => (() => {
        var _el$13 = getNextElement(_tmpl$6), _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, _el$18 = _el$15.nextSibling, [_el$19, _co$4] = getNextMarker(_el$18.nextSibling), _el$20 = _el$19.nextSibling, [_el$21, _co$5] = getNextMarker(_el$20.nextSibling);
        insert(_el$14, () => item.title);
        insert(_el$15, () => item.description);
        insert(_el$13, createComponent(Show, {
          get when() {
            return item.media.type === "video";
          },
          get children() {
            var _el$16 = getNextElement(_tmpl$4);
            createRenderEffect(() => setAttribute(_el$16, "src", item.media.src));
            return _el$16;
          }
        }), _el$19, _co$4);
        insert(_el$13, createComponent(Show, {
          get when() {
            return item.media.type === "image";
          },
          get children() {
            var _el$17 = getNextElement(_tmpl$5);
            createRenderEffect((_p$) => {
              var _v$ = item.media.src, _v$2 = item.title, _v$3 = item.media.width, _v$4 = item.media.height;
              _v$ !== _p$.e && setAttribute(_el$17, "src", _p$.e = _v$);
              _v$2 !== _p$.t && setAttribute(_el$17, "alt", _p$.t = _v$2);
              _v$3 !== _p$.a && setAttribute(_el$17, "width", _p$.a = _v$3);
              _v$4 !== _p$.o && setAttribute(_el$17, "height", _p$.o = _v$4);
              return _p$;
            }, {
              e: void 0,
              t: void 0,
              a: void 0,
              o: void 0
            });
            return _el$17;
          }
        }), _el$21, _co$5);
        return _el$13;
      })()
    }), _el$12, _co$3);
    return _el$0;
  })();
}
function CollapsibleSection(props) {
  const [open, setOpen] = createSignal(false);
  return (() => {
    var _el$22 = getNextElement(_tmpl$8), _el$23 = _el$22.firstChild, _el$24 = _el$23.firstChild, _el$25 = _el$24.nextSibling, _el$27 = _el$23.nextSibling, [_el$28, _co$6] = getNextMarker(_el$27.nextSibling);
    _el$23.$$click = () => setOpen(!open());
    insert(_el$24, () => open() ? "▾" : "▸");
    insert(_el$25, () => props.section.title);
    insert(_el$22, createComponent(Show, {
      get when() {
        return open();
      },
      get children() {
        var _el$26 = getNextElement(_tmpl$7);
        insert(_el$26, createComponent(For, {
          get each() {
            return props.section.items;
          },
          children: (item) => createComponent(ReleaseItem, {
            item
          })
        }));
        return _el$26;
      }
    }), _el$28, _co$6);
    runHydrationEvents();
    return _el$22;
  })();
}
function CollapsibleSections(props) {
  return (() => {
    var _el$29 = getNextElement(_tmpl$9);
    insert(_el$29, createComponent(For, {
      get each() {
        return props.sections;
      },
      children: (section) => createComponent(CollapsibleSection, {
        section
      })
    }));
    return _el$29;
  })();
}
function Changelog() {
  const i18n = useI18n();
  const language = useLanguage();
  const data = createAsync(() => changelog());
  const releases = () => data() ?? [];
  return (() => {
    var _el$30 = getNextElement(_tmpl$1), _el$50 = _el$30.firstChild, [_el$51, _co$10] = getNextMarker(_el$50.nextSibling), _el$52 = _el$51.nextSibling, [_el$53, _co$11] = getNextMarker(_el$52.nextSibling), _el$54 = _el$53.nextSibling, [_el$55, _co$12] = getNextMarker(_el$54.nextSibling), _el$31 = _el$55.nextSibling, _el$46 = _el$31.firstChild, [_el$47, _co$0] = getNextMarker(_el$46.nextSibling), _el$32 = _el$47.nextSibling, _el$33 = _el$32.firstChild, _el$34 = _el$33.firstChild, _el$35 = _el$34.nextSibling, _el$36 = _el$33.nextSibling, _el$42 = _el$36.firstChild, [_el$43, _co$8] = getNextMarker(_el$42.nextSibling), _el$44 = _el$43.nextSibling, [_el$45, _co$9] = getNextMarker(_el$44.nextSibling), _el$48 = _el$32.nextSibling, [_el$49, _co$1] = getNextMarker(_el$48.nextSibling), _el$56 = _el$31.nextSibling, [_el$57, _co$13] = getNextMarker(_el$56.nextSibling);
    insert(_el$30, createComponent(Title, {
      get children() {
        return i18n.t("changelog.title");
      }
    }), _el$51, _co$10);
    insert(_el$30, createComponent(LocaleLinks, {
      path: "/changelog"
    }), _el$53, _co$11);
    insert(_el$30, createComponent(Meta, {
      name: "description",
      get content() {
        return i18n.t("changelog.meta.description");
      }
    }), _el$55, _co$12);
    insert(_el$31, createComponent(Header, {}), _el$47, _co$0);
    insert(_el$34, () => i18n.t("changelog.hero.title"));
    insert(_el$35, () => i18n.t("changelog.hero.subtitle"));
    insert(_el$36, createComponent(Show, {
      get when() {
        return releases().length === 0;
      },
      get children() {
        var _el$37 = getNextElement(_tmpl$0), _el$40 = _el$37.firstChild, [_el$41, _co$7] = getNextMarker(_el$40.nextSibling), _el$38 = _el$41.nextSibling, _el$39 = _el$38.nextSibling;
        insert(_el$37, () => i18n.t("changelog.empty"), _el$41, _co$7);
        insert(_el$39, () => i18n.t("changelog.viewJson"));
        createRenderEffect(() => setAttribute(_el$39, "href", language.route("/changelog.json")));
        return _el$37;
      }
    }), _el$43, _co$8);
    insert(_el$36, createComponent(For, {
      get each() {
        return releases();
      },
      children: (release) => {
        return (() => {
          var _el$58 = getNextElement(_tmpl$11), _el$59 = _el$58.firstChild, _el$60 = _el$59.firstChild, _el$61 = _el$60.firstChild, _el$62 = _el$60.nextSibling, _el$63 = _el$59.nextSibling, _el$65 = _el$63.firstChild, [_el$66, _co$14] = getNextMarker(_el$65.nextSibling), _el$67 = _el$66.nextSibling, [_el$68, _co$15] = getNextMarker(_el$67.nextSibling), _el$69 = _el$68.nextSibling, [_el$70, _co$16] = getNextMarker(_el$69.nextSibling);
          insert(_el$61, () => release.tag);
          insert(_el$62, () => formatDate(release.date, language.tag(language.locale())));
          insert(_el$63, createComponent(Show, {
            get when() {
              return release.highlights.length > 0;
            },
            get children() {
              var _el$64 = getNextElement(_tmpl$10);
              insert(_el$64, createComponent(For, {
                get each() {
                  return release.highlights;
                },
                children: (group) => createComponent(HighlightSection, {
                  group
                })
              }));
              return _el$64;
            }
          }), _el$66, _co$14);
          insert(_el$63, createComponent(Show, {
            get when() {
              return memo(() => release.highlights.length > 0)() && release.sections.length > 0;
            },
            get children() {
              return createComponent(CollapsibleSections, {
                get sections() {
                  return release.sections;
                }
              });
            }
          }), _el$68, _co$15);
          insert(_el$63, createComponent(Show, {
            get when() {
              return release.highlights.length === 0;
            },
            get children() {
              return createComponent(For, {
                get each() {
                  return release.sections;
                },
                children: (section) => (() => {
                  var _el$71 = getNextElement(_tmpl$12), _el$72 = _el$71.firstChild, _el$73 = _el$72.nextSibling;
                  insert(_el$72, () => section.title);
                  insert(_el$73, createComponent(For, {
                    get each() {
                      return section.items;
                    },
                    children: (item) => createComponent(ReleaseItem, {
                      item
                    })
                  }));
                  return _el$71;
                })()
              });
            }
          }), _el$70, _co$16);
          createRenderEffect((_p$) => {
            var _v$5 = release.url, _v$6 = release.date;
            _v$5 !== _p$.e && setAttribute(_el$61, "href", _p$.e = _v$5);
            _v$6 !== _p$.t && setAttribute(_el$62, "datetime", _p$.t = _v$6);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          return _el$58;
        })();
      }
    }), _el$45, _co$9);
    insert(_el$31, createComponent(Footer, {}), _el$49, _co$1);
    insert(_el$30, createComponent(Legal, {}), _el$57, _co$13);
    return _el$30;
  })();
}
delegateEvents(["click"]);
export {
  Changelog as default
};
