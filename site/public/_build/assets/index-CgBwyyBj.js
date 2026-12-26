import { t as delegateEvents, q as createSignal, i as createComponent, C as memo, v as getNextElement, z as insert, n as createRenderEffect, T as setAttribute, Q as runHydrationEvents, a2 as template, a6 as useI18n, a7 as useLanguage, r as createStore, l as createEffect, w as getNextMarker, S as Show, a4 as use, U as setProperty, F as For, h as className } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { D as Dropdown } from "./dropdown-C7nMt3Om.js";
import { l as localizeError } from "./form-error-thufwPMD.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
import { a as action, c as useSubmission } from "./action-CqPuzXS5.js";
import "./icon-DaAPixBy.js";
const root = "_root_jntnv_1";
const styles = {
  root
};
var _tmpl$$2 = /* @__PURE__ */ template(`<button data-slot=role-item type=button><div><strong></strong><p>`);
function RoleDropdown(props) {
  const [open, setOpen] = createSignal(false);
  const selected = () => props.options.find((option) => option.value === props.value)?.label ?? props.value;
  const handleSelect = (value) => {
    props.onChange(value);
    setOpen(false);
  };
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
      return memo(() => props.options.map((option) => (() => {
        var _el$ = getNextElement(_tmpl$$2), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling;
        _el$.$$click = () => handleSelect(option.value);
        insert(_el$3, () => option.label);
        insert(_el$4, () => option.description);
        createRenderEffect(() => setAttribute(_el$, "data-selected", props.value === option.value));
        runHydrationEvents();
        return _el$;
      })()));
    }
  });
}
delegateEvents(["click"]);
var _tmpl$$1 = /* @__PURE__ */ template(`<input data-component=input type=number min=0>`), _tmpl$2 = /* @__PURE__ */ template(`<button type=button data-color=ghost>`), _tmpl$3 = /* @__PURE__ */ template(`<form method=post data-slot=inline-edit-form><input type=hidden name=id><input type=hidden name=workspaceID><input type=hidden name=role><input type=hidden name=limit><button type=submit data-color=ghost></button><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<td data-slot=member-actions>`), _tmpl$5 = /* @__PURE__ */ template(`<tr><td data-slot=member-email></td><td data-slot=member-role></td><td data-slot=member-usage></td><td data-slot=member-joined></td><!$><!/>`), _tmpl$6 = /* @__PURE__ */ template(`<span>`), _tmpl$7 = /* @__PURE__ */ template(`<button data-color=ghost>`), _tmpl$8 = /* @__PURE__ */ template(`<form method=post><input type=hidden name=id><input type=hidden name=workspaceID><button data-color=ghost>`), _tmpl$9 = /* @__PURE__ */ template(`<button data-color=primary>`), _tmpl$0 = /* @__PURE__ */ template(`<form method=post data-slot=create-form><div data-slot=input-row><div data-slot=input-field><p></p><input data-component=input name=email type=text></div><div data-slot=input-field><p></p><!$><!/></div><div data-slot=input-field><p></p><input data-component=input name=limit type=number min=0></div></div><!$><!/><input type=hidden name=role><input type=hidden name=workspaceID><div data-slot=form-actions><button type=reset data-color=ghost></button><button type=submit data-color=primary>`), _tmpl$1 = /* @__PURE__ */ template(`<th>`), _tmpl$10 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><div data-slot=title-row><p></p><!$><!/></div></div><div data-slot=beta-notice><!$><!/> <a target=_blank rel="noopener noreferrer"></a>.</div><!$><!/><div data-slot=members-table><table data-slot=members-table-element><thead><tr><th></th><th></th><th></th><th></th><!$><!/></tr></thead><tbody>`), _tmpl$11 = /* @__PURE__ */ template(`<div data-slot=form-error>`);
const listMembers_query = createServerReference("238bd08a08e4b7e03c45eee5bd193feef389fd43f31c79b27d4e9299fa021ff6");
const listMembers = query(listMembers_query, "member.list");
const inviteMember_action = createServerReference("d3fbc34cfa4f4070cfcf568f4207dc9fc2cc9ed494d3dda68891f34e6572179a");
const inviteMember = action(inviteMember_action, "member.create");
const removeMember_action = createServerReference("a19e2343af7001ca3065299ec020eb4448c7d39e53545fe5cd286c340b86ac6a");
const removeMember = action(removeMember_action, "member.remove");
const updateMember_action = createServerReference("7046337fae782045ac9e3b2f00d1728e5715fa8f7b79741f3c432a7af3eedbd1");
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
  createEffect(() => {
    if (!submission.pending && submission.result && !submission.result.error) {
      setStore("editing", false);
    }
  });
  function show() {
    while (true) {
      submission.clear();
      if (!submission.result) break;
    }
    setStore("editing", true);
    setStore("selectedRole", props.member.role);
    setStore("limit", props.member.monthlyLimit != null ? String(props.member.monthlyLimit) : "");
  }
  function hide() {
    setStore("editing", false);
  }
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
  return (() => {
    var _el$ = getNextElement(_tmpl$5), _el$2 = _el$.firstChild, _el$3 = _el$2.nextSibling, _el$4 = _el$3.nextSibling, _el$6 = _el$4.nextSibling, _el$15 = _el$6.nextSibling, [_el$16, _co$2] = getNextMarker(_el$15.nextSibling);
    insert(_el$2, () => props.member.authEmail ?? props.member.email);
    insert(_el$3, createComponent(Show, {
      get when() {
        return memo(() => !!store.editing)() && !isCurrentUser();
      },
      get fallback() {
        return (() => {
          var _el$17 = getNextElement(_tmpl$6);
          insert(_el$17, () => roleLabel(props.member.role));
          return _el$17;
        })();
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
    }));
    insert(_el$4, createComponent(Show, {
      get when() {
        return store.editing;
      },
      get fallback() {
        return (() => {
          var _el$18 = getNextElement(_tmpl$6);
          insert(_el$18, getUsageDisplay);
          return _el$18;
        })();
      },
      get children() {
        var _el$5 = getNextElement(_tmpl$$1);
        _el$5.$$input = (e) => setStore("limit", e.currentTarget.value);
        createRenderEffect(() => setAttribute(_el$5, "placeholder", i18n.t("workspace.members.noLimit")));
        createRenderEffect(() => setProperty(_el$5, "value", store.limit));
        runHydrationEvents();
        return _el$5;
      }
    }));
    insert(_el$6, (() => {
      var _c$ = memo(() => !!props.member.timeSeen);
      return () => _c$() ? "" : i18n.t("workspace.members.invited");
    })());
    insert(_el$, createComponent(Show, {
      get when() {
        return isAdmin();
      },
      get children() {
        var _el$7 = getNextElement(_tmpl$4);
        insert(_el$7, createComponent(Show, {
          get when() {
            return store.editing;
          },
          get fallback() {
            return [(() => {
              var _el$19 = getNextElement(_tmpl$7);
              _el$19.$$click = () => show();
              insert(_el$19, () => i18n.t("workspace.members.edit"));
              runHydrationEvents();
              return _el$19;
            })(), createComponent(Show, {
              get when() {
                return !isCurrentUser();
              },
              get children() {
                var _el$20 = getNextElement(_tmpl$8), _el$21 = _el$20.firstChild, _el$22 = _el$21.nextSibling, _el$23 = _el$22.nextSibling;
                setAttribute(_el$20, "action", removeMember);
                insert(_el$23, () => i18n.t("workspace.members.delete"));
                createRenderEffect(() => setProperty(_el$21, "value", props.member.id));
                createRenderEffect(() => setProperty(_el$22, "value", props.workspaceID));
                return _el$20;
              }
            })];
          },
          get children() {
            var _el$8 = getNextElement(_tmpl$3), _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling, _el$1 = _el$0.nextSibling, _el$10 = _el$1.nextSibling, _el$11 = _el$10.nextSibling, _el$13 = _el$11.nextSibling, [_el$14, _co$] = getNextMarker(_el$13.nextSibling);
            setAttribute(_el$8, "action", updateMember);
            insert(_el$11, (() => {
              var _c$2 = memo(() => !!submission.pending);
              return () => _c$2() ? i18n.t("workspace.members.saving") : i18n.t("workspace.members.save");
            })());
            insert(_el$8, createComponent(Show, {
              get when() {
                return !submission.pending;
              },
              get children() {
                var _el$12 = getNextElement(_tmpl$2);
                _el$12.$$click = () => hide();
                insert(_el$12, () => i18n.t("common.cancel"));
                runHydrationEvents();
                return _el$12;
              }
            }), _el$14, _co$);
            createRenderEffect(() => setProperty(_el$11, "disabled", submission.pending));
            createRenderEffect(() => setProperty(_el$9, "value", props.member.id));
            createRenderEffect(() => setProperty(_el$0, "value", props.workspaceID));
            createRenderEffect(() => setProperty(_el$1, "value", store.selectedRole));
            createRenderEffect(() => setProperty(_el$10, "value", store.limit));
            return _el$8;
          }
        }));
        return _el$7;
      }
    }), _el$16, _co$2);
    return _el$;
  })();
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
  let input;
  const roleOptions = [{
    value: "admin",
    label: i18n.t("workspace.members.role.admin"),
    description: i18n.t("workspace.members.role.adminDescription")
  }, {
    value: "member",
    label: i18n.t("workspace.members.role.member"),
    description: i18n.t("workspace.members.role.memberDescription")
  }];
  createEffect(() => {
    if (!submission.pending && submission.result && !submission.result.error) {
      setStore("show", false);
    }
  });
  function show() {
    while (true) {
      submission.clear();
      if (!submission.result) break;
    }
    setStore("show", true);
    setStore("selectedRole", "member");
    setStore("limit", "");
    setTimeout(() => input?.focus(), 0);
  }
  function hide() {
    setStore("show", false);
  }
  return (() => {
    var _el$24 = getNextElement(_tmpl$10), _el$25 = _el$24.firstChild, _el$26 = _el$25.firstChild, _el$27 = _el$26.nextSibling, _el$28 = _el$27.firstChild, _el$30 = _el$28.nextSibling, [_el$31, _co$3] = getNextMarker(_el$30.nextSibling), _el$32 = _el$25.nextSibling, _el$35 = _el$32.firstChild, [_el$36, _co$4] = getNextMarker(_el$35.nextSibling), _el$33 = _el$36.nextSibling, _el$34 = _el$33.nextSibling, _el$68 = _el$32.nextSibling, [_el$69, _co$8] = getNextMarker(_el$68.nextSibling), _el$56 = _el$69.nextSibling, _el$57 = _el$56.firstChild, _el$58 = _el$57.firstChild, _el$59 = _el$58.firstChild, _el$60 = _el$59.firstChild, _el$61 = _el$60.nextSibling, _el$62 = _el$61.nextSibling, _el$63 = _el$62.nextSibling, _el$65 = _el$63.nextSibling, [_el$66, _co$7] = getNextMarker(_el$65.nextSibling), _el$67 = _el$58.nextSibling;
    insert(_el$26, () => i18n.t("workspace.members.title"));
    insert(_el$28, () => i18n.t("workspace.members.subtitle"));
    insert(_el$27, createComponent(Show, {
      get when() {
        return data()?.actorRole === "admin";
      },
      get children() {
        var _el$29 = getNextElement(_tmpl$9);
        _el$29.$$click = () => show();
        insert(_el$29, () => i18n.t("workspace.members.invite"));
        runHydrationEvents();
        return _el$29;
      }
    }), _el$31, _co$3);
    insert(_el$32, () => i18n.t("workspace.members.beta.beforeLink"), _el$36, _co$4);
    insert(_el$34, () => i18n.t("common.learnMore"));
    insert(_el$24, createComponent(Show, {
      get when() {
        return store.show;
      },
      get children() {
        var _el$37 = getNextElement(_tmpl$0), _el$38 = _el$37.firstChild, _el$39 = _el$38.firstChild, _el$40 = _el$39.firstChild, _el$41 = _el$40.nextSibling, _el$42 = _el$39.nextSibling, _el$43 = _el$42.firstChild, _el$44 = _el$43.nextSibling, [_el$45, _co$5] = getNextMarker(_el$44.nextSibling), _el$46 = _el$42.nextSibling, _el$47 = _el$46.firstChild, _el$48 = _el$47.nextSibling, _el$54 = _el$38.nextSibling, [_el$55, _co$6] = getNextMarker(_el$54.nextSibling), _el$49 = _el$55.nextSibling, _el$50 = _el$49.nextSibling, _el$51 = _el$50.nextSibling, _el$52 = _el$51.firstChild, _el$53 = _el$52.nextSibling;
        setAttribute(_el$37, "action", inviteMember);
        insert(_el$40, () => i18n.t("workspace.members.form.invitee"));
        use((r) => input = r, _el$41);
        insert(_el$43, () => i18n.t("workspace.members.form.role"));
        insert(_el$42, createComponent(RoleDropdown, {
          get value() {
            return store.selectedRole;
          },
          options: roleOptions,
          onChange: (value) => setStore("selectedRole", value)
        }), _el$45, _co$5);
        insert(_el$47, () => i18n.t("workspace.members.form.monthlyLimit"));
        _el$48.$$input = (e) => setStore("limit", e.currentTarget.value);
        insert(_el$37, createComponent(Show, {
          get when() {
            return memo(() => !!submission.result)() && submission.result.error;
          },
          children: (err) => (() => {
            var _el$70 = getNextElement(_tmpl$11);
            insert(_el$70, () => localizeError(i18n.t, err()));
            return _el$70;
          })()
        }), _el$55, _co$6);
        _el$52.$$click = () => hide();
        insert(_el$52, () => i18n.t("common.cancel"));
        insert(_el$53, (() => {
          var _c$3 = memo(() => !!submission.pending);
          return () => _c$3() ? i18n.t("workspace.members.inviting") : i18n.t("workspace.members.invite");
        })());
        createRenderEffect((_p$) => {
          var _v$ = i18n.t("workspace.members.form.emailPlaceholder"), _v$2 = i18n.t("workspace.members.noLimit"), _v$3 = submission.pending;
          _v$ !== _p$.e && setAttribute(_el$41, "placeholder", _p$.e = _v$);
          _v$2 !== _p$.t && setAttribute(_el$48, "placeholder", _p$.t = _v$2);
          _v$3 !== _p$.a && setProperty(_el$53, "disabled", _p$.a = _v$3);
          return _p$;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        });
        createRenderEffect(() => setProperty(_el$48, "value", store.limit));
        createRenderEffect(() => setProperty(_el$49, "value", store.selectedRole));
        createRenderEffect(() => setProperty(_el$50, "value", params.id));
        runHydrationEvents();
        return _el$37;
      }
    }), _el$69, _co$8);
    insert(_el$60, () => i18n.t("workspace.members.table.email"));
    insert(_el$61, () => i18n.t("workspace.members.table.role"));
    insert(_el$62, () => i18n.t("workspace.members.table.monthLimit"));
    insert(_el$59, createComponent(Show, {
      get when() {
        return data()?.actorRole === "admin";
      },
      get children() {
        return getNextElement(_tmpl$1);
      }
    }), _el$66, _co$7);
    insert(_el$67, createComponent(Show, {
      get when() {
        return memo(() => !!data())() && data().members.length > 0;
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
    }));
    createRenderEffect((_p$) => {
      var _v$4 = styles.root, _v$5 = language.route("/docs/zen/#for-teams");
      _v$4 !== _p$.e && className(_el$24, _p$.e = _v$4);
      _v$5 !== _p$.t && setAttribute(_el$34, "href", _p$.t = _v$5);
      return _p$;
    }, {
      e: void 0,
      t: void 0
    });
    return _el$24;
  })();
}
delegateEvents(["input", "click"]);
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=workspace-[id]><div data-slot=sections>`);
function index() {
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild;
    insert(_el$2, createComponent(MemberSection, {}));
    return _el$;
  })();
}
export {
  index as default
};
