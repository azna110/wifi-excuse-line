import { mkdirSync, writeFileSync } from "node:fs";

// One funny line, in the router's own voice: the excuse your Wi-Fi gave
// for dropping the connection. Written to /output/entry.txt.
const line =
  "I didn't drop you — I just got tired of carrying 47 devices, a doorbell, and your neighbour's smart fridge.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
