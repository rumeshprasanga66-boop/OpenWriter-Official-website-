import { hr as useParams, gR as ssr, fg as escape, eO as createComponent, bc as Show, gU as ssrHydrationKey, hn as useI18n, eV as createSignal, eS as createMemo, aX as For, gS as ssrAttribute, bf as Switch, b5 as Match, eW as createStore, bi as UsageTable, gQ as sql, aU as Database, ex as and, f$ as lt, fu as gte, ff as eq, a$ as KeyTable, aO as AuthTable, bk as UserTable, gh as or$1, fL as isNull, fC as inArray, aP as Billing, gv as query } from "./entry-server.mjs";
import { c as createServerReference } from "./server-fns-runtime-B1yRqhZT.mjs";
import { w as withActor } from "./auth.withActor-DqiL5wyX.mjs";
import { D as Dropdown } from "./dropdown-siW1he_u.mjs";
import { d as IconBreakdown, g as IconChevronLeft, h as IconChevronRight } from "./icon-jPXYW3P4.mjs";
import { b as Chart, B as BarController, a as BarElement, C as CategoryScale, L as LinearScale, c as plugin_tooltip, p as plugin_legend, s as sum } from "./aggregate-CWNsTZJw.mjs";
import { b as formatDateUTC, a as formatDateForTable, d as querySessionInfo } from "./common-Nu0zwS-I.mjs";
import { c as createAsync } from "./createAsync-NuC5SOD6.mjs";
import "node:buffer";
import "../../index.mjs";
import "node:process";
import "node:async_hooks";
import "cloudflare:workers";
import "node:util";
import "./auth-CM5HiQLR.mjs";
import "./pkce.mjs";
import "./response-BxH_sred.mjs";
const root$1 = "_root_1dzca_1";
const styles$1 = {
  root: root$1
};
var _tmpl$$2 = ["<button", ' data-slot="model-item"><span>', "</span></button>"], _tmpl$2$1 = ["<div", ' data-slot="chart-container"><canvas></canvas></div>'], _tmpl$3$1 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="filter-container"><div data-slot="month-picker"><button data-slot="month-button">', '</button><span data-slot="month-label">', '</span><button data-slot="month-button"', ">", "</button></div><!--$-->", "<!--/--><!--$-->", "<!--/--></div><!--$-->", "<!--/--></section>"], _tmpl$4$1 = ["<div", ' data-component="empty-state"><p>', "</p></div>"];
Chart.register(BarController, BarElement, CategoryScale, LinearScale, plugin_tooltip, plugin_legend);
createServerReference(async function(workspaceID, year, month, tzOffset) {
  return withActor(async () => {
    const timezoneOffset = (() => {
      const m = /^([+-])(\d{2}):(\d{2})$/.exec(tzOffset);
      if (!m) return 0;
      const sign = m[1] === "-" ? -1 : 1;
      return sign * (Number(m[2]) * 60 + Number(m[3])) * 6e4;
    })();
    const monthStartUTC = new Date(Date.UTC(year, month, 1, 0, 0, 0) - timezoneOffset);
    const monthEndUTC = new Date(Date.UTC(year, month + 1, 1, 0, 0, 0) - timezoneOffset);
    const dateExpr = sql`DATE(CONVERT_TZ(${UsageTable.timeCreated}, '+00:00', ${tzOffset}))`;
    const usageData = await Database.use((tx) => tx.select({
      date: dateExpr,
      model: UsageTable.model,
      totalCost: sum(UsageTable.cost),
      keyId: UsageTable.keyID,
      plan: sql`JSON_EXTRACT(${UsageTable.enrichment}, '$.plan')`
    }).from(UsageTable).where(and(eq(UsageTable.workspaceID, workspaceID), gte(UsageTable.timeCreated, monthStartUTC), lt(UsageTable.timeCreated, monthEndUTC))).groupBy(dateExpr, UsageTable.model, UsageTable.keyID, sql`JSON_EXTRACT(${UsageTable.enrichment}, '$.plan')`).then((x) => x.map((r) => ({
      ...r,
      totalCost: r.totalCost ? parseInt(r.totalCost) : 0,
      plan: r.plan
    }))));
    const usageKeyIds = new Set(usageData.map((r) => r.keyId).filter((id) => id !== null));
    const keysData = await Database.use((tx) => tx.select({
      keyId: KeyTable.id,
      keyName: KeyTable.name,
      userEmail: AuthTable.subject,
      timeDeleted: KeyTable.timeDeleted
    }).from(KeyTable).innerJoin(UserTable, and(eq(KeyTable.userID, UserTable.id), eq(KeyTable.workspaceID, UserTable.workspaceID))).innerJoin(AuthTable, and(eq(UserTable.accountID, AuthTable.accountID), eq(AuthTable.provider, "email"))).where(and(eq(KeyTable.workspaceID, workspaceID), usageKeyIds.size > 0 ? or$1(inArray(KeyTable.id, Array.from(usageKeyIds)), isNull(KeyTable.timeDeleted)) : isNull(KeyTable.timeDeleted))).orderBy(AuthTable.subject, KeyTable.name));
    return {
      usage: usageData,
      keys: keysData.map((key) => ({
        id: key.keyId,
        displayName: `${key.userEmail} - ${key.keyName}`,
        deleted: key.timeDeleted !== null
      }))
    };
  }, workspaceID);
}, "15702f3a12ff8bff357f8c2aa154a17e65b746d5f6b96adc9002c86ee0c15205");
const MODEL_COLORS = {
  "claude-sonnet-4-5": "#D4745C",
  "claude-sonnet-4": "#E8B4A4",
  "claude-opus-4": "#C8A098",
  "claude-haiku-4-5": "#F0D8D0",
  "claude-3-5-haiku": "#F8E8E0",
  "gpt-5.1": "#4A90E2",
  "gpt-5.1-codex": "#6BA8F0",
  "gpt-5": "#7DB8F8",
  "gpt-5-codex": "#9FCAFF",
  "gpt-5-nano": "#B8D8FF",
  "grok-code": "#8B5CF6",
  "big-pickle": "#10B981",
  "kimi-k2": "#F59E0B",
  "qwen3-coder": "#EC4899",
  "glm-4.6": "#14B8A6"
};
function getModelColor(model) {
  if (MODEL_COLORS[model]) return MODEL_COLORS[model];
  const hash = model.split("").reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 50%, 65%)`;
}
function formatDateLabel(dateStr) {
  const [, m, d] = dateStr.split("-").map(Number);
  const month = new Date(2e3, m - 1, 1).toLocaleDateString(void 0, {
    month: "short"
  });
  return `${month} ${d.toString().padStart(2, "0")}`;
}
function addOpacityToColor(color, opacity) {
  if (color.startsWith("#")) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  if (color.startsWith("hsl")) return color.replace(")", `, ${opacity})`).replace("hsl", "hsla");
  return color;
}
function GraphSection() {
  useParams();
  const i18n = useI18n();
  Intl.DateTimeFormat().resolvedOptions().timeZone;
  const now = /* @__PURE__ */ new Date();
  const [store, setStore] = createStore({
    data: null,
    year: now.getFullYear(),
    month: now.getMonth(),
    key: null,
    model: null,
    modelDropdownOpen: false,
    keyDropdownOpen: false,
    colorScheme: "light"
  });
  const getModels = createMemo(() => {
    if (!store.data?.usage) return [];
    return Array.from(new Set(store.data.usage.map((row) => row.model))).sort();
  });
  const getDates = createMemo(() => {
    const daysInMonth = new Date(Date.UTC(store.year, store.month + 1, 0)).getUTCDate();
    const yyyy = store.year.toString().padStart(4, "0");
    const mm = (store.month + 1).toString().padStart(2, "0");
    return Array.from({
      length: daysInMonth
    }, (_, i) => {
      const dd = (i + 1).toString().padStart(2, "0");
      return `${yyyy}-${mm}-${dd}`;
    });
  });
  const getKeyName = (keyID) => {
    if (!keyID || !store.data?.keys) return i18n.t("workspace.cost.allKeys");
    const found = store.data.keys.find((k) => k.id === keyID);
    if (!found) return i18n.t("workspace.cost.allKeys");
    return found.deleted ? `${found.displayName} ${i18n.t("workspace.cost.deletedSuffix")}` : found.displayName;
  };
  const formatMonthYear = () => new Date(store.year, store.month, 1).toLocaleDateString(void 0, {
    month: "long",
    year: "numeric"
  });
  const isCurrentMonth = () => store.year === now.getFullYear() && store.month === now.getMonth();
  const chartConfig = createMemo(() => {
    const data = store.data;
    const dates = getDates();
    if (!data?.usage?.length) return null;
    store.colorScheme;
    const styles2 = getComputedStyle(document.documentElement);
    const colorTextMuted = styles2.getPropertyValue("--color-text-muted").trim();
    const colorBorderMuted = styles2.getPropertyValue("--color-border-muted").trim();
    const colorBgElevated = styles2.getPropertyValue("--color-bg-elevated").trim();
    const colorText = styles2.getPropertyValue("--color-text").trim();
    const colorTextSecondary = styles2.getPropertyValue("--color-text-secondary").trim();
    const colorBorder = styles2.getPropertyValue("--color-border").trim();
    const subSuffix = ` (${i18n.t("workspace.cost.subscriptionShort")})`;
    const liteSuffix = " (go)";
    const dailyDataRegular = /* @__PURE__ */ new Map();
    const dailyDataSub = /* @__PURE__ */ new Map();
    const dailyDataLite = /* @__PURE__ */ new Map();
    for (const dateKey of dates) {
      dailyDataRegular.set(dateKey, /* @__PURE__ */ new Map());
      dailyDataSub.set(dateKey, /* @__PURE__ */ new Map());
      dailyDataLite.set(dateKey, /* @__PURE__ */ new Map());
    }
    data.usage.filter((row) => store.key ? row.keyId === store.key : true).forEach((row) => {
      const targetMap = row.plan === "sub" ? dailyDataSub : row.plan === "lite" ? dailyDataLite : dailyDataRegular;
      const dayMap = targetMap.get(row.date);
      if (!dayMap) return;
      dayMap.set(row.model, (dayMap.get(row.model) ?? 0) + row.totalCost);
    });
    const filteredModels = store.model === null ? getModels() : [store.model];
    const datasets = [...filteredModels.filter((model) => dates.some((date) => (dailyDataRegular.get(date)?.get(model) || 0) > 0)).map((model) => {
      const color = getModelColor(model);
      return {
        label: model,
        data: dates.map((date) => (dailyDataRegular.get(date)?.get(model) || 0) / 1e8),
        backgroundColor: color,
        hoverBackgroundColor: color,
        borderWidth: 0,
        stack: "usage"
      };
    }), ...filteredModels.filter((model) => dates.some((date) => (dailyDataSub.get(date)?.get(model) || 0) > 0)).map((model) => {
      const color = getModelColor(model);
      return {
        label: `${model}${subSuffix}`,
        data: dates.map((date) => (dailyDataSub.get(date)?.get(model) || 0) / 1e8),
        backgroundColor: addOpacityToColor(color, 0.5),
        hoverBackgroundColor: addOpacityToColor(color, 0.7),
        borderWidth: 1,
        borderColor: color,
        stack: "subscription"
      };
    }), ...filteredModels.filter((model) => dates.some((date) => (dailyDataLite.get(date)?.get(model) || 0) > 0)).map((model) => {
      const color = getModelColor(model);
      return {
        label: `${model}${liteSuffix}`,
        data: dates.map((date) => (dailyDataLite.get(date)?.get(model) || 0) / 1e8),
        backgroundColor: addOpacityToColor(color, 0.35),
        hoverBackgroundColor: addOpacityToColor(color, 0.55),
        borderWidth: 1,
        borderColor: addOpacityToColor(color, 0.7),
        borderDash: [4, 2],
        stack: "lite"
      };
    })];
    return {
      type: "bar",
      data: {
        labels: dates.map(formatDateLabel),
        datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            stacked: true,
            grid: {
              display: false
            },
            ticks: {
              maxRotation: 0,
              autoSkipPadding: 20,
              color: colorTextMuted,
              font: {
                family: "monospace",
                size: 11
              }
            }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            grid: {
              color: colorBorderMuted
            },
            ticks: {
              color: colorTextMuted,
              font: {
                family: "monospace",
                size: 11
              },
              callback: (value) => {
                const num = Number(value);
                return num >= 1e3 ? `$${(num / 1e3).toFixed(1)}k` : `$${num.toFixed(0)}`;
              }
            }
          }
        },
        plugins: {
          tooltip: {
            mode: "index",
            intersect: false,
            backgroundColor: colorBgElevated,
            titleColor: colorText,
            bodyColor: colorTextSecondary,
            borderColor: colorBorder,
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            filter: (item) => (item.parsed.y ?? 0) > 0,
            callbacks: {
              label: (context) => `${context.dataset.label}: $${(context.parsed.y ?? 0).toFixed(2)}`
            }
          },
          legend: {
            display: true,
            position: "bottom",
            labels: {
              color: colorTextSecondary,
              font: {
                size: 12
              },
              padding: 16,
              boxWidth: 16,
              boxHeight: 16,
              usePointStyle: false
            },
            onHover: (event, legendItem, legend) => {
              const chart = legend.chart;
              chart.data.datasets?.forEach((dataset, i) => {
                const meta = chart.getDatasetMeta(i);
                const label = dataset.label || "";
                const isSub = label.endsWith(subSuffix);
                const isLite = label.endsWith(liteSuffix);
                const model = isSub ? label.slice(0, -subSuffix.length) : isLite ? label.slice(0, -liteSuffix.length) : label;
                const baseColor = getModelColor(model);
                const originalColor = isSub ? addOpacityToColor(baseColor, 0.5) : isLite ? addOpacityToColor(baseColor, 0.35) : baseColor;
                const color = i === legendItem.datasetIndex ? originalColor : addOpacityToColor(baseColor, 0.15);
                meta.data.forEach((bar) => {
                  bar.options.backgroundColor = color;
                });
              });
              chart.update("none");
            },
            onLeave: (event, legendItem, legend) => {
              const chart = legend.chart;
              chart.data.datasets?.forEach((dataset, i) => {
                const meta = chart.getDatasetMeta(i);
                const label = dataset.label || "";
                const isSub = label.endsWith(subSuffix);
                const isLite = label.endsWith(liteSuffix);
                const model = isSub ? label.slice(0, -subSuffix.length) : isLite ? label.slice(0, -liteSuffix.length) : label;
                const baseColor = getModelColor(model);
                const color = isSub ? addOpacityToColor(baseColor, 0.5) : isLite ? addOpacityToColor(baseColor, 0.35) : baseColor;
                meta.data.forEach((bar) => {
                  bar.options.backgroundColor = color;
                });
              });
              chart.update("none");
            }
          }
        }
      }
    };
  });
  return ssr(_tmpl$3$1, ssrHydrationKey() + ssrAttribute("class", escape(styles$1.root, true), false), escape(i18n.t("workspace.cost.title")), escape(i18n.t("workspace.cost.subtitle")), escape(createComponent(IconChevronLeft, {})), escape(formatMonthYear()), ssrAttribute("disabled", isCurrentMonth(), true), escape(createComponent(IconChevronRight, {})), escape(createComponent(Dropdown, {
    get trigger() {
      return store.model === null ? i18n.t("workspace.cost.allModels") : store.model;
    },
    get open() {
      return store.modelDropdownOpen;
    },
    onOpenChange: (open) => setStore({
      modelDropdownOpen: open
    }),
    get children() {
      return [ssr(_tmpl$$2, ssrHydrationKey(), escape(i18n.t("workspace.cost.allModels"))), createComponent(For, {
        get each() {
          return getModels();
        },
        children: (model) => ssr(_tmpl$$2, ssrHydrationKey(), escape(model))
      })];
    }
  })), escape(createComponent(Dropdown, {
    get trigger() {
      return getKeyName(store.key);
    },
    get open() {
      return store.keyDropdownOpen;
    },
    onOpenChange: (open) => setStore({
      keyDropdownOpen: open
    }),
    get children() {
      return [ssr(_tmpl$$2, ssrHydrationKey(), escape(i18n.t("workspace.cost.allKeys"))), createComponent(For, {
        get each() {
          return store.data?.keys || [];
        },
        children: (key) => ssr(_tmpl$$2, ssrHydrationKey(), key.deleted ? `${escape(key.displayName)} ${escape(i18n.t("workspace.cost.deletedSuffix"))}` : escape(key.displayName))
      })];
    }
  })), escape(createComponent(Show, {
    get when() {
      return chartConfig();
    },
    get fallback() {
      return ssr(_tmpl$4$1, ssrHydrationKey(), escape(i18n.t("workspace.cost.empty")));
    },
    get children() {
      return ssr(_tmpl$2$1, ssrHydrationKey());
    }
  })));
}
const root = "_root_1iuc6_1";
const styles = {
  root
};
var _tmpl$$1 = ["<table", ' data-slot="usage-table-element"><thead><tr><th>', "</th><th>", "</th><th>", "</th><th>", "</th><th>", "</th><th>", "</th></tr></thead><tbody>", "</tbody></table>"], _tmpl$2 = ["<div", ' data-slot="pagination"><button', ">", "</button><button", ">", "</button></div>"], _tmpl$3 = ["<section", '><div data-slot="section-title"><h2>', "</h2><p>", '</p></div><div data-slot="usage-table">', "</div></section>"], _tmpl$4 = ["<div", ' data-component="empty-state"><p>', "</p></div>"], _tmpl$5 = ["<div", ' data-slot="breakdown-row"><span data-slot="breakdown-label">', '</span><span data-slot="breakdown-value">', "</span></div>"], _tmpl$6 = ["<div", ' data-slot="breakdown-popup"><div data-slot="breakdown-row"><span data-slot="breakdown-label">', '</span><span data-slot="breakdown-value">', '</span></div><div data-slot="breakdown-row"><span data-slot="breakdown-label">', '</span><span data-slot="breakdown-value">', "</span></div><!--$-->", "<!--/--></div>"], _tmpl$7 = ["<div", ' data-slot="breakdown-popup"><div data-slot="breakdown-row"><span data-slot="breakdown-label">', '</span><span data-slot="breakdown-value">', '</span></div><div data-slot="breakdown-row"><span data-slot="breakdown-label">', '</span><span data-slot="breakdown-value">', "</span></div></div>"], _tmpl$8 = ["<tr", '><td data-slot="usage-date"', ">", '</td><td data-slot="usage-model">', '</td><td data-slot="usage-tokens"><div data-slot="tokens-with-breakdown"><button data-slot="breakdown-button">', "</button><span>", "</span><!--$-->", '<!--/--></div></td><td data-slot="usage-tokens"><div data-slot="tokens-with-breakdown"><button data-slot="breakdown-button">', "</button><span>", "</span><!--$-->", '<!--/--></div></td><td data-slot="usage-cost">', '</td><td data-slot="usage-session">', "</td></tr>"];
const PAGE_SIZE = 50;
const getUsageInfo_1 = createServerReference(async function(workspaceID, page) {
  return withActor(async () => {
    return await Billing.usages(page, PAGE_SIZE);
  }, workspaceID);
}, "bfd684bfc2e4eed05cd0b518f5e4eafd3f3376e3938abb9e536e7c03df831e5c");
const getUsageInfo = getUsageInfo_1;
const queryUsageInfo = query(getUsageInfo, "usage.list");
function UsageSection() {
  const params = useParams();
  const i18n = useI18n();
  createAsync(() => queryUsageInfo(params.id, 0));
  const [store] = createStore({
    page: 0,
    usage: []
  });
  const [openBreakdownId, setOpenBreakdownId] = createSignal(null);
  const hasResults = createMemo(() => store.usage && store.usage.length > 0);
  const canGoPrev = createMemo(() => store.page > 0);
  const canGoNext = createMemo(() => store.usage && store.usage.length === PAGE_SIZE);
  const calculateTotalInputTokens = (u) => {
    return u.inputTokens + (u.cacheReadTokens ?? 0) + (u.cacheWrite5mTokens ?? 0) + (u.cacheWrite1hTokens ?? 0);
  };
  const calculateTotalOutputTokens = (u) => {
    return u.outputTokens;
  };
  return ssr(_tmpl$3, ssrHydrationKey() + ssrAttribute("class", escape(styles.root, true), false), escape(i18n.t("workspace.usage.title")), escape(i18n.t("workspace.usage.subtitle")), escape(createComponent(Show, {
    get when() {
      return hasResults();
    },
    get fallback() {
      return ssr(_tmpl$4, ssrHydrationKey(), escape(i18n.t("workspace.usage.empty")));
    },
    get children() {
      return [ssr(_tmpl$$1, ssrHydrationKey(), escape(i18n.t("workspace.usage.table.date")), escape(i18n.t("workspace.usage.table.model")), escape(i18n.t("workspace.usage.table.input")), escape(i18n.t("workspace.usage.table.output")), escape(i18n.t("workspace.usage.table.cost")), escape(i18n.t("workspace.usage.table.session")), escape(createComponent(For, {
        get each() {
          return store.usage;
        },
        children: (usage2, index2) => {
          const date = createMemo(() => new Date(usage2.timeCreated));
          const totalInputTokens = createMemo(() => calculateTotalInputTokens(usage2));
          const totalOutputTokens = createMemo(() => calculateTotalOutputTokens(usage2));
          const inputBreakdownId = `input-breakdown-${index2()}`;
          const outputBreakdownId = `output-breakdown-${index2()}`;
          const isInputOpen = createMemo(() => openBreakdownId() === inputBreakdownId);
          const isOutputOpen = createMemo(() => openBreakdownId() === outputBreakdownId);
          const isClaude = usage2.model.toLowerCase().includes("claude");
          return ssr(_tmpl$8, ssrHydrationKey(), ssrAttribute("title", escape(formatDateUTC(date()), true), false), escape(formatDateForTable(date())), escape(usage2.model), escape(createComponent(IconBreakdown, {})), escape(totalInputTokens()), escape(createComponent(Show, {
            get when() {
              return isInputOpen();
            },
            get children() {
              return ssr(_tmpl$6, ssrHydrationKey(), escape(i18n.t("workspace.usage.breakdown.input")), escape(usage2.inputTokens), escape(i18n.t("workspace.usage.breakdown.cacheRead")), escape(usage2.cacheReadTokens ?? 0), escape(createComponent(Show, {
                when: isClaude,
                get children() {
                  return ssr(_tmpl$5, ssrHydrationKey(), escape(i18n.t("workspace.usage.breakdown.cacheWrite")), escape(usage2.cacheWrite5mTokens ?? 0));
                }
              })));
            }
          })), escape(createComponent(IconBreakdown, {})), escape(totalOutputTokens()), escape(createComponent(Show, {
            get when() {
              return isOutputOpen();
            },
            get children() {
              return ssr(_tmpl$7, ssrHydrationKey(), escape(i18n.t("workspace.usage.breakdown.output")), escape(usage2.outputTokens), escape(i18n.t("workspace.usage.breakdown.reasoning")), escape(usage2.reasoningTokens ?? 0));
            }
          })), escape(createComponent(Switch, {
            get fallback() {
              return ["$", ((usage2.cost ?? 0) / 1e8).toFixed(4)];
            },
            get children() {
              return [createComponent(Match, {
                get when() {
                  return usage2.enrichment?.plan === "sub";
                },
                get children() {
                  return i18n.t("workspace.usage.subscription", {
                    amount: ((usage2.cost ?? 0) / 1e8).toFixed(4)
                  });
                }
              }), createComponent(Match, {
                get when() {
                  return usage2.enrichment?.plan === "lite";
                },
                get children() {
                  return i18n.t("workspace.usage.lite", {
                    amount: ((usage2.cost ?? 0) / 1e8).toFixed(4)
                  });
                }
              }), createComponent(Match, {
                get when() {
                  return usage2.enrichment?.plan === "byok";
                },
                get children() {
                  return i18n.t("workspace.usage.byok", {
                    amount: ((usage2.cost ?? 0) / 1e8).toFixed(4)
                  });
                }
              })];
            }
          })), escape(usage2.sessionID?.slice(-8) ?? "-"));
        }
      }))), createComponent(Show, {
        get when() {
          return canGoPrev() || canGoNext();
        },
        get children() {
          return ssr(_tmpl$2, ssrHydrationKey(), ssrAttribute("disabled", !canGoPrev(), true), escape(createComponent(IconChevronLeft, {})), ssrAttribute("disabled", !canGoNext(), true), escape(createComponent(IconChevronRight, {})));
        }
      })];
    }
  })));
}
var _tmpl$ = ["<div", ' data-page="workspace-[id]"><div data-slot="sections"><!--$-->', "<!--/--><!--$-->", "<!--/--></div></div>"];
const id$$ = "src/routes/workspace/[id]/usage/index.tsx?pick=default&pick=$css";
function index() {
  const params = useParams();
  const user = createAsync(() => querySessionInfo(params.id));
  return ssr(_tmpl$, ssrHydrationKey(), escape(createComponent(Show, {
    get when() {
      return user()?.isAdmin;
    },
    get children() {
      return createComponent(GraphSection, {});
    }
  })), escape(createComponent(UsageSection, {})));
}
export {
  index as default,
  id$$
};
