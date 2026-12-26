import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { bb as Resource } from "./entry-server.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
const emailSignup_action = createServerReference(async (formData) => {
  const emailAddress = formData.get("email");
  const listId = "8b9bb82c-9d5f-11f0-975f-0df6fd1e4945";
  const response = await fetch(`https://api.emailoctopus.com/lists/${listId}/contacts`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${Resource.EMAILOCTOPUS_API_KEY.value}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email_address: emailAddress
    })
  });
  console.log(response);
  return true;
}, "d3e26c2f757f53fdadf866109eba49591c88192dfcd80779c71a8b5ea84335b9");
export {
  emailSignup_action
};
