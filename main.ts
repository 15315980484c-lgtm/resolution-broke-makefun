import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My resolution: save $500 a month. Jan 1, 9:14 a.m.: I bought a $212 budget planner, plus a $7 latte to toast my discipline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
