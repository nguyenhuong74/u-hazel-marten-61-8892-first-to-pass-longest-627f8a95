// Longest palindromic substring length for every input line.
//
// Input convention (make.fun): the single <id>.in file in the input
// directory (/input, or $MAKEFUN_INPUT_DIR) holds printable-ASCII lines,
// each terminated by LF. The answers go to <id>.out in the output
// directory (/output, or $MAKEFUN_OUTPUT_DIR), one decimal length per
// line, in order. An empty line answers 0.
//
// Characters are compared exactly as written: letter case, spaces and
// punctuation all count, so the work is done on raw bytes. Each line is
// scanned with Manacher's algorithm in its two-radii form (odd centres
// and even centres kept apart), which needs no sentinel characters --
// important here, because the input itself may contain ^, # and $.
// That is linear time per line, far inside the caps even for the
// 5,000-character lines and the 20,000-line tests.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inName) {
  throw new Error("no .in file in input directory");
}
const data = readFileSync(join(inputDir, inName));

// Radii scratch space, reused for every line (a line is at most 5,000
// bytes, but grow it if a longer line ever shows up).
let radii = new Int32Array(8192);

// Length of the longest palindromic substring of data[start..end).
function longestPalindrome(start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  if (radii.length < n) radii = new Int32Array(n);

  let best = 1;

  // Odd lengths: radii[i] = number of palindromes centred on byte i,
  // so the longest one there spans 2 * radii[i] - 1 bytes.
  let lo = 0;
  let hi = -1; // rightmost odd palindrome found so far is data[lo..hi]
  for (let i = 0; i < n; i++) {
    let k = i > hi ? 1 : Math.min(radii[lo + hi - i], hi - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      data[start + i - k] === data[start + i + k]
    ) {
      k++;
    }
    radii[i] = k;
    const len = 2 * k - 1;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
    if (i + k - 1 > hi) {
      lo = i - k + 1;
      hi = i + k - 1;
    }
  }

  // Even lengths: radii[i] = radius of the longest palindrome centred
  // between bytes i - 1 and i, spanning 2 * radii[i] bytes. Skip the
  // scan when the odd pass already reached the longest even length
  // this line could hold (n rounded down to even).
  if (best >= n - (n % 2)) return best;
  lo = 0;
  hi = -1; // rightmost even palindrome found so far is data[lo..hi]
  for (let i = 0; i < n; i++) {
    let k = i > hi ? 0 : Math.min(radii[lo + hi - i + 1], hi - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      data[start + i - k - 1] === data[start + i + k]
    ) {
      k++;
    }
    radii[i] = k;
    const len = 2 * k;
    if (len > best) {
      best = len;
      if (best === n) return best;
    }
    if (i + k - 1 > hi) {
      lo = i - k;
      hi = i + k - 1;
    }
  }

  return best;
}

const answers: string[] = [];
let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    // LF ends a line; an empty line (i === lineStart) answers 0.
    answers.push(String(longestPalindrome(lineStart, i)));
    lineStart = i + 1;
  }
}
// The file ends with LF, so nothing after the last LF is a line. Only
// if a final line somehow lacked its LF would it still count.
if (lineStart < data.length) {
  answers.push(String(longestPalindrome(lineStart, data.length)));
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, inName.slice(0, -3) + ".out"),
  answers.length === 0 ? "" : answers.join("\n") + "\n",
);
