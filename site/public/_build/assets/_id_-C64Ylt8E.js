import { a6 as useI18n, v as getNextElement, w as getNextMarker, z as insert, i as createComponent, a2 as template, t as delegateEvents, n as createRenderEffect, T as setAttribute, S as Show, F as For, C as memo, V as setStyleProperty, q as createSignal, Q as runHydrationEvents } from "./i18n-DybgTfgx.js";
import { c as createAsync, a as createServerReference } from "./server-runtime-Mfs0mq9h.js";
import { T as Title } from "./index-B1j_eqcs.js";
import { p as useParams, q as query } from "./query-BzeN8g1a.js";
var _tmpl$ = /* @__PURE__ */ template(`<div style=margin-bottom:1rem><div><strong><!$><!/>: </strong><!$><!/></div><div><strong><!$><!/>: </strong><!$><!/></div><div><strong><!$><!/>: </strong><!$><!/>`), _tmpl$2 = /* @__PURE__ */ template(`<div style=margin-bottom:1rem><div><strong><!$><!/>: </strong><a target=_blank rel="noopener noreferrer"style=color:#0066cc></a></div><div><strong><!$><!/>: </strong><a target=_blank rel="noopener noreferrer"style=color:#0066cc></a></div><div><strong><!$><!/>: </strong><a target=_blank rel="noopener noreferrer"style=color:#0066cc>`), _tmpl$3 = /* @__PURE__ */ template(`<div style=margin-bottom:1rem><strong><!$><!/>:</strong><!$><!/>`), _tmpl$4 = /* @__PURE__ */ template(`<hr style="margin:1rem 0;border:none;border-top:1px solid #ccc">`), _tmpl$5 = /* @__PURE__ */ template(`<div style=margin-bottom:1rem><strong><!$><!/>:</strong><p style=margin-top:0.5rem;white-space:pre-wrap>`), _tmpl$6 = /* @__PURE__ */ template(`<div style=margin-bottom:1rem><strong><!$><!/>:</strong><table style=margin-top:0.5rem;border-collapse:collapse;width:100%><thead><tr><th style="border:1px solid #ccc;padding:0.5rem;text-align:left"></th><th style="border:1px solid #ccc;padding:0.5rem;text-align:left;white-space:nowrap"></th><th style="border:1px solid #ccc;padding:0.5rem;text-align:left"></th><th style="border:1px solid #ccc;padding:0.5rem;text-align:left"></th><!$><!/></tr></thead><tbody></tbody></table><!$><!/>`), _tmpl$7 = /* @__PURE__ */ template(`<main data-page=bench-detail><!$><!/><div style=padding:1rem>`), _tmpl$8 = /* @__PURE__ */ template(`<p>`), _tmpl$9 = /* @__PURE__ */ template(`<div style=margin-top:0.5rem><div style=font-size:0.875rem;color:#666><!$><!/>: <!$><!/></div><p style=margin-top:0.25rem;white-space:pre-wrap>`), _tmpl$0 = /* @__PURE__ */ template(`<th style="border:1px solid #ccc;padding:0.5rem;text-align:left"><!$><!/> (<!$><!/>)`), _tmpl$1 = /* @__PURE__ */ template(`<tr><td style="border:1px solid #ccc;padding:0.5rem"></td><td style="border:1px solid #ccc;padding:0.5rem;white-space:nowrap"><!$><!/> (<!$><!/> - <!$><!/>)</td><td style="border:1px solid #ccc;padding:0.5rem"></td><td style="border:1px solid #ccc;padding:0.5rem"></td><!$><!/>`), _tmpl$10 = /* @__PURE__ */ template(`<td style="border:1px solid #ccc;padding:0.5rem">`), _tmpl$11 = /* @__PURE__ */ template(`<span style=margin-right:0.25rem>`), _tmpl$12 = /* @__PURE__ */ template(`<div style=margin-top:1rem><h3 style="margin:0 0 0.5rem 0"></h3><div><strong><!$><!/>: </strong><!$><!/> (<!$><!/>: <!$><!/> - <!$><!/>: <!$><!/>)</div><!$><!/>`), _tmpl$13 = /* @__PURE__ */ template(`<div style="margin-top:1rem;padding-left:1rem;border-left:2px solid #ccc"><div><!$><!/> (<!$><!/>: <!$><!/>) <!$><!/></div><!$><!/>`), _tmpl$14 = /* @__PURE__ */ template(`<p style="margin:0.25rem 0 0 0;white-space:pre-wrap;font-size:0.875rem">`), _tmpl$15 = /* @__PURE__ */ template(`<div style=margin-top:0.5rem;padding-left:1rem><div style=font-size:0.875rem;cursor:pointer><span style=margin-right:0.5rem></span><span></span> <!$><!/></div><!$><!/>`), _tmpl$16 = /* @__PURE__ */ template(`<pre>`), _tmpl$17 = /* @__PURE__ */ template(`<div style=margin-top:1rem><button style="cursor:pointer;padding:0.75rem 1.5rem;font-size:1rem;background:#f0f0f0;border:1px solid #ccc;border-radius:4px"><span style=margin-right:0.5rem></span><!$><!/></button><!$><!/>`);
const getTaskDetail_1 = createServerReference("71dcab102cd01eae0bad0e34c9e790e2221a63cfbf26fe8a0943e7b64307bb1a");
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
  return (() => {
    var _el$ = getNextElement(_tmpl$7), _el$95 = _el$.firstChild, [_el$96, _co$20] = getNextMarker(_el$95.nextSibling), _el$2 = _el$96.nextSibling;
    insert(_el$, createComponent(Title, {
      get children() {
        return i18n.t("bench.detail.title", {
          task: taskId
        });
      }
    }), _el$96, _co$20);
    insert(_el$2, createComponent(Show, {
      get when() {
        return task();
      },
      get fallback() {
        return (() => {
          var _el$97 = getNextElement(_tmpl$8);
          insert(_el$97, () => i18n.t("bench.detail.notFound"));
          return _el$97;
        })();
      },
      get children() {
        return [(() => {
          var _el$3 = getNextElement(_tmpl$), _el$4 = _el$3.firstChild, _el$5 = _el$4.firstChild, _el$7 = _el$5.firstChild, [_el$8, _co$] = getNextMarker(_el$7.nextSibling);
          _el$8.nextSibling;
          var _el$9 = _el$5.nextSibling, [_el$0, _co$2] = getNextMarker(_el$9.nextSibling), _el$1 = _el$4.nextSibling, _el$10 = _el$1.firstChild, _el$12 = _el$10.firstChild, [_el$13, _co$3] = getNextMarker(_el$12.nextSibling);
          _el$13.nextSibling;
          var _el$14 = _el$10.nextSibling, [_el$15, _co$4] = getNextMarker(_el$14.nextSibling), _el$16 = _el$1.nextSibling, _el$17 = _el$16.firstChild, _el$19 = _el$17.firstChild, [_el$20, _co$5] = getNextMarker(_el$19.nextSibling);
          _el$20.nextSibling;
          var _el$21 = _el$17.nextSibling, [_el$22, _co$6] = getNextMarker(_el$21.nextSibling);
          insert(_el$5, () => i18n.t("bench.detail.labels.agent"), _el$8, _co$);
          insert(_el$4, () => task()?.agent ?? i18n.t("bench.detail.na"), _el$0, _co$2);
          insert(_el$10, () => i18n.t("bench.detail.labels.model"), _el$13, _co$3);
          insert(_el$1, () => task()?.model ?? i18n.t("bench.detail.na"), _el$15, _co$4);
          insert(_el$17, () => i18n.t("bench.detail.labels.task"), _el$20, _co$5);
          insert(_el$16, () => task().task.id, _el$22, _co$6);
          return _el$3;
        })(), (() => {
          var _el$23 = getNextElement(_tmpl$2), _el$24 = _el$23.firstChild, _el$25 = _el$24.firstChild, _el$27 = _el$25.firstChild, [_el$28, _co$7] = getNextMarker(_el$27.nextSibling);
          _el$28.nextSibling;
          var _el$29 = _el$25.nextSibling, _el$30 = _el$24.nextSibling, _el$31 = _el$30.firstChild, _el$33 = _el$31.firstChild, [_el$34, _co$8] = getNextMarker(_el$33.nextSibling);
          _el$34.nextSibling;
          var _el$35 = _el$31.nextSibling, _el$36 = _el$30.nextSibling, _el$37 = _el$36.firstChild, _el$39 = _el$37.firstChild, [_el$40, _co$9] = getNextMarker(_el$39.nextSibling);
          _el$40.nextSibling;
          var _el$41 = _el$37.nextSibling;
          insert(_el$25, () => i18n.t("bench.detail.labels.repo"), _el$28, _co$7);
          insert(_el$29, () => task().task.source.repo);
          insert(_el$31, () => i18n.t("bench.detail.labels.from"), _el$34, _co$8);
          insert(_el$35, () => task().task.source.from.slice(0, 7));
          insert(_el$37, () => i18n.t("bench.detail.labels.to"), _el$40, _co$9);
          insert(_el$41, () => task().task.source.to.slice(0, 7));
          createRenderEffect((_p$) => {
            var _v$ = `https://github.com/${task().task.source.repo}`, _v$2 = `https://github.com/${task().task.source.repo}/commit/${task().task.source.from}`, _v$3 = `https://github.com/${task().task.source.repo}/commit/${task().task.source.to}`;
            _v$ !== _p$.e && setAttribute(_el$29, "href", _p$.e = _v$);
            _v$2 !== _p$.t && setAttribute(_el$35, "href", _p$.t = _v$2);
            _v$3 !== _p$.a && setAttribute(_el$41, "href", _p$.a = _v$3);
            return _p$;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          });
          return _el$23;
        })(), createComponent(Show, {
          get when() {
            return memo(() => !!task()?.task.prompts)() && task().task.prompts.length > 0;
          },
          get children() {
            var _el$42 = getNextElement(_tmpl$3), _el$43 = _el$42.firstChild, _el$45 = _el$43.firstChild, [_el$46, _co$0] = getNextMarker(_el$45.nextSibling);
            _el$46.nextSibling;
            var _el$47 = _el$43.nextSibling, [_el$48, _co$1] = getNextMarker(_el$47.nextSibling);
            insert(_el$43, () => i18n.t("bench.detail.labels.prompt"), _el$46, _co$0);
            insert(_el$42, createComponent(For, {
              get each() {
                return task().task.prompts;
              },
              children: (p) => (() => {
                var _el$98 = getNextElement(_tmpl$9), _el$99 = _el$98.firstChild, _el$101 = _el$99.firstChild, [_el$102, _co$21] = getNextMarker(_el$101.nextSibling), _el$100 = _el$102.nextSibling, _el$103 = _el$100.nextSibling, [_el$104, _co$22] = getNextMarker(_el$103.nextSibling), _el$105 = _el$99.nextSibling;
                insert(_el$99, () => i18n.t("bench.detail.labels.commit"), _el$102, _co$21);
                insert(_el$99, () => p.commit.slice(0, 7), _el$104, _co$22);
                insert(_el$105, () => p.prompt);
                return _el$98;
              })()
            }), _el$48, _co$1);
            return _el$42;
          }
        }), getNextElement(_tmpl$4), (() => {
          var _el$50 = getNextElement(_tmpl$), _el$51 = _el$50.firstChild, _el$52 = _el$51.firstChild, _el$54 = _el$52.firstChild, [_el$55, _co$10] = getNextMarker(_el$54.nextSibling);
          _el$55.nextSibling;
          var _el$56 = _el$52.nextSibling, [_el$57, _co$11] = getNextMarker(_el$56.nextSibling), _el$58 = _el$51.nextSibling, _el$59 = _el$58.firstChild, _el$61 = _el$59.firstChild, [_el$62, _co$12] = getNextMarker(_el$61.nextSibling);
          _el$62.nextSibling;
          var _el$63 = _el$59.nextSibling, [_el$64, _co$13] = getNextMarker(_el$63.nextSibling), _el$65 = _el$58.nextSibling, _el$66 = _el$65.firstChild, _el$68 = _el$66.firstChild, [_el$69, _co$14] = getNextMarker(_el$68.nextSibling);
          _el$69.nextSibling;
          var _el$70 = _el$66.nextSibling, [_el$71, _co$15] = getNextMarker(_el$70.nextSibling);
          insert(_el$52, () => i18n.t("bench.detail.labels.averageDuration"), _el$55, _co$10);
          insert(_el$51, (() => {
            var _c$ = memo(() => !!task()?.averageDuration);
            return () => _c$() ? formatDuration(task().averageDuration) : i18n.t("bench.detail.na");
          })(), _el$57, _co$11);
          insert(_el$59, () => i18n.t("bench.detail.labels.averageScore"), _el$62, _co$12);
          insert(_el$58, () => task()?.averageScore?.toFixed(3) ?? i18n.t("bench.detail.na"), _el$64, _co$13);
          insert(_el$66, () => i18n.t("bench.detail.labels.averageCost"), _el$69, _co$14);
          insert(_el$65, (() => {
            var _c$2 = memo(() => !!task()?.averageUsage?.cost);
            return () => _c$2() ? `$${task().averageUsage.cost.toFixed(4)}` : i18n.t("bench.detail.na");
          })(), _el$71, _co$15);
          return _el$50;
        })(), createComponent(Show, {
          get when() {
            return task()?.summary;
          },
          get children() {
            var _el$72 = getNextElement(_tmpl$5), _el$73 = _el$72.firstChild, _el$75 = _el$73.firstChild, [_el$76, _co$16] = getNextMarker(_el$75.nextSibling);
            _el$76.nextSibling;
            var _el$77 = _el$73.nextSibling;
            insert(_el$73, () => i18n.t("bench.detail.labels.summary"), _el$76, _co$16);
            insert(_el$77, () => task().summary);
            return _el$72;
          }
        }), createComponent(Show, {
          get when() {
            return memo(() => !!task()?.runs)() && task().runs.length > 0;
          },
          get children() {
            var _el$78 = getNextElement(_tmpl$6), _el$79 = _el$78.firstChild, _el$81 = _el$79.firstChild, [_el$82, _co$17] = getNextMarker(_el$81.nextSibling);
            _el$82.nextSibling;
            var _el$83 = _el$79.nextSibling, _el$84 = _el$83.firstChild, _el$85 = _el$84.firstChild, _el$86 = _el$85.firstChild, _el$87 = _el$86.nextSibling, _el$88 = _el$87.nextSibling, _el$89 = _el$88.nextSibling, _el$90 = _el$89.nextSibling, [_el$91, _co$18] = getNextMarker(_el$90.nextSibling), _el$92 = _el$84.nextSibling, _el$93 = _el$83.nextSibling, [_el$94, _co$19] = getNextMarker(_el$93.nextSibling);
            insert(_el$79, () => i18n.t("bench.detail.labels.runs"), _el$82, _co$17);
            insert(_el$86, () => i18n.t("bench.detail.table.run"));
            insert(_el$87, () => i18n.t("bench.detail.table.score"));
            insert(_el$88, () => i18n.t("bench.detail.table.cost"));
            insert(_el$89, () => i18n.t("bench.detail.table.duration"));
            insert(_el$85, createComponent(For, {
              get each() {
                return task().runs[0]?.scoreDetails;
              },
              children: (detail) => (() => {
                var _el$106 = getNextElement(_tmpl$0), _el$109 = _el$106.firstChild, [_el$110, _co$23] = getNextMarker(_el$109.nextSibling), _el$107 = _el$110.nextSibling, _el$111 = _el$107.nextSibling, [_el$112, _co$24] = getNextMarker(_el$111.nextSibling);
                _el$112.nextSibling;
                insert(_el$106, () => detail.criterion, _el$110, _co$23);
                insert(_el$106, () => detail.weight, _el$112, _co$24);
                return _el$106;
              })()
            }), _el$91, _co$18);
            insert(_el$92, createComponent(For, {
              get each() {
                return task().runs;
              },
              children: (run, index) => (() => {
                var _el$113 = getNextElement(_tmpl$1), _el$114 = _el$113.firstChild, _el$115 = _el$114.nextSibling, _el$119 = _el$115.firstChild, [_el$120, _co$25] = getNextMarker(_el$119.nextSibling), _el$116 = _el$120.nextSibling, _el$121 = _el$116.nextSibling, [_el$122, _co$26] = getNextMarker(_el$121.nextSibling), _el$117 = _el$122.nextSibling, _el$123 = _el$117.nextSibling, [_el$124, _co$27] = getNextMarker(_el$123.nextSibling);
                _el$124.nextSibling;
                var _el$125 = _el$115.nextSibling, _el$126 = _el$125.nextSibling, _el$127 = _el$126.nextSibling, [_el$128, _co$28] = getNextMarker(_el$127.nextSibling);
                insert(_el$114, () => index() + 1);
                insert(_el$115, () => run.score.final.toFixed(3), _el$120, _co$25);
                insert(_el$115, () => run.score.base.toFixed(3), _el$122, _co$26);
                insert(_el$115, () => run.score.penalty.toFixed(3), _el$124, _co$27);
                insert(_el$125, (() => {
                  var _c$3 = memo(() => !!run.usage?.cost);
                  return () => _c$3() ? `$${run.usage.cost.toFixed(4)}` : i18n.t("bench.detail.na");
                })());
                insert(_el$126, (() => {
                  var _c$4 = memo(() => !!run.duration);
                  return () => _c$4() ? formatDuration(run.duration) : i18n.t("bench.detail.na");
                })());
                insert(_el$113, createComponent(For, {
                  get each() {
                    return run.scoreDetails;
                  },
                  children: (detail) => (() => {
                    var _el$129 = getNextElement(_tmpl$10);
                    insert(_el$129, createComponent(For, {
                      get each() {
                        return detail.judges;
                      },
                      children: (judge) => (() => {
                        var _el$130 = getNextElement(_tmpl$11);
                        insert(_el$130, (() => {
                          var _c$5 = memo(() => judge.score === 1);
                          return () => _c$5() ? "✓" : memo(() => judge.score === 0)() ? "✗" : judge.score;
                        })());
                        createRenderEffect((_$p) => setStyleProperty(_el$130, "color", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit"));
                        return _el$130;
                      })()
                    }));
                    return _el$129;
                  })()
                }), _el$128, _co$28);
                return _el$113;
              })()
            }));
            insert(_el$78, createComponent(For, {
              get each() {
                return task().runs;
              },
              children: (run, index) => (() => {
                var _el$131 = getNextElement(_tmpl$12), _el$132 = _el$131.firstChild, _el$133 = _el$132.nextSibling, _el$134 = _el$133.firstChild, _el$136 = _el$134.firstChild, [_el$137, _co$29] = getNextMarker(_el$136.nextSibling);
                _el$137.nextSibling;
                var _el$144 = _el$134.nextSibling, [_el$145, _co$30] = getNextMarker(_el$144.nextSibling), _el$138 = _el$145.nextSibling, _el$146 = _el$138.nextSibling, [_el$147, _co$31] = getNextMarker(_el$146.nextSibling), _el$139 = _el$147.nextSibling, _el$148 = _el$139.nextSibling, [_el$149, _co$32] = getNextMarker(_el$148.nextSibling), _el$140 = _el$149.nextSibling, _el$150 = _el$140.nextSibling, [_el$151, _co$33] = getNextMarker(_el$150.nextSibling), _el$142 = _el$151.nextSibling, _el$152 = _el$142.nextSibling, [_el$153, _co$34] = getNextMarker(_el$152.nextSibling);
                _el$153.nextSibling;
                var _el$154 = _el$133.nextSibling, [_el$155, _co$35] = getNextMarker(_el$154.nextSibling);
                insert(_el$132, () => i18n.t("bench.detail.run.title", {
                  n: index() + 1
                }));
                insert(_el$134, () => i18n.t("bench.detail.labels.score"), _el$137, _co$29);
                insert(_el$133, () => run.score.final.toFixed(3), _el$145, _co$30);
                insert(_el$133, () => i18n.t("bench.detail.labels.base"), _el$147, _co$31);
                insert(_el$133, () => run.score.base.toFixed(3), _el$149, _co$32);
                insert(_el$133, () => i18n.t("bench.detail.labels.penalty"), _el$151, _co$33);
                insert(_el$133, () => run.score.penalty.toFixed(3), _el$153, _co$34);
                insert(_el$131, createComponent(For, {
                  get each() {
                    return run.scoreDetails;
                  },
                  children: (detail) => (() => {
                    var _el$156 = getNextElement(_tmpl$13), _el$157 = _el$156.firstChild, _el$162 = _el$157.firstChild, [_el$163, _co$36] = getNextMarker(_el$162.nextSibling), _el$158 = _el$163.nextSibling, _el$164 = _el$158.nextSibling, [_el$165, _co$37] = getNextMarker(_el$164.nextSibling), _el$159 = _el$165.nextSibling, _el$166 = _el$159.nextSibling, [_el$167, _co$38] = getNextMarker(_el$166.nextSibling), _el$160 = _el$167.nextSibling, _el$168 = _el$160.nextSibling, [_el$169, _co$39] = getNextMarker(_el$168.nextSibling), _el$170 = _el$157.nextSibling, [_el$171, _co$40] = getNextMarker(_el$170.nextSibling);
                    insert(_el$157, () => detail.criterion, _el$163, _co$36);
                    insert(_el$157, () => i18n.t("bench.detail.labels.weight"), _el$165, _co$37);
                    insert(_el$157, () => detail.weight, _el$167, _co$38);
                    insert(_el$157, createComponent(For, {
                      get each() {
                        return detail.judges;
                      },
                      children: (judge) => (() => {
                        var _el$172 = getNextElement(_tmpl$11);
                        insert(_el$172, (() => {
                          var _c$6 = memo(() => judge.score === 1);
                          return () => _c$6() ? "✓" : memo(() => judge.score === 0)() ? "✗" : judge.score;
                        })());
                        createRenderEffect((_$p) => setStyleProperty(_el$172, "color", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit"));
                        return _el$172;
                      })()
                    }), _el$169, _co$39);
                    insert(_el$156, createComponent(Show, {
                      get when() {
                        return memo(() => !!detail.judges)() && detail.judges.length > 0;
                      },
                      get children() {
                        return createComponent(For, {
                          get each() {
                            return detail.judges;
                          },
                          children: (judge) => {
                            const [expanded, setExpanded] = createSignal(false);
                            return (() => {
                              var _el$173 = getNextElement(_tmpl$15), _el$174 = _el$173.firstChild, _el$175 = _el$174.firstChild, _el$176 = _el$175.nextSibling, _el$177 = _el$176.nextSibling, _el$178 = _el$177.nextSibling, [_el$179, _co$41] = getNextMarker(_el$178.nextSibling), _el$181 = _el$174.nextSibling, [_el$182, _co$42] = getNextMarker(_el$181.nextSibling);
                              _el$174.$$click = () => setExpanded(!expanded());
                              insert(_el$175, () => expanded() ? "▼" : "▶");
                              insert(_el$176, (() => {
                                var _c$7 = memo(() => judge.score === 1);
                                return () => _c$7() ? "✓" : memo(() => judge.score === 0)() ? "✗" : judge.score;
                              })());
                              insert(_el$174, () => judge.judge, _el$179, _co$41);
                              insert(_el$173, createComponent(Show, {
                                get when() {
                                  return expanded();
                                },
                                get children() {
                                  var _el$180 = getNextElement(_tmpl$14);
                                  insert(_el$180, () => judge.rationale);
                                  return _el$180;
                                }
                              }), _el$182, _co$42);
                              createRenderEffect((_$p) => setStyleProperty(_el$176, "color", judge.score === 1 ? "green" : judge.score === 0 ? "red" : "inherit"));
                              runHydrationEvents();
                              return _el$173;
                            })();
                          }
                        });
                      }
                    }), _el$171, _co$40);
                    return _el$156;
                  })()
                }), _el$155, _co$35);
                return _el$131;
              })()
            }), _el$94, _co$19);
            return _el$78;
          }
        }), memo(() => (() => {
          const [jsonExpanded, setJsonExpanded] = createSignal(false);
          return (() => {
            var _el$183 = getNextElement(_tmpl$17), _el$184 = _el$183.firstChild, _el$185 = _el$184.firstChild, _el$186 = _el$185.nextSibling, [_el$187, _co$43] = getNextMarker(_el$186.nextSibling), _el$189 = _el$184.nextSibling, [_el$190, _co$44] = getNextMarker(_el$189.nextSibling);
            _el$184.$$click = () => setJsonExpanded(!jsonExpanded());
            insert(_el$185, () => jsonExpanded() ? "▼" : "▶");
            insert(_el$184, () => i18n.t("bench.detail.rawJson"), _el$187, _co$43);
            insert(_el$183, createComponent(Show, {
              get when() {
                return jsonExpanded();
              },
              get children() {
                var _el$188 = getNextElement(_tmpl$16);
                insert(_el$188, () => JSON.stringify(task(), null, 2));
                return _el$188;
              }
            }), _el$190, _co$44);
            runHydrationEvents();
            return _el$183;
          })();
        })())];
      }
    }));
    return _el$;
  })();
}
delegateEvents(["click"]);
export {
  BenchDetail as default
};
