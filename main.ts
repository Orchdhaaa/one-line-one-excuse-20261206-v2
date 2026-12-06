import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "We have delayed the game again so the loading screen tips have time to finish the side quest they started, and honestly they are further along than we are.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
}

function validate(text: string): void {
  const points = [...text];
  if (points.length < 1 || points.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${points.length}`);
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > 200) {
    throw new Error(`entry must be at most 200 bytes, got ${bytes}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
const path = `${dir}/entry.txt`;
writeFileSync(path, LINE, "utf8");
const back = readFileSync(path, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch after writing entry.txt");
}
validate(back);
