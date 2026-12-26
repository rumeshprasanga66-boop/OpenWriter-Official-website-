import { ho as useLanguage, hn as useI18n, eS as createMemo, gR as ssr, fg as escape, gS as ssrAttribute, gU as ssrHydrationKey, hq as useNavigate, eO as createComponent, bc as Show, b5 as Match, bf as Switch, gV as ssrStyle, eW as createStore } from "./entry-server.mjs";
import { a as logoLight, l as logoDark } from "./logo-ornate-dark--_3MOe05.mjs";
import { c as config } from "./config-CLn4Lrfx.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import { g as github } from "./github-B48ttmlL.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
const copyLogoLight = "data:image/svg+xml,%3csvg%20width='32'%20height='40'%20viewBox='0%200%2032%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M32%2040H0V0H32V40ZM24%2032H8V8H24V32Z'%20fill='%23211E1E'/%3e%3cpath%20d='M10%2012L13.2%2028L16%2019L18.8%2028L22%2012'%20stroke='%23211E1E'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3cpath%20d='M10%2012L13.2%2028'%20stroke='%23CFCECD'%20stroke-width='1.1'%20stroke-linecap='square'%20fill='none'%20opacity='0.55'/%3e%3c/svg%3e";
const copyLogoDark = "data:image/svg+xml,%3csvg%20width='32'%20height='40'%20viewBox='0%200%2032%2040'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M32%2040H0V0H32V40ZM24%2032H8V8H24V32Z'%20fill='%23F1ECEC'/%3e%3cpath%20d='M10%2012L13.2%2028L16%2019L18.8%2028L22%2012'%20stroke='%23F1ECEC'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3cpath%20d='M10%2012L13.2%2028'%20stroke='%234B4646'%20stroke-width='1.1'%20stroke-linecap='square'%20fill='none'%20opacity='0.55'/%3e%3c/svg%3e";
const copyWordmarkLight = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%206L7.2%2022L11%2013L14.8%2022L18%206'%20stroke='%23211E1E'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3c/svg%3e";
const copyWordmarkDark = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M4%206L7.2%2022L11%2013L14.8%2022L18%206'%20stroke='%23F1ECEC'%20stroke-width='3.6'%20stroke-linecap='square'%20stroke-linejoin='miter'%20fill='none'/%3e%3c/svg%3e";
const copyBrandAssetsLight = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='3'%20y='3'%20width='16'%20height='20'%20stroke='%23211E1E'%20stroke-width='2'%20fill='none'/%3e%3cline%20x1='3'%20y1='7'%20x2='19'%20y2='7'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='13'%20x2='19'%20y2='13'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='19'%20x2='19'%20y2='19'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='8'%20y1='3'%20x2='8'%20y2='23'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='14'%20y1='3'%20x2='14'%20y2='23'%20stroke='%23211E1E'%20stroke-width='1'%20opacity='0.6'/%3e%3crect%20x='8'%20y='7'%20width='6'%20height='6'%20fill='%23211E1E'%20opacity='0.35'/%3e%3c/svg%3e";
const copyBrandAssetsDark = "data:image/svg+xml,%3csvg%20width='22'%20height='26'%20viewBox='0%200%2022%2026'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='3'%20y='3'%20width='16'%20height='20'%20stroke='%23F1ECEC'%20stroke-width='2'%20fill='none'/%3e%3cline%20x1='3'%20y1='7'%20x2='19'%20y2='7'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='13'%20x2='19'%20y2='13'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='3'%20y1='19'%20x2='19'%20y2='19'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='8'%20y1='3'%20x2='8'%20y2='23'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3cline%20x1='14'%20y1='3'%20x2='14'%20y2='23'%20stroke='%23F1ECEC'%20stroke-width='1'%20opacity='0.6'/%3e%3crect%20x='8'%20y='7'%20width='6'%20height='6'%20fill='%23F1ECEC'%20opacity='0.35'/%3e%3c/svg%3e";
var _tmpl$$1 = ["<img", ' data-slot="logo light"', ' width="189" height="34">'], _tmpl$2 = ["<img", ' data-slot="logo dark"', ' width="189" height="34">'], _tmpl$3 = ["<div", ' class="context-menu" style="', '"><button class="context-menu-item"><img data-slot="copy light"', ' alt><img data-slot="copy dark"', " alt><!--$-->", '<!--/--></button><button class="context-menu-item"><img data-slot="copy light"', ' alt><img data-slot="copy dark"', " alt><!--$-->", '<!--/--></button><button class="context-menu-item"><img data-slot="copy light"', ' alt><img data-slot="copy dark"', " alt><!--$-->", "<!--/--></button></div>"], _tmpl$4 = ["<li", '><a href="/auth">', "</a></li>"], _tmpl$5 = ["<svg", ' width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;"><path d="M12.1875 9.75L9.00001 12.9375L5.8125 9.75M9.00001 2.0625L9 12.375M14.4375 15.9375H3.5625" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"></path></svg>'], _tmpl$6 = ["<li", ">", "</li>"], _tmpl$7 = ["<svg", ' class="icon icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M12.7071 11.9993L18.0104 17.3026L17.3033 18.0097L12 12.7064L6.6967 18.0097L5.98959 17.3026L11.2929 11.9993L5.98959 6.69595L6.6967 5.98885L12 11.2921L17.3033 5.98885L18.0104 6.69595L12.7071 11.9993Z" fill="currentColor"></path></svg>'], _tmpl$8 = ["<svg", ' class="icon icon-hamburger" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><path d="M19 17H5V16H19V17Z" fill="currentColor"></path><path d="M19 8H5V7H19V8Z" fill="currentColor"></path></svg>'], _tmpl$9 = ["<div", ' id="nav-mobile-menu" data-component="nav-mobile"><nav data-component="nav-mobile-menu-list"><ul><li>', "</li><li><a", ' target="_blank" style="white-space:nowrap;">', "</a></li><li><a", ">", "</a></li><li><a", ">", "</a></li><!--$-->", "<!--/--><!--$-->", "<!--/--><li>", "</li><!--$-->", "<!--/--><!--$-->", "<!--/--></ul></nav></div>"], _tmpl$0 = ["<section", ' data-component="top"><div>', "</div><!--$-->", '<!--/--><nav data-component="nav-desktop"><ul><li><a', ' target="_blank" style="white-space:nowrap;">', "</a></li><li><a", ">", "</a></li><li><a", ">", "</a></li><li>", "</li><li>", "</li><li>", "</li><!--$-->", "<!--/--><!--$-->", '<!--/--></ul></nav><nav data-component="nav-mobile"><button type="button" data-component="nav-mobile-toggle" aria-expanded="false" aria-controls="nav-mobile-menu" class="nav-toggle"><span class="sr-only">', "</span><!--$-->", "<!--/--></button><!--$-->", "<!--/--></nav></section>"];
function Header(props) {
  useNavigate();
  const i18n = useI18n();
  const language = useLanguage();
  const [store] = createStore({
    mobileMenuOpen: false,
    contextMenuOpen: false,
    contextMenuPosition: {
      x: 0,
      y: 0
    }
  });
  return ssr(_tmpl$0, ssrHydrationKey(), escape(createComponent(A, {
    get href() {
      return language.route("/");
    },
    get children() {
      return [ssr(_tmpl$$1, ssrHydrationKey(), ssrAttribute("src", escape(logoLight, true), false) + ssrAttribute("alt", escape(i18n.t("nav.logoAlt"), true), false)), ssr(_tmpl$2, ssrHydrationKey(), ssrAttribute("src", escape(logoDark, true), false) + ssrAttribute("alt", escape(i18n.t("nav.logoAlt"), true), false))];
    }
  })), escape(createComponent(Show, {
    get when() {
      return store.contextMenuOpen;
    },
    get children() {
      return ssr(_tmpl$3, ssrHydrationKey(), ssrStyle(`left: ${store.contextMenuPosition.x}px; top: ${store.contextMenuPosition.y}px;`), ssrAttribute("src", escape(copyLogoLight, true), false), ssrAttribute("src", escape(copyLogoDark, true), false), escape(i18n.t("nav.context.copyLogo")), ssrAttribute("src", escape(copyWordmarkLight, true), false), ssrAttribute("src", escape(copyWordmarkDark, true), false), escape(i18n.t("nav.context.copyWordmark")), ssrAttribute("src", escape(copyBrandAssetsLight, true), false), ssrAttribute("src", escape(copyBrandAssetsDark, true), false), escape(i18n.t("nav.context.brandAssets")));
    }
  })), ssrAttribute("href", escape(config.github.repoUrl, true), false), escape(i18n.t("nav.github")), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("nav.docs")), ssrAttribute("href", escape(language.route("/data"), true), false), escape(i18n.t("nav.data")), escape(createComponent(A, {
    get href() {
      return language.route("/zen");
    },
    get children() {
      return i18n.t("nav.zen");
    }
  })), escape(createComponent(A, {
    get href() {
      return language.route("/go");
    },
    get children() {
      return i18n.t("nav.go");
    }
  })), escape(createComponent(A, {
    get href() {
      return language.route("/enterprise");
    },
    get children() {
      return i18n.t("nav.enterprise");
    }
  })), escape(createComponent(Show, {
    get when() {
      return props.zen || props.go;
    },
    get children() {
      return ssr(_tmpl$4, ssrHydrationKey(), escape(i18n.t("nav.login")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return !props.hideGetStarted;
    },
    get children() {
      return ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(A, {
        get href() {
          return language.route("/download");
        },
        "data-slot": "cta-button",
        get children() {
          return [ssr(_tmpl$5, ssrHydrationKey()), i18n.t("nav.free")];
        }
      })));
    }
  })), escape(i18n.t("nav.openMenu")), escape(createComponent(Switch, {
    get children() {
      return [createComponent(Match, {
        get when() {
          return store.mobileMenuOpen;
        },
        get children() {
          return ssr(_tmpl$7, ssrHydrationKey());
        }
      }), createComponent(Match, {
        get when() {
          return !store.mobileMenuOpen;
        },
        get children() {
          return ssr(_tmpl$8, ssrHydrationKey());
        }
      })];
    }
  })), escape(createComponent(Show, {
    get when() {
      return store.mobileMenuOpen;
    },
    get children() {
      return ssr(_tmpl$9, ssrHydrationKey(), escape(createComponent(A, {
        get href() {
          return language.route("/");
        },
        get children() {
          return i18n.t("nav.home");
        }
      })), ssrAttribute("href", escape(config.github.repoUrl, true), false), escape(i18n.t("nav.github")), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("nav.docs")), ssrAttribute("href", escape(language.route("/data"), true), false), escape(i18n.t("nav.data")), escape(createComponent(Show, {
        get when() {
          return !props.zen;
        },
        get children() {
          return ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(A, {
            get href() {
              return language.route("/zen");
            },
            get children() {
              return i18n.t("nav.zen");
            }
          })));
        }
      })), escape(createComponent(Show, {
        get when() {
          return !props.go;
        },
        get children() {
          return ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(A, {
            get href() {
              return language.route("/go");
            },
            get children() {
              return i18n.t("nav.go");
            }
          })));
        }
      })), escape(createComponent(A, {
        get href() {
          return language.route("/enterprise");
        },
        get children() {
          return i18n.t("nav.enterprise");
        }
      })), escape(createComponent(Show, {
        get when() {
          return props.zen || props.go;
        },
        get children() {
          return ssr(_tmpl$4, ssrHydrationKey(), escape(i18n.t("nav.login")));
        }
      })), escape(createComponent(Show, {
        get when() {
          return !props.hideGetStarted;
        },
        get children() {
          return ssr(_tmpl$6, ssrHydrationKey(), escape(createComponent(A, {
            get href() {
              return language.route("/download");
            },
            "data-slot": "cta-button",
            get children() {
              return i18n.t("nav.getStartedFree");
            }
          })));
        }
      })));
    }
  })));
}
var _tmpl$ = ["<footer", ' data-component="footer"><div data-slot="cell"><a', ' target="_blank"><!--$-->', "<!--/--> <span>[<!--$-->", '<!--/-->]</span></a></div><div data-slot="cell"><a', ">", '</a></div><div data-slot="cell"><a', ">", '</a></div><div data-slot="cell"><a', ">", '</a></div><div data-slot="cell"><a', ">", "</a></div></footer>"];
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
  return ssr(_tmpl$, ssrHydrationKey(), ssrAttribute("href", escape(config.github.repoUrl, true), false), escape(i18n.t("footer.github")), escape(starCount()), ssrAttribute("href", escape(language.route("/docs"), true), false), escape(i18n.t("footer.docs")), ssrAttribute("href", escape(language.route("/changelog"), true), false), escape(i18n.t("footer.changelog")), ssrAttribute("href", escape(community().link, true), false), escape(i18n.t(community().key)), ssrAttribute("href", escape(config.social.twitter, true), false), escape(i18n.t("footer.x")));
}
export {
  Footer as F,
  Header as H
};
