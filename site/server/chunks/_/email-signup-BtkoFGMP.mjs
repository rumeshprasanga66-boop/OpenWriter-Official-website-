import { hv as useSubmission, hn as useI18n, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, bc as Show, gS as ssrAttribute, ew as action, bb as Resource } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
var _tmpl$ = ["<div", ' style="color:#03B000;margin-top:24px;">', "</div>"], _tmpl$2 = ["<div", ' style="color:#FF408F;margin-top:24px;">', "</div>"], _tmpl$3 = ["<section", ' data-component="email"><div data-slot="section-title"><h3>', "</h3><p>", '</p></div><form data-slot="form"', ' method="post"><input type="email" name="email"', ' required><button type="submit"', ">", "</button></form><!--$-->", "<!--/--><!--$-->", "<!--/--></section>"];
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
const emailSignup = action(emailSignup_action);
function EmailSignup() {
  const submission = useSubmission(emailSignup);
  const i18n = useI18n();
  return ssr(_tmpl$3, ssrHydrationKey(), escape(i18n.t("email.title")), escape(i18n.t("email.subtitle")), ssrAttribute("action", escape(emailSignup, true), false), ssrAttribute("placeholder", escape(i18n.t("email.placeholder"), true), false), ssrAttribute("disabled", submission.pending, true), escape(i18n.t("email.subscribe")), escape(createComponent(Show, {
    get when() {
      return submission.result;
    },
    get children() {
      return ssr(_tmpl$, ssrHydrationKey(), escape(i18n.t("email.success")));
    }
  })), escape(createComponent(Show, {
    get when() {
      return submission.error;
    },
    get children() {
      return ssr(_tmpl$2, ssrHydrationKey(), escape(submission.error));
    }
  })));
}
export {
  EmailSignup as E
};
