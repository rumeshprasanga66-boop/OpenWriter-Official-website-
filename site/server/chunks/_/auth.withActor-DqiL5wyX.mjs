import { aN as Actor } from "./entry-server.mjs";
import { g as getActor } from "./auth-CM5HiQLR.mjs";
async function withActor(fn, workspace) {
  const actor = await getActor(workspace);
  return Actor.provide(actor.type, actor.properties, fn);
}
export {
  withActor as w
};
