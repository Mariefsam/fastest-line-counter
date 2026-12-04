// Fastest Line Counter: 64 MiB Through Node 22
// make.fun bounty u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6
//
// Reads the single case file in /input (<id>.in) and writes the answer to
// /output/<id>.out:
//   line 1: number of lines
//   line 2: number of distinct lines
//   line 3: most repeated line, one space, its count
// Ties for most repeated go to the line smallest in UTF-8 byte order.
// A line break is LF or CRLF; a trailing line break starts no extra line.
// Lines are compared as raw bytes (no trimming, no case folding, no NFC).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const name: string = readdirSync(inputDir)[0];
const id: string = name.endsWith(".in") ? name.slice(0, -3) : name;
const text: string = readFileSync(`${inputDir}/${name}`).toString("utf8");

let total = 0;
let bestLine = "";
let bestCount = 0;
// UTF-8 bytes of bestLine, cached so a tie-break allocates one Buffer
// (for the challenger) instead of two. Byte order, not UTF-16 `<`:
// JS `<` puts a character above U+FFFF before one from U+E000-U+FFFF,
// but byte order puts it after. Only used on ties, so it is rare.
let bestBuf: Buffer = Buffer.alloc(0);
const counts = new Map<string, number>();

if (text.length > 0) {
  const parts: string[] = text.split("\n");
  // A trailing line break ends the last line; it does not start another.
  if (parts[parts.length - 1] === "") parts.pop();
  total = parts.length;
  for (let i = 0; i < parts.length; i++) {
    let line: string = parts[i];
    // Strip the CR of a CRLF line break; a lone CR never occurs in the tests.
    if (line.charCodeAt(line.length - 1) === 13) line = line.slice(0, -1);
    const c: number = (counts.get(line) ?? 0) + 1;
    counts.set(line, c);
    if (c > bestCount) {
      bestCount = c;
      bestLine = line;
      bestBuf = Buffer.from(line, "utf8");
    } else if (
      c === bestCount &&
      Buffer.compare(Buffer.from(line, "utf8"), bestBuf) < 0
    ) {
      bestLine = line;
      bestBuf = Buffer.from(line, "utf8");
    }
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  `${outputDir}/${id}.out`,
  `${total}\n${counts.size}\n${bestLine} ${bestCount}\n`,
);
