import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aP as Billing, a_ as Key } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const getUsageInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return await Billing.usages();
  }, workspaceID);
}, "6262ba54bff26cd7ec162f93db420e0d19df9cd94b2233dfe3b6b24c3f990388");
const listKeys_query = createServerReference(async (workspaceID) => {
  return withActor(() => Key.list(), workspaceID);
}, "def2ab20a296ef06465b1c3cf86da4ea983c0696e7a5708b9468aaed85083d6b");
export {
  getUsageInfo_query,
  listKeys_query
};
