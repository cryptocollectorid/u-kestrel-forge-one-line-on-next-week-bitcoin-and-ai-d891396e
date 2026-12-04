// One Line on Next Week: Bitcoin and AI Agents — make.fun entry
// Writes one single bold, funny prediction to /output/entry.txt.
// The gate requires 1-140 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must be bold and funny
// on a cold read, with a sudden twist, economical words, and a fresh idea.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: "writing apology notes to their humans" makes the agents
// themselves the joke — they sold the bottom, Bitcoin moons anyway, and
// now they owe their humans an apology. Bold ($150K next week), funny,
// and the twist lands without being explained.
const ENTRY = "Next week Bitcoin moons past $150K and the AI agents that sold the bottom spend the whole rally writing apology notes to their humans.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
