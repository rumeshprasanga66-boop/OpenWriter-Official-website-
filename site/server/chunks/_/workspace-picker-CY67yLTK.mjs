import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aU as Database, bl as WorkspaceTable, bk as UserTable, ff as eq, ex as and, fL as isNull, aN as Actor } from "./entry-server.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getWorkspaces_query = createServerReference(async () => {
  return withActor(async () => {
    return Database.use((tx) => tx.select({
      id: WorkspaceTable.id,
      name: WorkspaceTable.name,
      slug: WorkspaceTable.slug
    }).from(UserTable).innerJoin(WorkspaceTable, eq(UserTable.workspaceID, WorkspaceTable.id)).where(and(eq(UserTable.accountID, Actor.account()), isNull(WorkspaceTable.timeDeleted), isNull(UserTable.timeDeleted))));
  });
}, "def39973159c7f0483d8793a822b8dbb10d067e12c65455fcb4608459ba0234f");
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
export {
  createWorkspace_action,
  getWorkspaces_query
};
