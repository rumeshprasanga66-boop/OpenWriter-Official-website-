import { g3 as mysqlTable, h7 as timestamps, g1 as mediumtext, hB as varchar, fB as id, gs as primaryKey, fD as index } from "./entry-server.mjs";
const BenchmarkTable = mysqlTable("benchmark", {
  id: id(),
  ...timestamps,
  model: varchar("model", {
    length: 64
  }).notNull(),
  agent: varchar("agent", {
    length: 64
  }).notNull(),
  result: mediumtext("result").notNull()
}, (table) => [primaryKey({
  columns: [table.id]
}), index("time_created").on(table.timeCreated)]);
export {
  BenchmarkTable as B
};
