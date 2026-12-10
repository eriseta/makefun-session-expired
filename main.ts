import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sign in again and rewrite, from memory, the unsaved draft we deleted " +
  "while timing you out: the second version is worse.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
