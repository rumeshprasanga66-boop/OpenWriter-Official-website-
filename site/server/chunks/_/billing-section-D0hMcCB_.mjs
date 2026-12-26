import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aP as Billing } from "./entry-server.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
const createSessionUrl_action = createServerReference(async (workspaceID, returnUrl) => {
  return json(await withActor(() => Billing.generateSessionUrl({
    returnUrl
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message,
    data: void 0
  })), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "785bbfc6c63270d057f771b7310b8857f4684fba4d952a56c87503e436f0a622");
export {
  createSessionUrl_action
};
