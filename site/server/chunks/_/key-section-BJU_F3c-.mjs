import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { gv as query, a_ as Key, aN as Actor } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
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
const listKeys_query = createServerReference(async (workspaceID) => {
  return withActor(() => Key.list(), workspaceID);
}, "c22cd964237ba79f2f9b95faa2a14b804f870d1bab49279463379cc6a0fd0c85");
const listKeys = query(listKeys_query, "key.list");
export {
  createKey_action,
  listKeys_query,
  removeKey_action
};
