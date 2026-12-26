import { readFileSync } from "node:fs";
const lines = readFileSync(process.argv[2] ?? "en.yaml", "utf8").split("\n");
let prev = "";
for (const raw of lines) {
  const [k, v] = raw.split(":").map((s) => s.trim());
  if (!k || v || k === prev) continue;
  prev = k;
  process.stdout.write(`${k}\tmissing\n`);
}