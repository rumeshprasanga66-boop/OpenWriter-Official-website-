import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { aP as Billing, aU as Database, aQ as BillingTable, ff as eq } from "./entry-server.mjs";
import { q as queryBillingInfo } from "./common-Nu0zwS-I.mjs";
import { f as formError, a as formErrorReloadAmountMin, b as formErrorReloadTriggerMin } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const reload_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => Billing.reload(), workspaceID), {
    revalidate: queryBillingInfo.key
  });
}, "b4b26ec918494d7ae66ecfa4c32a8c9d10025d1220f792b6a5a65e93df262cbf");
const setReload_action = createServerReference(async (form) => {
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const reloadValue = form.get("reload") === "true";
  const amountStr = form.get("reloadAmount");
  const triggerStr = form.get("reloadTrigger");
  const reloadAmount = amountStr && amountStr.trim() !== "" ? parseInt(amountStr) : null;
  const reloadTrigger = triggerStr && triggerStr.trim() !== "" ? parseInt(triggerStr) : null;
  if (reloadValue) {
    if (reloadAmount === null || reloadAmount < Billing.RELOAD_AMOUNT_MIN) return {
      error: formErrorReloadAmountMin(Billing.RELOAD_AMOUNT_MIN)
    };
    if (reloadTrigger === null || reloadTrigger < Billing.RELOAD_TRIGGER_MIN) return {
      error: formErrorReloadTriggerMin(Billing.RELOAD_TRIGGER_MIN)
    };
  }
  return json(await Database.use((tx) => tx.update(BillingTable).set({
    reload: reloadValue,
    ...reloadAmount !== null ? {
      reloadAmount
    } : {},
    ...reloadTrigger !== null ? {
      reloadTrigger
    } : {},
    ...reloadValue ? {
      reloadError: null,
      timeReloadError: null
    } : {}
  }).where(eq(BillingTable.workspaceID, workspaceID))), {
    revalidate: queryBillingInfo.key
  });
}, "eb5b677d5145abcdffbc61bfb3cd15522bd2849bfcf8eeccbbb956614860a5aa");
export {
  reload_action,
  setReload_action
};
