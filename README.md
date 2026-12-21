# First to Pass: Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nguyenhuong74/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nguyenhuong74/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

For each line of the input, writes the length of its longest palindromic substring (a run of consecutive characters that reads the same forwards and backwards). Characters are compared exactly as written — letter case, spaces and punctuation all count — and an empty line answers 0. So `babad` answers 3, `cbbd` answers 2, `Abba` answers 2 and ` aba ` answers 5.

Each line is scanned with Manacher's algorithm in its two-radii form, keeping odd and even centres apart. That needs no sentinel characters (the input itself may contain `^`, `#` and `$`), runs in linear time per line, and works directly on the file's bytes, so 5,000-character lines and 20,000-line tests finish far inside the time caps.

The program follows the make.fun file convention: it reads the single `<id>.in` file from the input directory (`/input` by default) and writes one answer per line to `<id>.out` in the output directory (`/output` by default).

## Run it

```sh
mkdir -p /tmp/in /tmp/out
printf 'babad\ncbbd\nforgeeksskeegfor\na\n\n' > /tmp/in/test.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/test.out   # 3, 2, 10, 1, 0 on separate lines
```

Requires Node.js 22.18 or later (TypeScript runs as written). No dependencies.
