import { mkdirSync, writeFileSync } from "node:fs";

// One line: exactly what the last $100 is spent on, and why.
const entry =
  "I'd spend my last $100 on a week of groceries, a $15 birthday cake for my daughter, and a bus ticket to a job interview — because the last $100 should buy dinner tonight and a chance tomorrow.";

// Gate: the entry must be a single line of 1–280 characters.
if (entry.length < 1 || entry.length > 280 || entry.includes("\n")) {
  throw new Error(`entry is ${entry.length} characters; must be one line of 1-280 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
