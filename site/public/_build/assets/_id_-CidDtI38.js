import { a6 as useI18n, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, a2 as template, S as Show } from "./i18n-DybgTfgx.js";
import { d as querySessionInfo } from "./common-DFiIm3RU.js";
import { L as Legal } from "./legal-DdwOx0By.js";
import { p as useParams } from "./query-BzeN8g1a.js";
import { c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { A } from "./components-UdgiSx56.js";
import "./action-CqPuzXS5.js";
import "./language-picker-gzo85X_t.js";
import "./dropdown-C7nMt3Om.js";
import "./icon-DaAPixBy.js";
var _tmpl$ = /* @__PURE__ */ template(`<main data-page=workspace><div data-component=workspace-container><nav data-component=workspace-nav><nav data-component=nav-desktop><div data-component=workspace-nav-items><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/></div></nav><nav data-component=nav-mobile><div data-component=workspace-nav-items><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/><!$><!/></div></nav></nav><div data-component=workspace-content><div data-component=workspace-main></div><!$><!/>`);
function WorkspaceLayout(props) {
  const params = useParams();
  const i18n = useI18n();
  const userInfo = createAsync(() => querySessionInfo(params.id));
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, [_el$7, _co$] = getNextMarker(_el$6.nextSibling), _el$8 = _el$7.nextSibling, [_el$9, _co$2] = getNextMarker(_el$8.nextSibling), _el$0 = _el$9.nextSibling, [_el$1, _co$3] = getNextMarker(_el$0.nextSibling), _el$10 = _el$1.nextSibling, [_el$11, _co$4] = getNextMarker(_el$10.nextSibling), _el$12 = _el$11.nextSibling, [_el$13, _co$5] = getNextMarker(_el$12.nextSibling), _el$14 = _el$13.nextSibling, [_el$15, _co$6] = getNextMarker(_el$14.nextSibling), _el$16 = _el$4.nextSibling, _el$17 = _el$16.firstChild, _el$18 = _el$17.firstChild, [_el$19, _co$7] = getNextMarker(_el$18.nextSibling), _el$20 = _el$19.nextSibling, [_el$21, _co$8] = getNextMarker(_el$20.nextSibling), _el$22 = _el$21.nextSibling, [_el$23, _co$9] = getNextMarker(_el$22.nextSibling), _el$24 = _el$23.nextSibling, [_el$25, _co$0] = getNextMarker(_el$24.nextSibling), _el$26 = _el$25.nextSibling, [_el$27, _co$1] = getNextMarker(_el$26.nextSibling), _el$28 = _el$27.nextSibling, [_el$29, _co$10] = getNextMarker(_el$28.nextSibling), _el$30 = _el$3.nextSibling, _el$31 = _el$30.firstChild, _el$32 = _el$31.nextSibling, [_el$33, _co$11] = getNextMarker(_el$32.nextSibling);
    insert(_el$5, createComponent(A, {
      get href() {
        return `/workspace/${params.id}`;
      },
      end: true,
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.zen");
      }
    }), _el$7, _co$);
    insert(_el$5, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/go`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.go");
      }
    }), _el$9, _co$2);
    insert(_el$5, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/usage`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.usage");
      }
    }), _el$1, _co$3);
    insert(_el$5, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/keys`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.apiKeys");
      }
    }), _el$11, _co$4);
    insert(_el$5, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/members`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.members");
      }
    }), _el$13, _co$5);
    insert(_el$5, createComponent(Show, {
      get when() {
        return userInfo()?.isAdmin;
      },
      get children() {
        return [createComponent(A, {
          get href() {
            return `/workspace/${params.id}/billing`;
          },
          activeClass: "active",
          "data-nav-button": true,
          get children() {
            return i18n.t("workspace.nav.billing");
          }
        }), createComponent(A, {
          get href() {
            return `/workspace/${params.id}/settings`;
          },
          activeClass: "active",
          "data-nav-button": true,
          get children() {
            return i18n.t("workspace.nav.settings");
          }
        })];
      }
    }), _el$15, _co$6);
    insert(_el$17, createComponent(A, {
      get href() {
        return `/workspace/${params.id}`;
      },
      end: true,
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.zen");
      }
    }), _el$19, _co$7);
    insert(_el$17, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/go`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.go");
      }
    }), _el$21, _co$8);
    insert(_el$17, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/usage`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.usage");
      }
    }), _el$23, _co$9);
    insert(_el$17, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/keys`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.apiKeys");
      }
    }), _el$25, _co$0);
    insert(_el$17, createComponent(A, {
      get href() {
        return `/workspace/${params.id}/members`;
      },
      activeClass: "active",
      "data-nav-button": true,
      get children() {
        return i18n.t("workspace.nav.members");
      }
    }), _el$27, _co$1);
    insert(_el$17, createComponent(Show, {
      get when() {
        return userInfo()?.isAdmin;
      },
      get children() {
        return [createComponent(A, {
          get href() {
            return `/workspace/${params.id}/billing`;
          },
          activeClass: "active",
          "data-nav-button": true,
          get children() {
            return i18n.t("workspace.nav.billing");
          }
        }), createComponent(A, {
          get href() {
            return `/workspace/${params.id}/settings`;
          },
          activeClass: "active",
          "data-nav-button": true,
          get children() {
            return i18n.t("workspace.nav.settings");
          }
        })];
      }
    }), _el$29, _co$10);
    insert(_el$31, () => props.children);
    insert(_el$30, createComponent(Legal, {}), _el$33, _co$11);
    return _el$;
  })();
}
export {
  WorkspaceLayout as default
};
