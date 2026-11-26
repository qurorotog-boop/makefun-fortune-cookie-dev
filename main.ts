// Fortune Cookie Wisdom for Developers — make.fun bounty entry program.
// Generates ONE original fortune-cookie line for a software developer,
// at runtime, using a combinatorial generator.
// Gate: single line, 1-120 chars, not only whitespace.
// Writes exactly one line to /output/entry.txt (no prefix/suffix).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PROMPT =
  "Write one original fortune-cookie line for a software developer.";

// --- Word banks (parts, not complete lines) ---
const subjects = [
  "the bug you cannot reproduce",
  "the failing test nobody owns",
  "the deploy you rushed on Friday",
  "the code review you keep dodging",
  "the merge conflict from last sprint",
  "the production log at 3 a.m.",
  "the TODO you wrote six months ago",
  "the feature nobody asked for",
  "the hotfix you swore was temporary",
  "the database migration at midnight",
];

const twists = [
  "was written by the person you used to be.",
  "only appears when the demo starts.",
  "hides in the one file nobody owns.",
  "arrives the moment you say it works on your machine.",
  "is the feature you deleted last Friday.",
  "waits until the on-call phone rings.",
  "lives in the code you swore you never touched.",
  "strikes the day before your holiday.",
  "breaks only on the reviewer's machine.",
  "was passing until you renamed one variable.",
];

const openings = [
  "You will meet",
  "Beware",
  "A great fortune awaits",
  "Your future holds",
  "Soon you will face",
  "The stars warn of",
  "The cookie says:",
];

const closings = [
  "Patience is your best debugger.",
  "Ship it, then sleep.",
  "The logs will tell the truth.",
  "Coffee first, deploy second.",
  "Your future self is already debugging this.",
  "Lucky numbers: 404, 200, 500.",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// --- Compose the line at runtime ---
function generate(): string {
  const kind = Math.floor(Math.random() * 3);
  if (kind === 0) {
    // "A great fortune awaits X — it was written by you, six months ago."
    return `${pick(openings)} ${pick(subjects)} — it ${pick(twists)}`;
  }
  if (kind === 1) {
    // "You will discover the hotfix you swore was temporary was written by you."
    return `You will discover ${pick(subjects)} ${pick(twists)}`;
  }
  // "The deploy you rushed on Friday waits until the on-call phone rings. Ship it, then sleep."
  const line = `${pick(subjects)} ${pick(twists)} ${pick(closings)}`;
  return line.charAt(0).toUpperCase() + line.slice(1);
}

// --- Gate validation: single line, 1-120 chars ---
function valid(line: string): boolean {
  if (!line || line.trim().length === 0) return false;
  if (line.length > 120) return false;
  if (line.includes("\n")) return false;
  if (!/[.!?]$/.test(line.trim())) return false;
  return true;
}

const FALLBACK =
  "You will find the bug in the code you swore you never touched.";

let line = FALLBACK;
for (let attempt = 0; attempt < 50; attempt++) {
  const candidate = generate().replace(/\s+/g, " ").trim();
  if (valid(candidate)) {
    line = candidate;
    break;
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n");
console.log(line);
console.log("chars:", line.length);
