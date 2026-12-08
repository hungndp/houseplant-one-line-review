import {
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The entry: one line, a houseplant's performance review of its caretaker,
// in the plant's own voice.
// Gate from the competition rules: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only whitespace, a single line. The joke is one
// mechanism, one incident: the human left the plant unwatered for fourteen
// days, still calls it low-maintenance, so the plant drops its last leaf on
// his pillow — three dead leaves and a 45-degree lean toward the light
// first. Every beat is a physical plant act: leaves, leaning for light.

const SETUP =
  "I gave Dave fourteen days, three dead leaves and a 45-degree lean toward the light — he still calls me low-maintenance,";
const PUNCH = "so I dropped my last leaf on his pillow.";

// Join the parts with exactly one space between each.
function buildLine(setup: string, punch: string): string {
  return `${setup} ${punch}`;
}

const TEXT = buildLine(SETUP, PUNCH);

// A line is single-line only when it holds no line-break characters.
function isSingleLine(line: string): boolean {
  return !line.includes("\n") && !line.includes("\r");
}

// The kit gate, as a named check: 1-199 chars, not blank, one line.
function validateLine(line: string): void {
  const tooShort = line.length < 1;
  const tooLong = line.length > 199;
  const blank = line.trim().length === 0;
  const multiLine = !isSingleLine(line);
  if (tooShort || tooLong || blank || multiLine) {
    throw new Error(`entry fails gate: ${line.length} chars`);
  }
}

validateLine(TEXT);

// Resolve where the entry goes: the harness sets MAKEFUN_OUTPUT_DIR, and
// a bare local run falls back to /output. Never an empty path.
function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (dir.trim().length === 0) {
    throw new Error("output dir is empty");
  }
  return dir;
}

function main(): void {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
