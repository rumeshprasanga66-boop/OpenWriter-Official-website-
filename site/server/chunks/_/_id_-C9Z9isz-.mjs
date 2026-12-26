import { hr as useParams, hn as useI18n, gR as ssr, fg as escape, eO as createComponent, bc as Show, gU as ssrHydrationKey } from "./entry-server.mjs";
import { d as querySessionInfo } from "./common-Nu0zwS-I.mjs";
import { L as Legal } from "./legal-DpueimJr.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./auth.withActor-DqiL5wyX.mjs";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
import "./language-picker-D2B92qTO.mjs";
import "./dropdown-siW1he_u.mjs";
import "./icon-jPXYW3P4.mjs";
var _tmpl$ = ["<main", ' data-page="workspace"><div data-component="workspace-container"><nav data-component="workspace-nav"><nav data-component="nav-desktop"><div data-component="workspace-nav-items"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--></div></nav><nav data-component="nav-mobile"><div data-component="workspace-nav-items"><!--$-->', "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", "<!--/--><!--$-->", '<!--/--></div></nav></nav><div data-component="workspace-content"><div data-component="workspace-main">', "</div><!--$-->", "<!--/--></div></div></main>"];
const id$$ = "src/routes/workspace/[id].tsx?pick=default&pick=$css";
function WorkspaceLayout(props) {
  const params = useParams();
  const i18n = useI18n();
  const userInfo = createAsync(() => querySessionInfo(params.id));
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}`;
    },
    end: true,
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.zen");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/go`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.go");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/usage`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.usage");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/keys`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.apiKeys");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/members`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.members");
    }
  })), escape(createComponent(Show, {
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
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}`;
    },
    end: true,
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.zen");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/go`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.go");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/usage`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.usage");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/keys`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.apiKeys");
    }
  })), escape(createComponent(A, {
    get href() {
      return `/workspace/${params.id}/members`;
    },
    activeClass: "active",
    "data-nav-button": true,
    get children() {
      return i18n.t("workspace.nav.members");
    }
  })), escape(createComponent(Show, {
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
  })), escape(props.children), escape(createComponent(Legal, {})));
}
export {
  WorkspaceLayout as default,
  id$$
};
