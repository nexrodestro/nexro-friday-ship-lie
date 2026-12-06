import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My rollback plan is me, awake, watching the deploy log. A plan with a single point of failure: me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
