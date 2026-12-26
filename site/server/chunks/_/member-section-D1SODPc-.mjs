import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { gv as query, aN as Actor, bj as User } from "./entry-server.mjs";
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
const listMembers_query = createServerReference(async (workspaceID) => {
  return withActor(async () => {
    return {
      members: await User.list(),
      actorID: Actor.userID(),
      actorRole: Actor.userRole()
    };
  }, workspaceID);
}, "238bd08a08e4b7e03c45eee5bd193feef389fd43f31c79b27d4e9299fa021ff6");
const listMembers = query(listMembers_query, "member.list");
const inviteMember_action = createServerReference(async (form) => {
  const email = form.get("email")?.trim();
  if (!email) return {
    error: formError.emailRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const role = form.get("role");
  if (!role) return {
    error: formError.roleRequired
  };
  const limit = form.get("limit");
  const monthlyLimit = limit && limit.trim() !== "" ? parseInt(limit) : null;
  if (monthlyLimit !== null && monthlyLimit < 0) return {
    error: formError.monthlyLimitInvalid
  };
  return json(await withActor(() => User.invite({
    email,
    role,
    monthlyLimit
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listMembers.key
  });
}, "d3fbc34cfa4f4070cfcf568f4207dc9fc2cc9ed494d3dda68891f34e6572179a");
const removeMember_action = createServerReference(async (form) => {
  const id = form.get("id");
  if (!id) return {
    error: formError.idRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  return json(await withActor(() => User.remove(id).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listMembers.key
  });
}, "a19e2343af7001ca3065299ec020eb4448c7d39e53545fe5cd286c340b86ac6a");
const updateMember_action = createServerReference(async (form) => {
  const id = form.get("id");
  if (!id) return {
    error: formError.idRequired
  };
  const workspaceID = form.get("workspaceID");
  if (!workspaceID) return {
    error: formError.workspaceRequired
  };
  const role = form.get("role");
  if (!role) return {
    error: formError.roleRequired
  };
  const limit = form.get("limit");
  const monthlyLimit = limit && limit.trim() !== "" ? parseInt(limit) : null;
  if (monthlyLimit !== null && monthlyLimit < 0) return {
    error: formError.monthlyLimitInvalid
  };
  return json(await withActor(() => User.update({
    id,
    role,
    monthlyLimit
  }).then((data) => ({
    error: void 0,
    data
  })).catch((e) => ({
    error: e.message
  })), workspaceID), {
    revalidate: listMembers.key
  });
}, "7046337fae782045ac9e3b2f00d1728e5715fa8f7b79741f3c432a7af3eedbd1");
export {
  inviteMember_action,
  listMembers_query,
  removeMember_action,
  updateMember_action
};
