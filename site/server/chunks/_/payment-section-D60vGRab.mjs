import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { aP as Billing } from "./entry-server.mjs";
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
const getPaymentsInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return await Billing.payments();
  }, workspaceID);
}, "b5d793c83bf3d968eb8f74ec0416c35494e04234eef719af5302bf6daf669eb0");
const downloadReceipt_action = createServerReference(async (workspaceID, paymentID) => {
  return withActor(() => Billing.generateReceiptUrl({
    paymentID
  }), workspaceID);
}, "f3ef42b5633518a0595040d04baa42bd85a70efa1a2d45ddbc74ea0e1503c0ad");
export {
  downloadReceipt_action,
  getPaymentsInfo_query
};
