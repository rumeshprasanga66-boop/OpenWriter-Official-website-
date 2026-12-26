import { a6 as useI18n, m as createMemo, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, a2 as template, F as For, S as Show } from "./i18n-DybgTfgx.js";
import { c as createAsync, a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { q as query } from "./query-BzeN8g1a.js";
import { A } from "./components-UdgiSx56.js";
var _tmpl$ = /* @__PURE__ */ template(`<main data-page=bench style=padding:2rem><!$><!/><h1 style=margin-bottom:1.5rem></h1><table style=border-collapse:collapse;width:100%><thead><tr><th style=text-align:left;padding:0.75rem></th><th style=text-align:left;padding:0.75rem></th><th style=text-align:left;padding:0.75rem></th><!$><!/></tr></thead><tbody>`), _tmpl$2 = /* @__PURE__ */ template(`<th style=text-align:left;padding:0.75rem>`), _tmpl$3 = /* @__PURE__ */ template(`<tr><td style=padding:0.75rem></td><td style=padding:0.75rem></td><td style=padding:0.75rem></td><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<td style=padding:0.75rem>`);
const getBenchmarks_1 = createServerReference("66ddf056b9c610ba13b04fc149dd2f0774f779b6ebf695423522943d6f5df0cf");
const getBenchmarks = getBenchmarks_1;
const queryBenchmarks = query(getBenchmarks, "benchmarks.list");
function Bench() {
  const i18n = useI18n();
  const benchmarks = createAsync(() => queryBenchmarks());
  const taskIds = createMemo(() => {
    const ids = /* @__PURE__ */ new Set();
    for (const row of benchmarks() ?? []) {
      for (const id of Object.keys(row.taskScores)) {
        ids.add(id);
      }
    }
    return [...ids].sort();
  });
  return (() => {
    var _el$ = getNextElement(_tmpl$), _el$10 = _el$.firstChild, [_el$11, _co$2] = getNextMarker(_el$10.nextSibling), _el$2 = _el$11.nextSibling, _el$3 = _el$2.nextSibling, _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$6 = _el$5.firstChild, _el$7 = _el$6.nextSibling, _el$8 = _el$7.nextSibling, _el$9 = _el$8.nextSibling, [_el$0, _co$] = getNextMarker(_el$9.nextSibling), _el$1 = _el$4.nextSibling;
    insert(_el$, createComponent(Title, {
      get children() {
        return i18n.t("bench.list.title");
      }
    }), _el$11, _co$2);
    insert(_el$2, () => i18n.t("bench.list.heading"));
    insert(_el$6, () => i18n.t("bench.list.table.agent"));
    insert(_el$7, () => i18n.t("bench.list.table.model"));
    insert(_el$8, () => i18n.t("bench.list.table.score"));
    insert(_el$5, createComponent(For, {
      get each() {
        return taskIds();
      },
      children: (id) => (() => {
        var _el$12 = getNextElement(_tmpl$2);
        insert(_el$12, id);
        return _el$12;
      })()
    }), _el$0, _co$);
    insert(_el$1, createComponent(For, {
      get each() {
        return benchmarks();
      },
      children: (row) => (() => {
        var _el$13 = getNextElement(_tmpl$3), _el$14 = _el$13.firstChild, _el$15 = _el$14.nextSibling, _el$16 = _el$15.nextSibling, _el$17 = _el$16.nextSibling, [_el$18, _co$3] = getNextMarker(_el$17.nextSibling);
        insert(_el$14, () => row.agent);
        insert(_el$15, () => row.model);
        insert(_el$16, () => row.averageScore.toFixed(3));
        insert(_el$13, createComponent(For, {
          get each() {
            return taskIds();
          },
          children: (id) => (() => {
            var _el$19 = getNextElement(_tmpl$4);
            insert(_el$19, createComponent(Show, {
              get when() {
                return row.taskScores[id] !== void 0;
              },
              fallback: "",
              get children() {
                return createComponent(A, {
                  get href() {
                    return `/bench/${row.id}:${id}`;
                  },
                  style: {
                    color: "#0066cc"
                  },
                  get children() {
                    return row.taskScores[id]?.toFixed(3);
                  }
                });
              }
            }));
            return _el$19;
          })()
        }), _el$18, _co$3);
        return _el$13;
      })()
    }));
    return _el$;
  })();
}
export {
  Bench as default
};
