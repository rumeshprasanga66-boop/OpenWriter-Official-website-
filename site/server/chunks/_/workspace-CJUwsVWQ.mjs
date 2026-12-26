import { hr as useParams, ho as useLanguage, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, hn as useI18n, gS as ssrAttribute, hv as useSubmission, eV as createSignal, aX as For, ew as action, aU as Database, bl as WorkspaceTable, bk as UserTable, ff as eq, ex as and, fL as isNull, aN as Actor, gv as query, fq as getRequestEvent, bj as User } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as IconWorkspaceLogo } from "./icon-jPXYW3P4.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { D as Dropdown, a as DropdownItem } from "./dropdown-siW1he_u.mjs";
import { M as Modal } from "./modal-BwNBoo2q.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import { u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./index-CW0XzkQI.mjs";
import "./U42ECMND-CpGP6a5I.mjs";
import "./pkce.mjs";
var _tmpl$$2 = ["<button", ' data-slot="create-item" type="button">', "</button>"], _tmpl$2$1 = ["<div", ' data-component="workspace-create-modal"><form data-slot="create-form"', ' method="post"><div data-slot="create-input-group"><input data-slot="create-input" type="text" name="workspaceName"', ' required><div data-slot="button-group"><button type="button" data-color="ghost">', '</button><button type="submit" data-color="primary"', ">", "</button></div></div></form></div>"], _tmpl$3 = ["<div", ' data-component="workspace-picker"><!--$-->', "<!--/--><!--$-->", "<!--/--></div>"];
const getWorkspaces_query = createServerReference(async () => {
  return withActor(async () => {
    return Database.use((tx) => tx.select({
      id: WorkspaceTable.id,
      name: WorkspaceTable.name,
      slug: WorkspaceTable.slug
    }).from(UserTable).innerJoin(WorkspaceTable, eq(UserTable.workspaceID, WorkspaceTable.id)).where(and(eq(UserTable.accountID, Actor.account()), isNull(WorkspaceTable.timeDeleted), isNull(UserTable.timeDeleted))));
  });
}, "def39973159c7f0483d8793a822b8dbb10d067e12c65455fcb4608459ba0234f");
const getWorkspaces = query(getWorkspaces_query, "workspaces");
const createWorkspace_action = createServerReference(async (form) => {
  const name = form.get("workspaceName");
  if (name?.trim()) {
    return withActor(async () => {
      const workspaceID = await Workspace.create({
        name: name.trim()
      });
      return redirect(`/workspace/${workspaceID}`);
    });
  }
}, "bc1df2ec882864eb2a672ad900037c23194a72c615a43312585bbc718128a655");
const createWorkspace = action(createWorkspace_action, "createWorkspace");
function WorkspacePicker() {
  const params = useParams();
  const i18n = useI18n();
  const workspaces = createAsync(() => getWorkspaces());
  const submission = useSubmission(createWorkspace);
  const [showForm, setShowForm] = createSignal(false);
  const currentWorkspace = () => {
    const ws = workspaces()?.find((w) => w.id === params.id);
    return ws ? ws.name : i18n.t("workspace.select");
  };
  const handleSelectWorkspace = (workspaceID) => {
    if (workspaceID === params.id) return;
    window.location.href = `/workspace/${workspaceID}`;
  };
  return ssr(_tmpl$3, ssrHydrationKey(), escape(createComponent(Dropdown, {
    get trigger() {
      return currentWorkspace();
    },
    align: "left",
    get children() {
      return [createComponent(For, {
        get each() {
          return workspaces();
        },
        children: (workspace) => createComponent(DropdownItem, {
          get selected() {
            return workspace.id === params.id;
          },
          onClick: () => handleSelectWorkspace(workspace.id),
          get children() {
            return workspace.name || workspace.slug;
          }
        })
      }), ssr(_tmpl$$2, ssrHydrationKey(), escape(i18n.t("workspace.createNew")))];
    }
  })), escape(createComponent(Modal, {
    get open() {
      return showForm();
    },
    onClose: () => setShowForm(false),
    get title() {
      return i18n.t("workspace.modal.title");
    },
    get children() {
      return ssr(_tmpl$2$1, ssrHydrationKey(), ssrAttribute("action", escape(createWorkspace, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.modal.placeholder"), true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("common.creating")) : escape(i18n.t("common.create")));
    }
  })));
}
var _tmpl$$1 = ["<a", ' data-slot="item">', "</a>"], _tmpl$2 = ["<div", ' data-component="user-menu">', "</div>"];
const _logout_action = createServerReference(async () => {
  const auth = await useAuthSession();
  const event = getRequestEvent();
  const current = auth.data.current;
  if (current) await auth.update((val) => {
    delete val.account?.[current];
    const first = Object.keys(val.account ?? {})[0];
    val.current = first;
    event.locals.actor = void 0;
    return val;
  });
}, "2a0c76f9130c2621f6a066118c8820240ee6475cf2b01a61df3082c34290e836");
action(_logout_action, "auth.logout");
function UserMenu(props) {
  const i18n = useI18n();
  const language = useLanguage();
  return ssr(_tmpl$2, ssrHydrationKey(), escape(createComponent(Dropdown, {
    get trigger() {
      return props.email ?? "";
    },
    align: "right",
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey() + ssrAttribute("href", escape(language.route("/auth/logout"), true), false), escape(i18n.t("user.logout")));
    }
  })));
}
var _tmpl$ = ["<main", ' data-page="workspace"><header data-component="workspace-header"><div data-slot="header-brand"><!--$-->', "<!--/--><!--$-->", '<!--/--></div><div data-slot="header-actions">', "</div></header><div>", "</div></main>"];
const id$$ = "src/routes/workspace.tsx?pick=default&pick=$css";
const getUserEmail_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    const actor = Actor.assert("user");
    const email = await User.getAuthEmail(actor.properties.userID);
    return email;
  }, workspaceID);
}, "44e81edfbd76665bfe0657aa7f751d7e73ab8d4a1b00f5b9909ba57ece0cf874");
const getUserEmail = query(getUserEmail_query, "userEmail");
function WorkspaceLayout(props) {
  const params = useParams();
  const language = useLanguage();
  const userEmail = createAsync(() => getUserEmail(params.id));
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(A, {
    get href() {
      return language.route("/");
    },
    "data-component": "site-title",
    get children() {
      return createComponent(IconWorkspaceLogo, {});
    }
  })), escape(createComponent(WorkspacePicker, {})), escape(createComponent(UserMenu, {
    get email() {
      return userEmail();
    }
  })), escape(props.children));
}
export {
  WorkspaceLayout as default,
  id$$
};
