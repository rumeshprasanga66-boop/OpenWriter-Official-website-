import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { fq as getRequestEvent, ew as action } from "./entry-server.mjs";
import { u as useAuthSession } from "./auth-CM5HiQLR.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const _logout_action = createServerReference(async () => {
  const auth = await useAuthSession();
  const event = getRequestEvent();
  const current = auth.data.current;
  if (current) await auth.update((val) => {
    delete val.account?.[current];
    const first = Object.keys(val.account ?? {})[0];
    val.current = first;
    event.locals.actor = void 0;
    return val;
  });
}, "2a0c76f9130c2621f6a066118c8820240ee6475cf2b01a61df3082c34290e836");
action(_logout_action, "auth.logout");
export {
  _logout_action
};
