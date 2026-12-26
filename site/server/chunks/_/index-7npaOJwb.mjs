import { hn as useI18n, ho as useLanguage, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, gS as ssrAttribute, bc as Show, aX as For, b6 as Meta, bh as Title, eV as createSignal } from "./entry-server.mjs";
import { F as Footer, H as Header } from "./footer-C3bumeBd.mjs";
import { L as Legal } from "./legal-DpueimJr.mjs";
import { c as changelog } from "./changelog-D0LJ9Dbp.mjs";
import { L as LocaleLinks } from "./locale-links-CIDaVXV9.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./logo-ornate-dark--_3MOe05.mjs";
import "./config-CLn4Lrfx.mjs";
import "./components-CZQiyGKl.mjs";
import "./github-B48ttmlL.mjs";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./language-picker-D2B92qTO.mjs";
import "./dropdown-siW1he_u.mjs";
import "./icon-jPXYW3P4.mjs";
var _tmpl$ = ["<a", ' data-slot="author" href="', '" target="_blank" rel="noopener noreferrer">(@<!--$-->', "<!--/-->)</a>"], _tmpl$2 = ["<li", "><span>", "</span><!--$-->", "<!--/--></li>"], _tmpl$3 = ["<div", ' data-component="highlight"><h4>', "</h4><hr><!--$-->", "<!--/--></div>"], _tmpl$4 = ["<video", " controls autoplay loop muted playsinline></video>"], _tmpl$5 = ["<img", ">"], _tmpl$6 = ["<div", ' data-slot="highlight-item"><p data-slot="title">', "</p><p>", "</p><!--$-->", "<!--/--><!--$-->", "<!--/--></div>"], _tmpl$7 = ["<ul", ">", "</ul>"], _tmpl$8 = ["<div", ' data-component="collapsible-section"><button data-slot="toggle"><span data-slot="icon">', "</span><span>", "</span></button><!--$-->", "<!--/--></div>"], _tmpl$9 = ["<div", ' data-component="collapsible-sections">', "</div>"], _tmpl$0 = ["<p", "><!--$-->", "<!--/--> <a", ">", "</a></p>"], _tmpl$1 = ["<main", ' data-page="changelog"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--><div data-component="container"><!--$-->', '<!--/--><div data-component="content"><section data-component="changelog-hero"><h1>', "</h1><p>", '</p></section><section data-component="releases"><!--$-->', "<!--/--><!--$-->", "<!--/--></section></div><!--$-->", "<!--/--></div><!--$-->", "<!--/--></main>"], _tmpl$10 = ["<div", ' data-component="highlights">', "</div>"], _tmpl$11 = ["<article", ' data-component="release"><header><div data-slot="version"><a', ' target="_blank" rel="noopener noreferrer">', "</a></div><time", ">", '</time></header><div data-slot="content"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--></div></article>"], _tmpl$12 = ["<div", ' data-component="section"><h3>', "</h3><ul>", "</ul></div>"];
const id$$ = "src/routes/changelog/index.tsx?pick=default&pick=$css";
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
  return ssr(_tmpl$2, ssrHydrationKey(), escape(parts().text), escape(createComponent(Show, {
    get when() {
      return parts().username;
    },
    get children() {
      return ssr(_tmpl$, ssrHydrationKey(), `https://github.com/${escape(parts().username, true)}`, escape(parts().username));
    }
  })));
}
function HighlightSection(props) {
  return ssr(_tmpl$3, ssrHydrationKey(), escape(props.group.source), escape(createComponent(For, {
    get each() {
      return props.group.items;
    },
    children: (item) => ssr(_tmpl$6, ssrHydrationKey(), escape(item.title), escape(item.description), escape(createComponent(Show, {
      get when() {
        return item.media.type === "video";
      },
      get children() {
        return ssr(_tmpl$4, ssrHydrationKey() + ssrAttribute("src", escape(item.media.src, true), false));
      }
    })), escape(createComponent(Show, {
      get when() {
        return item.media.type === "image";
      },
      get children() {
        return ssr(_tmpl$5, ssrHydrationKey() + ssrAttribute("src", escape(item.media.src, true), false) + ssrAttribute("alt", escape(item.title, true), false) + ssrAttribute("width", escape(item.media.width, true), false) + ssrAttribute("height", escape(item.media.height, true), false));
      }
    })))
  })));
}
function CollapsibleSection(props) {
  const [open, setOpen] = createSignal(false);
  return ssr(_tmpl$8, ssrHydrationKey(), open() ? "▾" : "▸", escape(props.section.title), escape(createComponent(Show, {
    get when() {
      return open();
    },
    get children() {
      return ssr(_tmpl$7, ssrHydrationKey(), escape(createComponent(For, {
        get each() {
          return props.section.items;
        },
        children: (item) => createComponent(ReleaseItem, {
          item
        })
      })));
    }
  })));
}
function CollapsibleSections(props) {
  return ssr(_tmpl$9, ssrHydrationKey(), escape(createComponent(For, {
    get each() {
      return props.sections;
    },
    children: (section) => createComponent(CollapsibleSection, {
      section
    })
  })));
}
function Changelog() {
  const i18n = useI18n();
  const language = useLanguage();
  const data = createAsync(() => changelog());
  const releases = () => data() ?? [];
  return ssr(_tmpl$1, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("changelog.title");
    }
  })), escape(createComponent(LocaleLinks, {
    path: "/changelog"
  })), escape(createComponent(Meta, {
    name: "description",
    get content() {
      return i18n.t("changelog.meta.description");
    }
  })), escape(createComponent(Header, {})), escape(i18n.t("changelog.hero.title")), escape(i18n.t("changelog.hero.subtitle")), escape(createComponent(Show, {
    get when() {
      return releases().length === 0;
    },
    get children() {
      return ssr(_tmpl$0, ssrHydrationKey(), escape(i18n.t("changelog.empty")), ssrAttribute("href", escape(language.route("/changelog.json"), true), false), escape(i18n.t("changelog.viewJson")));
    }
  })), escape(createComponent(For, {
    get each() {
      return releases();
    },
    children: (release) => {
      return ssr(_tmpl$11, ssrHydrationKey(), ssrAttribute("href", escape(release.url, true), false), escape(release.tag), ssrAttribute("datetime", escape(release.date, true), false), escape(formatDate(release.date, language.tag(language.locale()))), escape(createComponent(Show, {
        get when() {
          return release.highlights.length > 0;
        },
        get children() {
          return ssr(_tmpl$10, ssrHydrationKey(), escape(createComponent(For, {
            get each() {
              return release.highlights;
            },
            children: (group) => createComponent(HighlightSection, {
              group
            })
          })));
        }
      })), escape(createComponent(Show, {
        get when() {
          return release.highlights.length > 0 && release.sections.length > 0;
        },
        get children() {
          return createComponent(CollapsibleSections, {
            get sections() {
              return release.sections;
            }
          });
        }
      })), escape(createComponent(Show, {
        get when() {
          return release.highlights.length === 0;
        },
        get children() {
          return createComponent(For, {
            get each() {
              return release.sections;
            },
            children: (section) => ssr(_tmpl$12, ssrHydrationKey(), escape(section.title), escape(createComponent(For, {
              get each() {
                return section.items;
              },
              children: (item) => createComponent(ReleaseItem, {
                item
              })
            })))
          });
        }
      })));
    }
  })), escape(createComponent(Footer, {})), escape(createComponent(Legal, {})));
}
export {
  Changelog as default,
  id$$
};
