// The Dog Reviews the Mailman — one-line review, in the dog's own voice.
// Beats: the 6:12 a.m. ringing that woke the puppy, the buried glove,
// and the verdict the mailman can take to the post office.
import * as fs from "node:fs";
import * as path from "node:path";

const BEATS: string[] = [
  "He rang twice at 6:12 a.m. and woke the puppy.",
  "I have buried his left glove under the rosebush.",
  "He can ask the post office for it.",
];

function entryLine(): string {
  return BEATS.join(" ");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = path.resolve(outDir, "entry.txt");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, entryLine(), { encoding: "utf8" });
}

main();
