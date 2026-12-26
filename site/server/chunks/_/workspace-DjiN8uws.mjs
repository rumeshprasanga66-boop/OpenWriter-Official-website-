import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aN as Actor, bj as User } from "./entry-server.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getUserEmail_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    const actor = Actor.assert("user");
    const email = await User.getAuthEmail(actor.properties.userID);
    return email;
  }, workspaceID);
}, "44e81edfbd76665bfe0657aa7f751d7e73ab8d4a1b00f5b9909ba57ece0cf874");
export {
  getUserEmail_query
};
