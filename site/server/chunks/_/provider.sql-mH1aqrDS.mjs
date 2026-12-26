import { g3 as mysqlTable, h7 as timestamps, hD as workspaceColumns, h6 as text, hB as varchar, hE as workspaceIndexes, hg as uniqueIndex } from "./entry-server.mjs";
const ProviderTable = mysqlTable("provider", {
  ...workspaceColumns,
  ...timestamps,
  provider: varchar("provider", {
    length: 64
  }).notNull(),
  credentials: text("credentials").notNull()
}, (table) => [...workspaceIndexes(table), uniqueIndex("workspace_provider").on(table.workspaceID, table.provider)]);
export {
  ProviderTable as P
};
