import { gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, hr as useParams, hn as useI18n, hv as useSubmission, gS as ssrAttribute, bc as Show, ew as action, eW as createStore, gv as query, aU as Database, bl as WorkspaceTable, ff as eq } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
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
const root = "_root_1mnc1_1";
const styles = {
  root
};
var _tmpl$$1 = ["<div", ' data-slot="value-with-action"><p data-slot="current-value">', '</p><button data-color="primary">', "</button></div>"], _tmpl$2 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="section-content"><div data-slot="setting"><p>', "</p><!--$-->", "<!--/--></div></div></section>"], _tmpl$3 = ["<form", ' method="post" data-slot="create-form"><div data-slot="input-container"><input required data-component="input" name="name" type="text"', '><input type="hidden" name="workspaceID"', '><button type="submit" data-color="primary"', ">", '</button><button type="reset" data-color="ghost">', "</button></div><!--$-->", "<!--/--></form>"], _tmpl$4 = ["<div", ' data-slot="form-error">', "</div>"];
const getWorkspaceInfo_query = createServerReference(async (workspaceID) => {
  return withActor(() => Database.use((tx) => tx.select({
    id: WorkspaceTable.id,
    name: WorkspaceTable.name,
    slug: WorkspaceTable.slug
  }).from(WorkspaceTable).where(eq(WorkspaceTable.id, workspaceID)).then((rows) => rows[0] || null)), workspaceID);
}, "89fca0f6a776577af6363feed3239797e64e49ecf7c2dede983a15ac3f27d175");
const getWorkspaceInfo = query(getWorkspaceInfo_query, "workspace.get");
const updateWorkspace_action = createServerReference(async (form) => {
  const name = form.get("name")?.trim();
  if (!name) return {
    error: formError.workspaceNameRequired
  };
  if (name.length > 255) return {
    error: formError.nameTooLong
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Workspace.update({
    name
  }).then(() => ({
    error: void 0
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: getWorkspaceInfo.key
  });
}, "2169080a218f19953d7fa9eab3ed3f0710ec8749bfeb4829d1800300ec0f1a36");
const updateWorkspace = action(updateWorkspace_action, "workspace.update");
function SettingsSection() {
  const params = useParams();
  const i18n = useI18n();
  const workspaceInfo = createAsync(() => getWorkspaceInfo(params.id));
  const submission = useSubmission(updateWorkspace);
  const [store] = createStore({
    show: false
  });
  return ssr(_tmpl$2, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.settings.title")), escape(i18n.t("workspace.settings.subtitle")), escape(i18n.t("workspace.settings.workspaceName")), escape(createComponent(Show, {
    get when() {
      return !store.show;
    },
    get fallback() {
      return ssr(_tmpl$3, ssrHydrationKey() + ssrAttribute("action", escape(updateWorkspace, true), false), ssrAttribute("placeholder", escape(i18n.t("workspace.settings.workspaceName"), true), false) + ssrAttribute("value", escape(workspaceInfo()?.name ?? i18n.t("workspace.settings.defaultName"), true), false), ssrAttribute("value", escape(params.id, true), false), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.settings.updating")) : escape(i18n.t("workspace.settings.save")), escape(i18n.t("common.cancel")), escape(createComponent(Show, {
        get when() {
          return submission.result && submission.result.error;
        },
        children: (err) => ssr(_tmpl$4, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })));
    },
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey(), escape(workspaceInfo()?.name), escape(i18n.t("workspace.settings.edit")));
    }
  })));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><div data-slot="sections">', "</div></div>"];
const id$$ = "src/routes/workspace/[id]/settings/index.tsx?pick=default&pick=$css";
function index() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(SettingsSection, {})));
}
export {
  index as default,
  id$$
};
