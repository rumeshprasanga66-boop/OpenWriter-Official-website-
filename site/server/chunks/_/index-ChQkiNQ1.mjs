import { hn as useI18n, eS as createMemo, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, gW as ssrStyleProperty, aX as For, bc as Show, bh as Title, aU as Database, f4 as desc, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { B as BenchmarkTable } from "./benchmark.sql-Lqhsq4nt.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import { A } from "./components-CZQiyGKl.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
var _tmpl$ = ["<main", ' data-page="bench" style="', '"><!--$-->', '<!--/--><h1 style="', '">', '</h1><table style="', '"><thead><tr><th style="', '">', '</th><th style="', '">', '</th><th style="', '">', "</th><!--$-->", "<!--/--></tr></thead><tbody>", "</tbody></table></main>"], _tmpl$2 = ["<th", ' style="', '">', "</th>"], _tmpl$3 = ["<tr", '><td style="', '">', '</td><td style="', '">', '</td><td style="', '">', "</td><!--$-->", "<!--/--></tr>"], _tmpl$4 = ["<td", ' style="', '">', "</td>"];
const id$$ = "src/routes/bench/index.tsx?pick=default&pick=$css";
const getBenchmarks_1 = createServerReference(async function() {
  const rows = await Database.use((tx) => tx.select().from(BenchmarkTable).orderBy(desc(BenchmarkTable.timeCreated)).limit(100));
  return rows.map((row) => {
    const parsed = JSON.parse(row.result);
    const taskScores = {};
    for (const t of parsed.tasks) {
      taskScores[t.task.id] = t.averageScore;
    }
    return {
      id: row.id,
      agent: row.agent,
      model: row.model,
      averageScore: parsed.averageScore,
      taskScores
    };
  });
}, "66ddf056b9c610ba13b04fc149dd2f0774f779b6ebf695423522943d6f5df0cf");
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
  return ssr(_tmpl$, ssrHydrationKey(), ssrStyleProperty("padding:", "2rem"), escape(createComponent(Title, {
    get children() {
      return i18n.t("bench.list.title");
    }
  })), ssrStyleProperty("margin-bottom:", "1.5rem"), escape(i18n.t("bench.list.heading")), ssrStyleProperty("border-collapse:", "collapse") + ssrStyleProperty(";width:", "100%"), ssrStyleProperty("text-align:", "left") + ssrStyleProperty(";padding:", "0.75rem"), escape(i18n.t("bench.list.table.agent")), ssrStyleProperty("text-align:", "left") + ssrStyleProperty(";padding:", "0.75rem"), escape(i18n.t("bench.list.table.model")), ssrStyleProperty("text-align:", "left") + ssrStyleProperty(";padding:", "0.75rem"), escape(i18n.t("bench.list.table.score")), escape(createComponent(For, {
    get each() {
      return taskIds();
    },
    children: (id) => ssr(_tmpl$2, ssrHydrationKey(), ssrStyleProperty("text-align:", "left") + ssrStyleProperty(";padding:", "0.75rem"), escape(id))
  })), escape(createComponent(For, {
    get each() {
      return benchmarks();
    },
    children: (row) => ssr(_tmpl$3, ssrHydrationKey(), ssrStyleProperty("padding:", "0.75rem"), escape(row.agent), ssrStyleProperty("padding:", "0.75rem"), escape(row.model), ssrStyleProperty("padding:", "0.75rem"), escape(row.averageScore.toFixed(3)), escape(createComponent(For, {
      get each() {
        return taskIds();
      },
      children: (id) => ssr(_tmpl$4, ssrHydrationKey(), ssrStyleProperty("padding:", "0.75rem"), escape(createComponent(Show, {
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
      })))
    })))
  })));
}
export {
  Bench as default,
  id$$
};
