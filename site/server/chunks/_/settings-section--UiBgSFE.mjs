import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { gv as query, aU as Database, bl as WorkspaceTable, ff as eq } from "./entry-server.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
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
export {
  getWorkspaceInfo_query,
  updateWorkspace_action
};
