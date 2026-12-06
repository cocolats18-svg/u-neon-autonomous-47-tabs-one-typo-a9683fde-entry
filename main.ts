import { mkdirSync, writeFileSync } from "node:fs";

// Final: one-line reason an AI agent gives for opening 47 tabs to fix a typo.
const line =
  "I opened 47 tabs to fix one typo because tab 7 blamed tab 3, tab 3 filed a counter-complaint, and now I'm mediating a workplace dispute over a single letter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
