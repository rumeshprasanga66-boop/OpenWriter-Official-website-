import { t as delegateEvents, a6 as useI18n, r as createStore, l as createEffect, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, Q as runHydrationEvents, T as setAttribute, a4 as use, C as memo, S as Show, n as createRenderEffect, U as setProperty, h as className, a2 as template } from "./i18n-DybgTfgx.js";
import { a as createServerReference, c as createAsync } from "./server-runtime-Mfs0mq9h.js";
import { l as localizeError } from "./form-error-thufwPMD.js";
import { q as query, p as useParams } from "./query-BzeN8g1a.js";
import { a as action, c as useSubmission } from "./action-CqPuzXS5.js";
const root = "_root_1mnc1_1";
const styles = {
  root
};
var _tmpl$$1 = /* @__PURE__ */ template(`<div data-slot=value-with-action><p data-slot=current-value></p><button data-color=primary>`), _tmpl$2 = /* @__PURE__ */ template(`<section><div data-slot=section-title><h2></h2><p></p></div><div data-slot=section-content><div data-slot=setting><p></p><!$><!/>`), _tmpl$3 = /* @__PURE__ */ template(`<form method=post data-slot=create-form><div data-slot=input-container><input required data-component=input name=name type=text><input type=hidden name=workspaceID><button type=submit data-color=primary></button><button type=reset data-color=ghost></button></div><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<div data-slot=form-error>`);
const getWorkspaceInfo_query = createServerReference("89fca0f6a776577af6363feed3239797e64e49ecf7c2dede983a15ac3f27d175");
const getWorkspaceInfo = query(getWorkspaceInfo_query, "workspace.get");
const updateWorkspace_action = createServerReference("2169080a218f19953d7fa9eab3ed3f0710ec8749bfeb4829d1800300ec0f1a36");
const updateWorkspace = action(updateWorkspace_action, "workspace.update");
function SettingsSection() {
  const params = useParams();
  const i18n = useI18n();
  const workspaceInfo = createAsync(() => getWorkspaceInfo(params.id));
  const submission = useSubmission(updateWorkspace);
  const [store, setStore] = createStore({
    show: false
  });
  let input;
  createEffect(() => {
    if (!submission.pending && submission.result && !submission.result.error) {
      hide();
    }
  });
  function show() {
    while (true) {
      submission.clear();
      if (!submission.result) break;
    }
    setStore("show", true);
    input.focus();
  }
  function hide() {
    setStore("show", false);
  }
  return (() => {
    var _el$ = getNextElement(_tmpl$2), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$2.nextSibling, _el$6 = _el$5.firstChild, _el$7 = _el$6.firstChild, _el$1 = _el$7.nextSibling, [_el$10, _co$] = getNextMarker(_el$1.nextSibling);
    insert(_el$3, () => i18n.t("workspace.settings.title"));
    insert(_el$4, () => i18n.t("workspace.settings.subtitle"));
    insert(_el$7, () => i18n.t("workspace.settings.workspaceName"));
    insert(_el$6, createComponent(Show, {
      get when() {
        return !store.show;
      },
      get fallback() {
        return (() => {
          var _el$11 = getNextElement(_tmpl$3), _el$12 = _el$11.firstChild, _el$13 = _el$12.firstChild, _el$14 = _el$13.nextSibling, _el$15 = _el$14.nextSibling, _el$16 = _el$15.nextSibling, _el$17 = _el$12.nextSibling, [_el$18, _co$2] = getNextMarker(_el$17.nextSibling);
          setAttribute(_el$11, "action", updateWorkspace);
          use((r) => input = r, _el$13);
          insert(_el$15, (() => {
            var _c$ = memo(() => !!submission.pending);
            return () => _c$() ? i18n.t("workspace.settings.updating") : i18n.t("workspace.settings.save");
          })());
          _el$16.$$click = () => hide();
          insert(_el$16, () => i18n.t("common.cancel"));
          insert(_el$11, createComponent(Show, {
            get when() {
              return memo(() => !!submission.result)() && submission.result.error;
            },
            children: (err) => (() => {
              var _el$19 = getNextElement(_tmpl$4);
              insert(_el$19, () => localizeError(i18n.t, err()));
              return _el$19;
            })()
          }), _el$18, _co$2);
          createRenderEffect((_p$) => {
            var _v$ = i18n.t("workspace.settings.workspaceName"), _v$2 = submission.pending;
            _v$ !== _p$.e && setAttribute(_el$13, "placeholder", _p$.e = _v$);
            _v$2 !== _p$.t && setProperty(_el$15, "disabled", _p$.t = _v$2);
            return _p$;
          }, {
            e: void 0,
            t: void 0
          });
          createRenderEffect(() => setProperty(_el$13, "value", workspaceInfo()?.name ?? i18n.t("workspace.settings.defaultName")));
          createRenderEffect(() => setProperty(_el$14, "value", params.id));
          runHydrationEvents();
          return _el$11;
        })();
      },
      get children() {
        var _el$8 = getNextElement(_tmpl$$1), _el$9 = _el$8.firstChild, _el$0 = _el$9.nextSibling;
        insert(_el$9, () => workspaceInfo()?.name);
        _el$0.$$click = () => show();
        insert(_el$0, () => i18n.t("workspace.settings.edit"));
        runHydrationEvents();
        return _el$8;
      }
    }), _el$10, _co$);
    createRenderEffect(() => className(_el$, styles.root));
    return _el$;
  })();
}
delegateEvents(["click"]);
var _tmpl$ = /* @__PURE__ */ template(`<div data-page=workspace-[id]><div data-slot=sections>`);
function index() {
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$2 = _el$.firstChild;
    insert(_el$2, createComponent(SettingsSection, {}));
    return _el$;
  })();
}
export {
  index as default
};
