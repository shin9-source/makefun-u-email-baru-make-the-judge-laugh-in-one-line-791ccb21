import * as fs from "node:fs";

const entry = "My smart speaker learned my routine, so it wakes me at 5 a.m., grades my breakfast, and last week it muted me mid-sentence for complaining.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
