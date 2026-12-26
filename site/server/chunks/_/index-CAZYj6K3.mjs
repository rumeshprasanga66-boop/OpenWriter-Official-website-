import { gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, hr as useParams, hn as useI18n, ho as useLanguage, hv as useSubmission, aX as For, bc as Show, gS as ssrAttribute, ew as action, eW as createStore, eV as createSignal, bj as User, gv as query, aN as Actor } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { D as Dropdown } from "./dropdown-siW1he_u.mjs";
import { l as localizeError, f as formError } from "./form-error-DkPInooP.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { j as json } from "./response-BxH_sred.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./icon-jPXYW3P4.mjs";
const root = "_root_jntnv_1";
const styles = {
  root
};
var _tmpl$$2 = ["<button", ' data-slot="role-item"', ' type="button"><div><strong>', "</strong><p>", "</p></div></button>"];
function RoleDropdown(props) {
  const [open, setOpen] = createSignal(false);
  const selected = () => props.options.find((option) => option.value === props.value)?.label ?? props.value;
  return createComponent(Dropdown, {
    get trigger() {
      return selected();
    },
    get open() {
      return open();
    },
    onOpenChange: setOpen,
    "class": "role-dropdown",
    get children() {
      return props.options.map((option) => ssr(_tmpl$$2, ssrHydrationKey(), ssrAttribute("data-selected", escape(props.value, true) === escape(option.value, true), false), escape(option.label), escape(option.description)));
    }
  });
}
var _tmpl$$1 = ["<input", ' data-component="input" type="number"', ' min="0">'], _tmpl$2 = ["<button", ' type="button" data-color="ghost">', "</button>"], _tmpl$3 = ["<form", ' method="post" data-slot="inline-edit-form"><input type="hidden" name="id"', '><input type="hidden" name="workspaceID"', '><input type="hidden" name="role"', '><input type="hidden" name="limit"', '><button type="submit" data-color="ghost"', ">", "</button><!--$-->", "<!--/--></form>"], _tmpl$4 = ["<td", ' data-slot="member-actions">', "</td>"], _tmpl$5 = ["<tr", '><td data-slot="member-email">', '</td><td data-slot="member-role">', '</td><td data-slot="member-usage">', '</td><td data-slot="member-joined">', "</td><!--$-->", "<!--/--></tr>"], _tmpl$6 = ["<span", ">", "</span>"], _tmpl$7 = ["<button", ' data-color="ghost">', "</button>"], _tmpl$8 = ["<form", ' method="post"><input type="hidden" name="id"', '><input type="hidden" name="workspaceID"', '><button data-color="ghost">', "</button></form>"], _tmpl$9 = ["<button", ' data-color="primary">', "</button>"], _tmpl$0 = ["<form", ' method="post" data-slot="create-form"><div data-slot="input-row"><div data-slot="input-field"><p>', '</p><input data-component="input" name="email" type="text"', '></div><div data-slot="input-field"><p>', "</p><!--$-->", '<!--/--></div><div data-slot="input-field"><p>', '</p><input data-component="input" name="limit" type="number"', ' min="0"></div></div><!--$-->', '<!--/--><input type="hidden" name="role"', '><input type="hidden" name="workspaceID"', '><div data-slot="form-actions"><button type="reset" data-color="ghost">', '</button><button type="submit" data-color="primary"', ">", "</button></div></form>"], _tmpl$1 = ["<th", "></th>"], _tmpl$10 = ["<section", '><div data-slot="section-title"><h2>', '</h2><div data-slot="title-row"><p>', "</p><!--$-->", '<!--/--></div></div><div data-slot="beta-notice"><!--$-->', "<!--/--> <a", ' target="_blank" rel="noopener noreferrer">', "</a>.</div><!--$-->", '<!--/--><div data-slot="members-table"><table data-slot="members-table-element"><thead><tr><th>', "</th><th>", "</th><th>", "</th><th></th><!--$-->", "<!--/--></tr></thead><tbody>", "</tbody></table></div></section>"], _tmpl$11 = ["<div", ' data-slot="form-error">', "</div>"];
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
const inviteMember = action(inviteMember_action, "member.create");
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
const removeMember = action(removeMember_action, "member.remove");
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
const updateMember = action(updateMember_action, "member.update");
function MemberRow(props) {
  const i18n = useI18n();
  const submission = useSubmission(updateMember);
  const isCurrentUser = () => props.actorID === props.member.id;
  const isAdmin = () => props.actorRole === "admin";
  const [store, setStore] = createStore({
    editing: false,
    selectedRole: props.member.role,
    limit: ""
  });
  function getUsageDisplay() {
    const currentUsage = (() => {
      const dateLastUsed = props.member.timeMonthlyUsageUpdated;
      if (!dateLastUsed) return 0;
      const current = (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, {
        year: "numeric",
        month: "long",
        timeZone: "UTC"
      });
      const lastUsed = dateLastUsed.toLocaleDateString(void 0, {
        year: "numeric",
        month: "long",
        timeZone: "UTC"
      });
      return current === lastUsed ? props.member.monthlyUsage ?? 0 : 0;
    })();
    const limit = props.member.monthlyLimit ? `$${props.member.monthlyLimit}` : i18n.t("workspace.members.noLimitLowercase");
    return `$${(currentUsage / 1e8).toFixed(2)} / ${limit}`;
  }
  const roleLabel = (value) => props.roleOptions.find((option) => option.value === value)?.label ?? value;
  return ssr(_tmpl$5, ssrHydrationKey(), escape(props.member.authEmail ?? props.member.email), escape(createComponent(Show, {
    get when() {
      return store.editing && !isCurrentUser();
    },
    get fallback() {
      return ssr(_tmpl$6, ssrHydrationKey(), escape(roleLabel(props.member.role)));
    },
    get children() {
      return createComponent(RoleDropdown, {
        get value() {
          return store.selectedRole;
        },
        get options() {
          return props.roleOptions;
        },
        onChange: (value) => setStore("selectedRole", value)
      });
    }
  })), escape(createComponent(Show, {
    get when() {
      return store.editing;
    },
    get fallback() {
      return ssr(_tmpl$6, ssrHydrationKey(), escape(getUsageDisplay()));
    },
    get children() {
      return ssr(_tmpl$$1, ssrHydrationKey(), ssrAttribute("value", escape(store.limit, true), false) + ssrAttribute("placeholder", escape(i18n.t("workspace.members.noLimit"), true), false));
    }
  })), props.member.timeSeen ? "" : escape(i18n.t("workspace.members.invited")), escape(createComponent(Show, {
    get when() {
      return isAdmin();
    },
    get children() {
      return ssr(_tmpl$4, ssrHydrationKey(), escape(createComponent(Show, {
        get when() {
          return store.editing;
        },
        get fallback() {
          return [ssr(_tmpl$7, ssrHydrationKey(), escape(i18n.t("workspace.members.edit"))), createComponent(Show, {
            get when() {
              return !isCurrentUser();
            },
            get children() {
              return ssr(_tmpl$8, ssrHydrationKey() + ssrAttribute("action", escape(removeMember, true), false), ssrAttribute("value", escape(props.member.id, true), false), ssrAttribute("value", escape(props.workspaceID, true), false), escape(i18n.t("workspace.members.delete")));
            }
          })];
        },
        get children() {
          return ssr(_tmpl$3, ssrHydrationKey() + ssrAttribute("action", escape(updateMember, true), false), ssrAttribute("value", escape(props.member.id, true), false), ssrAttribute("value", escape(props.workspaceID, true), false), ssrAttribute("value", escape(store.selectedRole, true), false), ssrAttribute("value", escape(store.limit, true), false), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.members.saving")) : escape(i18n.t("workspace.members.save")), escape(createComponent(Show, {
            get when() {
              return !submission.pending;
            },
            get children() {
              return ssr(_tmpl$2, ssrHydrationKey(), escape(i18n.t("common.cancel")));
            }
          })));
        }
      })));
    }
  })));
}
function MemberSection() {
  const params = useParams();
  const i18n = useI18n();
  const language = useLanguage();
  const data = createAsync(() => listMembers(params.id));
  const submission = useSubmission(inviteMember);
  const [store, setStore] = createStore({
    show: false,
    selectedRole: "member",
    limit: ""
  });
  const roleOptions = [{
    value: "admin",
    label: i18n.t("workspace.members.role.admin"),
    description: i18n.t("workspace.members.role.adminDescription")
  }, {
    value: "member",
    label: i18n.t("workspace.members.role.member"),
    description: i18n.t("workspace.members.role.memberDescription")
  }];
  return ssr(_tmpl$10, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.members.title")), escape(i18n.t("workspace.members.subtitle")), escape(createComponent(Show, {
    get when() {
      return data()?.actorRole === "admin";
    },
    get children() {
      return ssr(_tmpl$9, ssrHydrationKey(), escape(i18n.t("workspace.members.invite")));
    }
  })), escape(i18n.t("workspace.members.beta.beforeLink")), ssrAttribute("href", escape(language.route("/docs/zen/#for-teams"), true), false), escape(i18n.t("common.learnMore")), escape(createComponent(Show, {
    get when() {
      return store.show;
    },
    get children() {
      return ssr(_tmpl$0, ssrHydrationKey() + ssrAttribute("action", escape(inviteMember, true), false), escape(i18n.t("workspace.members.form.invitee")), ssrAttribute("placeholder", escape(i18n.t("workspace.members.form.emailPlaceholder"), true), false), escape(i18n.t("workspace.members.form.role")), escape(createComponent(RoleDropdown, {
        get value() {
          return store.selectedRole;
        },
        options: roleOptions,
        onChange: (value) => setStore("selectedRole", value)
      })), escape(i18n.t("workspace.members.form.monthlyLimit")), ssrAttribute("placeholder", escape(i18n.t("workspace.members.noLimit"), true), false) + ssrAttribute("value", escape(store.limit, true), false), escape(createComponent(Show, {
        get when() {
          return submission.result && submission.result.error;
        },
        children: (err) => ssr(_tmpl$11, ssrHydrationKey(), escape(localizeError(i18n.t, err())))
      })), ssrAttribute("value", escape(store.selectedRole, true), false), ssrAttribute("value", escape(params.id, true), false), escape(i18n.t("common.cancel")), ssrAttribute("disabled", submission.pending, true), submission.pending ? escape(i18n.t("workspace.members.inviting")) : escape(i18n.t("workspace.members.invite")));
    }
  })), escape(i18n.t("workspace.members.table.email")), escape(i18n.t("workspace.members.table.role")), escape(i18n.t("workspace.members.table.monthLimit")), escape(createComponent(Show, {
    get when() {
      return data()?.actorRole === "admin";
    },
    get children() {
      return ssr(_tmpl$1, ssrHydrationKey());
    }
  })), escape(createComponent(Show, {
    get when() {
      return data() && data().members.length > 0;
    },
    get children() {
      return createComponent(For, {
        get each() {
          return data().members;
        },
        children: (member) => createComponent(MemberRow, {
          member,
          get workspaceID() {
            return params.id;
          },
          get actorID() {
            return data().actorID;
          },
          get actorRole() {
            return data().actorRole;
          },
          roleOptions
        })
      });
    }
  })));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><div data-slot="sections">', "</div></div>"];
const id$$ = "src/routes/workspace/[id]/members/index.tsx?pick=default&pick=$css";
function index() {
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(MemberSection, {})));
}
export {
  index as default,
  id$$
};
