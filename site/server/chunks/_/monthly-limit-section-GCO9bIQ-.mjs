import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aP as Billing } from "./entry-server.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const setMonthlyLimit_action = createServerReference(async (form) => {
  const limit = form.get("limit");
  if (!limit) return {
    error: formError.limitRequired
  };
  const numericLimit = parseInt(limit);
  if (numericLimit < 0) return {
    error: formError.monthlyLimitInvalid
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Billing.setMonthlyLimit(numericLimit).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "57febdb66fa462161adef94258b3557858a7bcae013f15c2b7de85d2094182d9");
export {
  setMonthlyLimit_action
};
