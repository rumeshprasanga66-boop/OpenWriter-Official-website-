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
  return await getLastSeenWorkspaceID().catch(() => {
  });
}, "1c3d1da2c4236fb0a5eb8f5d4b08fbb2026b9515354f5edbeee5e64348cbc10a");
export {
  checkLoggedIn_query
};
