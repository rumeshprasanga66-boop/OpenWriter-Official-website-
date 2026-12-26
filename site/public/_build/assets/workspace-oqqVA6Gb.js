import { t as delegateEvents, a6 as useI18n, q as createSignal, l as createEffect, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, F as For, Q as runHydrationEvents, T as setAttribute, a4 as use, C as memo, n as createRenderEffect, U as setProperty, a2 as template, a7 as useLanguage } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { w as IconWorkspaceLogo } from "./icon-DaAPixBy.js";
import { a as DropdownItem, D as Dropdown } from "./dropdown-C7nMt3Om.js";
import { M as Modal } from "./modal-ENREEY1o.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
import { a as action, c as useSubmission } from "./action-CqPuzXS5.js";
import { A } from "./components-UdgiSx56.js";
import "./index-BAuCaf7g.js";
import "./U42ECMND-CpGP6a5I.js";
var _tmpl$$2 = /* @__PURE__ */ template(`<button data-slot=create-item type=button>`), _tmpl$2$1 = /* @__PURE__ */ template(`<div data-component=workspace-create-modal><form data-slot=create-form method=post><div data-slot=create-input-group><input data-slot=create-input type=text name=workspaceName required><div data-slot=button-group><button type=button data-color=ghost></button><button type=submit data-color=primary>`), _tmpl$3 = /* @__PURE__ */ template(`<div data-component=workspace-picker><!$><!/><!$><!/>`);
const getWorkspaces_query = createServerReference("def39973159c7f0483d8793a822b8dbb10d067e12c65455fcb4608459ba0234f");
const getWorkspaces = query(getWorkspaces_query, "workspaces");
const createWorkspace_action = createServerReference("bc1df2ec882864eb2a672ad900037c23194a72c615a43312585bbc718128a655");
const createWorkspace = action(createWorkspace_action, "createWorkspace");
function WorkspacePicker() {
  const params = useParams();
  const i18n = useI18n();
  const workspaces = createAsync(() => getWorkspaces());
  const submission = useSubmission(createWorkspace);
  const [showForm, setShowForm] = createSignal(false);
  let inputRef;
  const currentWorkspace = () => {
    const ws = workspaces()?.find((w) => w.id === params.id);
    return ws ? ws.name : i18n.t("workspace.select");
  };
  createEffect(() => {
    if (showForm() && inputRef) {
      setTimeout(() => inputRef?.focus(), 0);
    }
  });
  const handleSelectWorkspace = (workspaceID) => {
    if (workspaceID === params.id) return;
    window.location.href = `/workspace/${workspaceID}`;
  };
  createEffect(() => {
    params.id;
    setShowForm(false);
  });
  return (() => {
    var _el$ = getNextElement(_tmpl$3), _el$0 = _el$.firstChild, [_el$1, _co$] = getNextMarker(_el$0.nextSibling), _el$10 = _el$1.nextSibling, [_el$11, _co$2] = getNextMarker(_el$10.nextSibling);
    insert(_el$, createComponent(Dropdown, {
      get trigger() {
        return currentWorkspace();
      },
      align: "left",
      get children() {
        return [createComponent(For, {
          get each() {
            return workspaces();
          },
          children: (workspace) => createComponent(DropdownItem, {
            get selected() {
              return workspace.id === params.id;
            },
            onClick: () => handleSelectWorkspace(workspace.id),
            get children() {
              return workspace.name || workspace.slug;
            }
          })
        }), (() => {
          var _el$2 = getNextElement(_tmpl$$2);
          _el$2.$$click = () => setShowForm(true);
          insert(_el$2, () => i18n.t("workspace.createNew"));
          runHydrationEvents();
          return _el$2;
        })()];
      }
    }), _el$1, _co$);
    insert(_el$, createComponent(Modal, {
      get open() {
        return showForm();
      },
      onClose: () => setShowForm(false),
      get title() {
        return i18n.t("workspace.modal.title");
      },
      get children() {
        var _el$3 = getNextElement(_tmpl$2$1), _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$7.firstChild, _el$9 = _el$8.nextSibling;
        setAttribute(_el$4, "action", createWorkspace);
        var _ref$ = inputRef;
        typeof _ref$ === "function" ? use(_ref$, _el$6) : inputRef = _el$6;
        _el$8.$$click = () => setShowForm(false);
        insert(_el$8, () => i18n.t("common.cancel"));
        insert(_el$9, (() => {
          var _c$ = memo(() => !!submission.pending);
          return () => _c$() ? i18n.t("common.creating") : i18n.t("common.create");
        })());
        createRenderEffect((_p$) => {
          var _v$ = i18n.t("workspace.modal.placeholder"), _v$2 = submission.pending;
          _v$ !== _p$.e && setAttribute(_el$6, "placeholder", _p$.e = _v$);
          _v$2 !== _p$.t && setProperty(_el$9, "disabled", _p$.t = _v$2);
          return _p$;
        }, {
          e: void 0,
          t: void 0
        });
        runHydrationEvents();
        return _el$3;
      }
    }), _el$11, _co$2);
    return _el$;
  })();
}
delegateEvents(["click"]);
var _tmpl$$1 = /* @__PURE__ */ template(`<a data-slot=item>`), _tmpl$2 = /* @__PURE__ */ template(`<div data-component=user-menu>`);
const _logout_action = createServerReference("2a0c76f9130c2621f6a066118c8820240ee6475cf2b01a61df3082c34290e836");
action(_logout_action, "auth.logout");
function UserMenu(props) {
  const i18n = useI18n();
  const language = useLanguage();
  return (() => {
    var _el$ = getNextElement(_tmpl$2);
    insert(_el$, createComponent(Dropdown, {
      get trigger() {
        return props.email ?? "";
      },
      align: "right",
      get children() {
        var _el$2 = getNextElement(_tmpl$$1);
        insert(_el$2, () => i18n.t("user.logout"));
        createRenderEffect(() => setAttribute(_el$2, "href", language.route("/auth/logout")));
        return _el$2;
      }
    }));
    return _el$;
  })();
}
var _tmpl$ = /* @__PURE__ */ template(`<main data-page=workspace><header data-component=workspace-header><div data-slot=header-brand><!$><!/><!$><!/></div><div data-slot=header-actions></div></header><div>`);
const getUserEmail_query = createServerReference("44e81edfbd76665bfe0657aa7f751d7e73ab8d4a1b00f5b9909ba57ece0cf874");
const getUserEmail = query(getUserEmail_query, "userEmail");
function WorkspaceLayout(props) {
  const params = useParams();
  const language = useLanguage();
  const userEmail = createAsync(() => getUserEmail(params.id));
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.firstChild, [_el$5, _co$] = getNextMarker(_el$4.nextSibling), _el$6 = _el$5.nextSibling, [_el$7, _co$2] = getNextMarker(_el$6.nextSibling), _el$8 = _el$3.nextSibling, _el$9 = _el$2.nextSibling;
    insert(_el$3, createComponent(A, {
      get href() {
        return language.route("/");
      },
      "data-component": "site-title",
      get children() {
        return createComponent(IconWorkspaceLogo, {});
      }
    }), _el$5, _co$);
    insert(_el$3, createComponent(WorkspacePicker, {}), _el$7, _co$2);
    insert(_el$8, createComponent(UserMenu, {
      get email() {
        return userEmail();
      }
    }));
    insert(_el$9, () => props.children);
    return _el$;
  })();
}
export {
  WorkspaceLayout as default
};
