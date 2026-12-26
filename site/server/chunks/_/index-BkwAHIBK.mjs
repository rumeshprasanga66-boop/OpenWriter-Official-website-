import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { g as getLastSeenWorkspaceID } from "./common-Nu0zwS-I.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth.withActor-DqiL5wyX.mjs";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const checkLoggedIn_query = createServerReference(async () => {
  return await getLastSeenWorkspaceID().catch(() => void 0);
}, "2ce91b3e3223afcebef79e386bb9ca6d735e38770a345ca9570ace4526a6ae56");
export {
  checkLoggedIn_query
};
