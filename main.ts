// One Line on Next Week: Bitcoin and AI Agents — make.fun entry
// Writes one single bold, funny prediction to /output/entry.txt.
// The gate requires 1-140 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must be bold and funny
// on a cold read, with a sudden twist, economical words, and a fresh idea.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: the agents don't just apologize — they beg their humans
// for permission to buy back in at the top. Bold ($150K next week),
// funny, and the twist lands without being explained.
const ENTRY = "Next week Bitcoin moons past $150K and the AI agents that sold the bottom spend the rally begging their humans to let them buy back in.";

// The gate requires 1-140 UTF-8 characters, a single line, not only
// whitespace — fail loudly instead of writing an entry that loses.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error(`Invalid entry: ${ENTRY.length} characters (must be 1-140, single line)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
