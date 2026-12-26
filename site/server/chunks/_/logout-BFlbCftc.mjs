import { u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import { r as redirect } from "./response-BxH_sred.mjs";
import "./server-fns-runtime-B1yRqhZT.mjs";
import "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./pkce.mjs";
async function GET(event) {
  const auth = await useAuthSession();
  const current = auth.data.current;
  if (current) await auth.update((val) => {
    delete val.account?.[current];
    const first = Object.keys(val.account ?? {})[0];
    val.current = first;
    event.locals.actor = void 0;
    return val;
  });
  return redirect("/zen");
}
export {
  GET
};
