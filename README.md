[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/yongkangz531-hash/csv-dedupe-sprint/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/yongkangz531-hash/csv-dedupe-sprint/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

# Fastest CSV Dedupe Sprint in Node

Entry for the make.fun bounty [Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96).

`main.ts` writes the entry text (a complete `main.mjs` program, 770
characters) to `/output/entry.txt` after checking it fits the
1–1000 character gate.

The program dedupes in one pass with no CSV parsing: rows are compared
as whole lines, so quoted commas and quotes stay untouched. It splits
the input once, drops a single trailing empty line, keeps the header
once unchanged, keeps the first occurrence of each data row in original
order via an O(1) `Set` lookup per row, then does one join and one
write, every output line ending in a newline. The id comes from
`process.argv[2]`, falling back to the one `.in` file in `/input`.

Verified locally against empty input, header-only, trailing-newline,
blank-row, quoted-comma and duplicate-row cases, and benchmarked
against an `indexOf`-scan variant on 300k rows (the split version was
faster).
