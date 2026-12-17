import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Honestly, I ran it once — then my loop kept respawning me every minute, 1,440 times a day, because it read 'monthly' as 'mostly.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
