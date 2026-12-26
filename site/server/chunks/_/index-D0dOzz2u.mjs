import { gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, hr as useParams, hn as useI18n, hv as useSubmission, aX as For, eV as createSignal, bc as Show, gS as ssrAttribute, ew as action, eW as createStore, a_ as Key, aN as Actor, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { e as IconCheck, i as IconCopy } from "./icon-jPXYW3P4.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { l as localizeError, f as formError } from "./form-error-DkPInooP.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
const root = "_root_gwojo_1";
const styles = {
  root
};
var _tmpl$$1 = ["<form", ' method="post" data-slot="create-form"><div data-slot="input-container"><input data-component="input" name="name" type="text"', "><!--$-->", '<!--/--></div><input type="hidden" name="workspaceID"', '><div data-slot="form-actions"><button type="reset" data-color="ghost">', '</button><button type="submit" data-color="primary"', ">", "</button></div></form>"], _tmpl$2 = ["<table", ' data-slot="api-keys-table-element"><thead><tr><th>', "</th><th>", "</th><th>", "</th><th></th></tr></thead><tbody>", "</tbody></table>"], _tmpl$3 = ["<section", '><div data-slot="section-title"><h2>', '</h2><div data-slot="title-row"><p>', '</p><button data-color="primary">', "</button></div></div><!--$-->", '<!--/--><div data-slot="api-keys-table">', "</div></section>"], _tmpl$4 = ["<div", ' data-slot="form-error">', "</div>"], _tmpl$5 = ["<div", ' data-component="empty-state"><p>', "</p></div>"], _tmpl$6 = ["<button", ' data-color="ghost"', "><span>", "</span><!--$-->", "<!--/--></button>"], _tmpl$7 = ["<tr", '><td data-slot="key-name">', '</td><td data-slot="key-value">', '</td><td data-slot="key-user-email">', '</td><td data-slot="key-actions"><form', ' method="post"><input type="hidden" name="id"', '><input type="hidden" name="workspaceID"', '><button data-color="ghost">', "</button></form></td></tr>"], _tmpl$8 = ["<span", ">", "</span>"];
const removeKey_action = createServerReference(async (form) => {
  const id = form.get("id");
  if (!id) return {
    error: formError.idRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Key.remove({
    id
  }), workspaceID), {
    revalidate: listKeys.key
  });
}, "48baebd35f970b8dc3a658e6f9cc953efd731a7f8a6376012c9bc1802cec787d");
const removeKey = action(removeKey_action, "key.remove");
const createKey_action = createServerReference(async (form) => {
  const name = form.get("name")?.trim();
  if (!name) return {
    error: formError.nameRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Key.create({
    userID: Actor.assert("user").properties.userID,
    name
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listKeys.key
  });
}, "444825072757feb3b2ec98a3260e2c32488cb05899076c0afb36b9eb5142bc62");
const createKey = action(createKey_action, "key.create");
const listKeys_query = createServerReference(async (workspaceID) => {
  return withActor(() => Key.list(), workspaceID);
}, "c22cd964237ba79f2f9b95faa2a14b804f870d1bab49279463379cc6a0fd0c85");
const listKeys = query(listKeys_query, "key.list");
function KeySection() {
  const params = useParams();
  const i18n = useI18n();
  const keys = createAsync(() => listKeys(params.id));
  const submission = useSubmission(createKey);
  const [store] = createStore({
    show: false
  });
  return ssr(_tmpl$3, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.keys.title")), escape(i18n.t("workspace.keys.subtitle")), escape(i18n.t("workspace.keys.create")), escape(createComponent(Show, {
    get when() {
      return store.show;
    },
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey() + ssrAttribute("action", escape(createKey, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.keys.placeholder"), true), false), escape(createComponent(Show, {
        get when() {
          return submission.result && submission.result.error;
        },
        children: (err) => ssr(_tmpl$4, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })), ssrAttribute("value", escape(params.id, true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("common.creating")) : escape(i18n.t("common.create")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return keys()?.length;
    },
    get fallback() {
      return ssr(_tmpl$5, ssrHydrationKey(), escape(i18n.t("workspace.keys.empty")));
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey(), escape(i18n.t("workspace.keys.table.name")), escape(i18n.t("workspace.keys.table.key")), escape(i18n.t("workspace.keys.table.createdBy")), escape(createComponent(For, {
        get each() {
          return keys();
        },
        children: (key) => {
          const [copied, setCopied] = createSignal(false);
          return ssr(_tmpl$7, ssrHydrationKey(), escape(key.name), escape(createComponent(Show, {
            get when() {
              return key.key;
            },
            get fallback() {
              return ssr(_tmpl$8, ssrHydrationKey(), escape(key.keyDisplay));
            },
            get children() {
              return ssr(_tmpl$6, ssrHydrationKey(), ssrAttribute("disabled", copied(), true) + ssrAttribute("title", escape(i18n.t("workspace.keys.copyApiKey"), true), false), escape(key.keyDisplay), escape(createComponent(Show, {
                get when() {
                  return copied();
                },
                get fallback() {
                  return createComponent(IconCopy, {
                    style: {
                      width: "14px",
                      height: "14px"
                    }
                  });
                },
                get children() {
                  return createComponent(IconCheck, {
                    style: {
                      width: "14px",
                      height: "14px"
                    }
                  });
                }
              })));
            }
          })), escape(key.email), ssrAttribute("action", escape(removeKey, true), false), ssrAttribute("value", escape(key.id, true), false), ssrAttribute("value", escape(params.id, true), false), escape(i18n.t("workspace.keys.delete")));
        }
      })));
    }
  })));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><div data-slot="sections">', "</div></div>"];
const id$$ = "src/routes/workspace/[id]/keys/index.tsx?pick=default&pick=$css";
function index() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(KeySection, {})));
}
export {
  index as default,
  id$$
};
