import { g3 as mysqlTable, h7 as timestamps, hD as workspaceColumns, hB as varchar, hE as workspaceIndexes, hg as uniqueIndex, cZ as _enum, gd as object, gc as number, ez as array, gx as record, ey as any, gY as string, eE as boolean, hf as union, fl as fn, bb as Resource, aN as Actor, aU as Database, ex as and, ff as eq, aZ as Identifier, et as _void } from "./entry-server.mjs";
const ModelTable = mysqlTable("model", {
  ...workspaceColumns,
  ...timestamps,
  model: varchar("model", {
    length: 64
  }).notNull()
}, (table) => [...workspaceIndexes(table), uniqueIndex("model_workspace_model").on(table.workspaceID, table.model)]);
var ZenData;
((ZenData2) => {
  const FormatSchema = _enum(["anthropic", "google", "openai", "oa-compat"]);
  const ModelCostSchema = object({
    input: number(),
    output: number(),
    cacheRead: number().optional(),
    cacheWrite5m: number().optional(),
    cacheWrite1h: number().optional()
  });
  const ModelSchema = object({
    name: string(),
    cost: ModelCostSchema,
    costMultiplier: number().default(1),
    cost200K: ModelCostSchema.optional(),
    costPeak: ModelCostSchema.optional(),
    allowAnonymous: boolean().optional(),
    byokProvider: _enum(["openai", "anthropic", "google"]).optional(),
    stickyProvider: _enum(["strict", "prefer"]).optional(),
    trialProvider: string().optional(),
    trialEnded: boolean().optional(),
    fallbackProvider: string().optional(),
    rateLimit: number().optional(),
    providers: array(object({
      id: string(),
      model: string(),
      priority: number().optional(),
      tpmLimit: number().optional(),
      tpsGoal: number().optional(),
      budgetPriority: number().optional(),
      budgetContribution: number().optional(),
      weight: number().optional(),
      disabled: boolean().optional(),
      storeModel: string().optional(),
      payloadModifier: record(string(), any()).optional()
    }))
  });
  const ProviderSchema = object({
    displayName: string().optional(),
    api: string(),
    apiKey: union([string(), record(string(), string())]),
    format: FormatSchema.optional(),
    headerModifier: record(string(), any()).optional(),
    payloadModifier: record(string(), any()).optional(),
    adjustCacheUsage: boolean().optional(),
    budget: number().optional()
  });
  const ModelsSchema = object({
    zenModels: record(string(), union([ModelSchema, array(ModelSchema.extend({
      formatFilter: FormatSchema
    }))])),
    liteModels: record(string(), union([ModelSchema, array(ModelSchema.extend({
      formatFilter: FormatSchema
    }))])),
    providers: record(string(), ProviderSchema)
  });
  ZenData2.validate = fn(ModelsSchema, (input) => {
    return input;
  });
  ZenData2.list = fn(_enum(["lite", "full"]), (modelList) => {
    const json = JSON.parse(Resource.ZEN_MODELS1.value + Resource.ZEN_MODELS2.value + Resource.ZEN_MODELS3.value + Resource.ZEN_MODELS4.value + Resource.ZEN_MODELS5.value + Resource.ZEN_MODELS6.value + Resource.ZEN_MODELS7.value + Resource.ZEN_MODELS8.value + Resource.ZEN_MODELS9.value + Resource.ZEN_MODELS10.value + Resource.ZEN_MODELS11.value + Resource.ZEN_MODELS12.value + Resource.ZEN_MODELS13.value + Resource.ZEN_MODELS14.value + Resource.ZEN_MODELS15.value + Resource.ZEN_MODELS16.value + Resource.ZEN_MODELS17.value + Resource.ZEN_MODELS18.value + Resource.ZEN_MODELS19.value + Resource.ZEN_MODELS20.value + Resource.ZEN_MODELS21.value + Resource.ZEN_MODELS22.value + Resource.ZEN_MODELS23.value + Resource.ZEN_MODELS24.value + Resource.ZEN_MODELS25.value + Resource.ZEN_MODELS26.value + Resource.ZEN_MODELS27.value + Resource.ZEN_MODELS28.value + Resource.ZEN_MODELS29.value + Resource.ZEN_MODELS30.value);
    const {
      zenModels,
      liteModels,
      providers
    } = ModelsSchema.parse(json);
    const compositeProviders = Object.fromEntries(Object.entries(providers).map(([id, provider]) => [id, typeof provider.apiKey === "string" ? [{
      id,
      key: provider.apiKey
    }] : Object.entries(provider.apiKey).map(([kid, key]) => ({
      id: `${id}.${kid}`,
      key
    }))]));
    return {
      providers: Object.fromEntries(Object.entries(providers).flatMap(([providerId, provider]) => compositeProviders[providerId].map((p) => [p.id, {
        ...provider,
        apiKey: p.key
      }]))),
      models: (() => {
        const normalize = (model) => {
          const providers2 = model.providers.map((p) => ({
            ...p,
            priority: p.priority ?? Infinity,
            weight: p.weight ?? 1
          }));
          const composite = providers2.find((p) => compositeProviders[p.id].length > 1);
          if (!composite) return {
            trialProvider: model.trialProvider ? [model.trialProvider] : void 0,
            providers: providers2
          };
          const weightMulti = compositeProviders[composite.id].length;
          return {
            trialProvider: (() => {
              if (!model.trialProvider) return void 0;
              if (model.trialProvider === composite.id) return compositeProviders[composite.id].map((p) => p.id);
              return [model.trialProvider];
            })(),
            providers: providers2.flatMap((p) => p.id === composite.id ? compositeProviders[p.id].map((sub) => ({
              ...p,
              id: sub.id
            })) : [{
              ...p,
              weight: p.weight * weightMulti
            }])
          };
        };
        return Object.fromEntries(Object.entries(modelList === "lite" ? liteModels : zenModels).map(([modelId, model]) => {
          const n = Array.isArray(model) ? model.map((m) => ({
            ...m,
            ...normalize(m)
          })) : {
            ...model,
            ...normalize(model)
          };
          return [modelId, n];
        }));
      })()
    };
  });
})(ZenData || (ZenData = {}));
var Model;
((Model2) => {
  Model2.enable = fn(object({
    model: string()
  }), ({
    model
  }) => {
    Actor.assertAdmin();
    return Database.use((db) => db.delete(ModelTable).where(and(eq(ModelTable.workspaceID, Actor.workspace()), eq(ModelTable.model, model))));
  });
  Model2.disable = fn(object({
    model: string()
  }), ({
    model
  }) => {
    Actor.assertAdmin();
    return Database.use((db) => db.insert(ModelTable).values({
      id: Identifier.create("model"),
      workspaceID: Actor.workspace(),
      model
    }).onDuplicateKeyUpdate({
      set: {
        timeDeleted: null
      }
    }));
  });
  Model2.listDisabled = fn(_void(), () => {
    return Database.use((db) => db.select({
      model: ModelTable.model
    }).from(ModelTable).where(eq(ModelTable.workspaceID, Actor.workspace())).then((rows) => rows.map((row) => row.model)));
  });
  Model2.isDisabled = fn(object({
    model: string()
  }), ({
    model
  }) => {
    return Database.use(async (db) => {
      const result = await db.select().from(ModelTable).where(and(eq(ModelTable.workspaceID, Actor.workspace()), eq(ModelTable.model, model))).limit(1);
      return result.length > 0;
    });
  });
})(Model || (Model = {}));
export {
  Model as M,
  ZenData as Z,
  ModelTable as a
};
