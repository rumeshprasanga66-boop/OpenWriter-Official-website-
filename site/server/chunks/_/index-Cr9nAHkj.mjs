import { u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { g as getLastSeenWorkspaceID } from "./common-Nu0zwS-I.mjs";
import { fZ as localeFromRequest, gB as route } from "./entry-server.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "node:process";
import "./pkce.mjs";
import "./auth.withActor-DqiL5wyX.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
async function GET(input) {
  const locale = localeFromRequest(input.request);
  const session = await useAuthSession();
  if (!session.data.current) return redirect("/auth/authorize");
  try {
    const workspaceID = await getLastSeenWorkspaceID();
    return redirect(route(locale, `/workspace/${workspaceID}`));
  } catch {
    return redirect(route(locale, "/"));
  }
}
export {
  GET
};
