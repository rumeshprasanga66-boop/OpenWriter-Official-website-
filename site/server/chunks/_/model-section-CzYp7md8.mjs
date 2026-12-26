import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { M as Model, Z as ZenData } from "./model-C7w6Gsju.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { f as formError } from "./form-error-DkPInooP.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import { gv as query } from "./entry-server.mjs";
import "./auth-CM5HiQLR.mjs";
import "node:process";
import "./pkce.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const getModelsInfo_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return {
      all: Object.entries(ZenData.list("full").models).filter(([id, _model]) => !["claude-3-5-haiku"].includes(id)).filter(([id, _model]) => !id.startsWith("alpha-")).filter(([id, _model]) => !id.endsWith(":global")).sort(([idA, modelA], [idB, modelB]) => {
        const priority = ["big-pickle", "claude", "gpt", "gemini", "deepseek", "glm", "kimi", "qwen", "grok", "minimax", "mimo"];
        const getPriority = (id) => {
          const index = priority.findIndex((p) => id.startsWith(p));
          return index === -1 ? Infinity : index;
        };
        const pA = getPriority(idA);
        const pB = getPriority(idB);
        if (pA !== pB) return pA - pB;
        const modelAName = Array.isArray(modelA) ? modelA[0].name : modelA.name;
        const modelBName = Array.isArray(modelB) ? modelB[0].name : modelB.name;
        return modelAName.localeCompare(modelBName);
      }).map(([id, model]) => ({
        id,
        name: Array.isArray(model) ? model[0].name : model.name
      })),
      disabled: await Model.listDisabled()
    };
  }, workspaceID);
}, "786c969e9459e8d6f87aa7b8a7833d844de0856f9288968b33768b50c323944a");
const getModelsInfo = query(getModelsInfo_query, "model.info");
const updateModel_action = createServerReference(async (form) => {
  const model = form.get("model");
  if (!model) return {
    error: formError.modelRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const enabled = form.get("enabled") === "true";
  return json(withActor(async () => {
    if (enabled) {
      await Model.disable({
        model
      });
    } else {
      await Model.enable({
        model
      });
    }
  }, workspaceID), {
    revalidate: getModelsInfo.key
  });
}, "4b7d31148763b00094d17445f59208709dd7602a303282f08ad12a9a3c4d0a7b");
export {
  getModelsInfo_query,
  updateModel_action
};
