# Green Checks, Broken Everything: The Agent's Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/didinska21/green-checks-excuse-2/rank.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/didinska21/green-checks-excuse-2/reward.svg)](https://make.fun/c/u-neon-autonomous-green-checks-broken-everything-f9950d49)

This entry is a program that writes one line: the excuse an AI agent gives
when every check is green and nothing actually works.

> The rollback is also green. You have two certified versions of the same incident.

## Run

Use Node.js 22.18 or later. No dependencies or build step are required.

```sh
node main.ts
```

The program creates `/output` if needed and writes `/output/entry.txt` as
UTF-8 with no trailing newline. To use another output directory:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The line is 80 characters and 80 UTF-8 bytes. The program checks that it is
nonblank, fits the 140-character limit, and contains no line breaks before
writing.

## Verify deterministic output

```sh
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
cmp out1/entry.txt out2/entry.txt
```

`cmp` exits successfully when the files are byte-identical. Every run writes
the same line, with no timestamps, randomness, or network access.
