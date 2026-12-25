import { renameSync, writeFileSync } from "node:fs";
const input = await new Response(process.stdin).text();
const types = new Map<string, string>();
for (const line of input.split("\n")) {
  if (!line.startsWith("+") || line.startsWith("+++")) continue;
  const obj = JSON.parse(line.slice(1)) as Record<string, unknown>;
  for (const [k, v] of Object.entries(obj)) types.set(k, typeof v);
}
const rows = ["field,type", ...[...types.entries()].sort().map(([k, v]) => `${k},${v}`)];
writeFileSync("schema.csv.tmp", rows.join("\n") + "\n");
renameSync("schema.csv.tmp", "schema.csv");