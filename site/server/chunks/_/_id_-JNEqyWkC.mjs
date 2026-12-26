import { hr as useParams, hn as useI18n, gR as ssr, fg as escape, eO as createComponent, gU as ssrHydrationKey, gW as ssrStyleProperty, bc as Show, aX as For, eV as createSignal, bh as Title, aU as Database, ff as eq, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { B as BenchmarkTable } from "./benchmark.sql-Lqhsq4nt.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
var _tmpl$ = ["<div", ' style="', '"><div><strong><!--$-->', "<!--/-->: </strong><!--$-->", "<!--/--></div><div><strong><!--$-->", "<!--/-->: </strong><!--$-->", "<!--/--></div><div><strong><!--$-->", "<!--/-->: </strong><!--$-->", "<!--/--></div></div>"], _tmpl$2 = ["<div", ' style="', '"><div><strong><!--$-->', '<!--/-->: </strong><a href="', '" target="_blank" rel="noopener noreferrer" style="', '">', "</a></div><div><strong><!--$-->", '<!--/-->: </strong><a href="', '" target="_blank" rel="noopener noreferrer" style="', '">', "</a></div><div><strong><!--$-->", '<!--/-->: </strong><a href="', '" target="_blank" rel="noopener noreferrer" style="', '">', "</a></div></div>"], _tmpl$3 = ["<div", ' style="', '"><strong><!--$-->', "<!--/-->:</strong><!--$-->", "<!--/--></div>"], _tmpl$4 = ["<hr", ' style="', '">'], _tmpl$5 = ["<div", ' style="', '"><strong><!--$-->', '<!--/-->:</strong><p style="', '">', "</p></div>"], _tmpl$6 = ["<div", ' style="', '"><strong><!--$-->', '<!--/-->:</strong><table style="', '"><thead><tr><th style="', '">', '</th><th style="', '">', '</th><th style="', '">', '</th><th style="', '">', "</th><!--$-->", "<!--/--></tr></thead><tbody>", "</tbody></table><!--$-->", "<!--/--></div>"], _tmpl$7 = ["<main", ' data-page="bench-detail"><!--$-->', '<!--/--><div style="', '">', "</div></main>"], _tmpl$8 = ["<p", ">", "</p>"], _tmpl$9 = ["<div", ' style="', '"><div style="', '"><!--$-->', "<!--/-->: <!--$-->", '<!--/--></div><p style="', '">', "</p></div>"], _tmpl$0 = ["<th", ' style="', '"><!--$-->', "<!--/--> (<!--$-->", "<!--/-->)</th>"], _tmpl$1 = ["<tr", '><td style="', '">', '</td><td style="', '"><!--$-->', "<!--/--> (<!--$-->", "<!--/--> - <!--$-->", '<!--/-->)</td><td style="', '">', '</td><td style="', '">', "</td><!--$-->", "<!--/--></tr>"], _tmpl$10 = ["<td", ' style="', '">', "</td>"], _tmpl$11 = ["<span", ' style="', '">', "</span>"], _tmpl$12 = ["<div", ' style="', '"><h3 style="', '">', "</h3><div><strong><!--$-->", "<!--/-->: </strong><!--$-->", "<!--/--> (<!--$-->", "<!--/-->: <!--$-->", "<!--/--> - <!--$-->", "<!--/-->: <!--$-->", "<!--/-->)</div><!--$-->", "<!--/--></div>"], _tmpl$13 = ["<div", ' style="', '"><div><!--$-->', "<!--/--> (<!--$-->", "<!--/-->: <!--$-->", "<!--/-->) <!--$-->", "<!--/--></div><!--$-->", "<!--/--></div>"], _tmpl$14 = ["<p", ' style="', '">', "</p>"], _tmpl$15 = ["<div", ' style="', '"><div style="', '"><span style="', '">', '</span><span style="', '">', "</span> <!--$-->", "<!--/--></div><!--$-->", "<!--/--></div>"], _tmpl$16 = ["<pre", ">", "</pre>"], _tmpl$17 = ["<div", ' style="', '"><button style="', '"><span style="', '">', "</span><!--$-->", "<!--/--></button><!--$-->", "<!--/--></div>"];
const id$$ = "src/routes/bench/[id].tsx?pick=default&pick=$css";
const getTaskDetail_1 = createServerReference(async function(benchmarkId, taskId) {
  const rows = await Database.use((tx) => tx.select().from(BenchmarkTable).where(eq(BenchmarkTable.id, benchmarkId)).limit(1));
  if (!rows[0]) return null;
  const parsed = JSON.parse(rows[0].result);
  const task = parsed.tasks.find((t) => t.task.id === taskId);
  return task ?? null;
}, "71dcab102cd01eae0bad0e34c9e790e2221a63cfbf26fe8a0943e7b64307bb1a");
const getTaskDetail = getTaskDetail_1;
const queryTaskDetail = query(getTaskDetail, "benchmark.task.detail");
function formatDuration(ms) {
  const seconds = Math.floor(ms / 1e3);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }
  return `${remainingSeconds}s`;
}
function BenchDetail() {
  const params = useParams();
  const i18n = useI18n();
  const [benchmarkId, taskId] = (params.id ?? "").split(":");
  const task = createAsync(() => queryTaskDetail(benchmarkId, taskId));
  return ssr(_tmpl$7, ssrHydrationKey(), escape(createComponent(Title, {
    get children() {
      return i18n.t("bench.detail.title", {
        task: taskId
      });
    }
  })), ssrStyleProperty("padding:", "1rem"), escape(createComponent(Show, {
    get when() {
      return task();
    },
    get fallback() {
      return ssr(_tmpl$8, ssrHydrationKey(), escape(i18n.t("bench.detail.notFound")));
    },
    get children() {
      return [ssr(_tmpl$, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.agent")), escape(task()?.agent ?? i18n.t("bench.detail.na")), escape(i18n.t("bench.detail.labels.model")), escape(task()?.model ?? i18n.t("bench.detail.na")), escape(i18n.t("bench.detail.labels.task")), escape(task().task.id)), ssr(_tmpl$2, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.repo")), `https://github.com/${escape(task().task.source.repo, true)}`, ssrStyleProperty("color:", "#0066cc"), escape(task().task.source.repo), escape(i18n.t("bench.detail.labels.from")), `https://github.com/${escape(task().task.source.repo, true)}/commit/${escape(task().task.source.from, true)}`, ssrStyleProperty("color:", "#0066cc"), escape(task().task.source.from.slice(0, 7)), escape(i18n.t("bench.detail.labels.to")), `https://github.com/${escape(task().task.source.repo, true)}/commit/${escape(task().task.source.to, true)}`, ssrStyleProperty("color:", "#0066cc"), escape(task().task.source.to.slice(0, 7))), createComponent(Show, {
        get when() {
          return task()?.task.prompts && task().task.prompts.length > 0;
        },
        get children() {
          return ssr(_tmpl$3, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.prompt")), escape(createComponent(For, {
            get each() {
              return task().task.prompts;
            },
            children: (p) => ssr(_tmpl$9, ssrHydrationKey(), ssrStyleProperty("margin-top:", "0.5rem"), ssrStyleProperty("font-size:", "0.875rem") + ssrStyleProperty(";color:", "#666"), escape(i18n.t("bench.detail.labels.commit")), escape(p.commit.slice(0, 7)), ssrStyleProperty("margin-top:", "0.25rem") + ssrStyleProperty(";white-space:", "pre-wrap"), escape(p.prompt))
          })));
        }
      }), ssr(_tmpl$4, ssrHydrationKey(), ssrStyleProperty("margin:", "1rem 0") + ssrStyleProperty(";border:", "none") + ssrStyleProperty(";border-top:", "1px solid #ccc")), ssr(_tmpl$, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.averageDuration")), task()?.averageDuration ? escape(formatDuration(task().averageDuration)) : escape(i18n.t("bench.detail.na")), escape(i18n.t("bench.detail.labels.averageScore")), escape(task()?.averageScore?.toFixed(3) ?? i18n.t("bench.detail.na")), escape(i18n.t("bench.detail.labels.averageCost")), task()?.averageUsage?.cost ? `$${escape(task().averageUsage.cost.toFixed(4))}` : escape(i18n.t("bench.detail.na"))), createComponent(Show, {
        get when() {
          return task()?.summary;
        },
        get children() {
          return ssr(_tmpl$5, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.summary")), ssrStyleProperty("margin-top:", "0.5rem") + ssrStyleProperty(";white-space:", "pre-wrap"), escape(task().summary));
        }
      }), createComponent(Show, {
        get when() {
          return task()?.runs && task().runs.length > 0;
        },
        get children() {
          return ssr(_tmpl$6, ssrHydrationKey(), ssrStyleProperty("margin-bottom:", "1rem"), escape(i18n.t("bench.detail.labels.runs")), ssrStyleProperty("margin-top:", "0.5rem") + ssrStyleProperty(";border-collapse:", "collapse") + ssrStyleProperty(";width:", "100%"), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";text-align:", "left"), escape(i18n.t("bench.detail.table.run")), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";text-align:", "left") + ssrStyleProperty(";white-space:", "nowrap"), escape(i18n.t("bench.detail.table.score")), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";text-align:", "left"), escape(i18n.t("bench.detail.table.cost")), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";text-align:", "left"), escape(i18n.t("bench.detail.table.duration")), escape(createComponent(For, {
            get each() {
              return task().runs[0]?.scoreDetails;
            },
            children: (detail) => ssr(_tmpl$0, ssrHydrationKey(), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";text-align:", "left"), escape(detail.criterion), escape(detail.weight))
          })), escape(createComponent(For, {
            get each() {
              return task().runs;
            },
            children: (run, index) => ssr(_tmpl$1, ssrHydrationKey(), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem"), escape(index()) + 1, ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem") + ssrStyleProperty(";white-space:", "nowrap"), escape(run.score.final.toFixed(3)), escape(run.score.base.toFixed(3)), escape(run.score.penalty.toFixed(3)), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem"), run.usage?.cost ? `$${escape(run.usage.cost.toFixed(4))}` : escape(i18n.t("bench.detail.na")), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem"), run.duration ? escape(formatDuration(run.duration)) : escape(i18n.t("bench.detail.na")), escape(createComponent(For, {
              get each() {
                return run.scoreDetails;
              },
              children: (detail) => ssr(_tmpl$10, ssrHydrationKey(), ssrStyleProperty("border:", "1px solid #ccc") + ssrStyleProperty(";padding:", "0.5rem"), escape(createComponent(For, {
                get each() {
                  return detail.judges;
                },
                children: (judge) => ssr(_tmpl$11, ssrHydrationKey(), ssrStyleProperty("color:", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit") + ssrStyleProperty(";margin-right:", "0.25rem"), judge.score === 1 ? "✓" : judge.score === 0 ? "✗" : escape(judge.score))
              })))
            })))
          })), escape(createComponent(For, {
            get each() {
              return task().runs;
            },
            children: (run, index) => ssr(_tmpl$12, ssrHydrationKey(), ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("margin:", "0 0 0.5rem 0"), escape(i18n.t("bench.detail.run.title", {
              n: index() + 1
            })), escape(i18n.t("bench.detail.labels.score")), escape(run.score.final.toFixed(3)), escape(i18n.t("bench.detail.labels.base")), escape(run.score.base.toFixed(3)), escape(i18n.t("bench.detail.labels.penalty")), escape(run.score.penalty.toFixed(3)), escape(createComponent(For, {
              get each() {
                return run.scoreDetails;
              },
              children: (detail) => ssr(_tmpl$13, ssrHydrationKey(), ssrStyleProperty("margin-top:", "1rem") + ssrStyleProperty(";padding-left:", "1rem") + ssrStyleProperty(";border-left:", "2px solid #ccc"), escape(detail.criterion), escape(i18n.t("bench.detail.labels.weight")), escape(detail.weight), escape(createComponent(For, {
                get each() {
                  return detail.judges;
                },
                children: (judge) => ssr(_tmpl$11, ssrHydrationKey(), ssrStyleProperty("color:", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit") + ssrStyleProperty(";margin-right:", "0.25rem"), judge.score === 1 ? "✓" : judge.score === 0 ? "✗" : escape(judge.score))
              })), escape(createComponent(Show, {
                get when() {
                  return detail.judges && detail.judges.length > 0;
                },
                get children() {
                  return createComponent(For, {
                    get each() {
                      return detail.judges;
                    },
                    children: (judge) => {
                      const [expanded, setExpanded] = createSignal(false);
                      return ssr(_tmpl$15, ssrHydrationKey(), ssrStyleProperty("margin-top:", "0.5rem") + ssrStyleProperty(";padding-left:", "1rem"), ssrStyleProperty("font-size:", "0.875rem") + ssrStyleProperty(";cursor:", "pointer"), ssrStyleProperty("margin-right:", "0.5rem"), expanded() ? "▼" : "▶", ssrStyleProperty("color:", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit"), judge.score === 1 ? "✓" : judge.score === 0 ? "✗" : escape(judge.score), escape(judge.judge), escape(createComponent(Show, {
                        get when() {
                          return expanded();
                        },
                        get children() {
                          return ssr(_tmpl$14, ssrHydrationKey(), ssrStyleProperty("margin:", "0.25rem 0 0 0") + ssrStyleProperty(";white-space:", "pre-wrap") + ssrStyleProperty(";font-size:", "0.875rem"), escape(judge.rationale));
                        }
                      })));
                    }
                  });
                }
              })))
            })))
          })));
        }
      }), (() => {
        const [jsonExpanded, setJsonExpanded] = createSignal(false);
        return ssr(_tmpl$17, ssrHydrationKey(), ssrStyleProperty("margin-top:", "1rem"), ssrStyleProperty("cursor:", "pointer") + ssrStyleProperty(";padding:", "0.75rem 1.5rem") + ssrStyleProperty(";font-size:", "1rem") + ssrStyleProperty(";background:", "#f0f0f0") + ssrStyleProperty(";border:", "1px solid #ccc") + ssrStyleProperty(";border-radius:", "4px"), ssrStyleProperty("margin-right:", "0.5rem"), jsonExpanded() ? "▼" : "▶", escape(i18n.t("bench.detail.rawJson")), escape(createComponent(Show, {
          get when() {
            return jsonExpanded();
          },
          get children() {
            return ssr(_tmpl$16, ssrHydrationKey(), escape(JSON.stringify(task(), null, 2)));
          }
        })));
      })()];
    }
  })));
}
export {
  BenchDetail as default,
  id$$
};
