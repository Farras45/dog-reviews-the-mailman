// The Dog Reviews the Mailman — one-line review, in the dog's own voice.
// Beats: the 6:12 a.m. ringing that woke the puppy, the buried glove,
// and the verdict the mailman can take to the post office.
import * as fs from "node:fs";
import * as path from "node:path";

function buildLine(): string {
  const beats: string[] = [
    "He rang twice at 6:12 a.m. and woke the puppy.",
    "I have buried his left glove under the rosebush.",
    "He can ask the post office for it.",
  ];
  for (const beat of beats) {
    if (beat.trim().length === 0) {
      throw new Error("each beat must be non-empty");
    }
  }
  return beats.join(" ");
}

// One line only: a review is a single sentence, so a newline or an
// over-long line means a beat was mis-typed and must fail loudly.
function writeEntry(outDir: string, line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry line must not contain a newline");
  }
  if (line.length > 200) {
    throw new Error(`entry line must be at most 200 chars, got ${line.length}`);
  }
  const outFile = path.resolve(outDir, "entry.txt");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, line, { encoding: "utf8" });
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(outDir, buildLine());
}

main();
