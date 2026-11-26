import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My grandmother has kept every birthday card since 1987 in a drawer labelled 'evidence' — she has never once said evidence of what.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
