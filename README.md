# Fastest Line Counter: 64 MiB Through Node 22

[![make.fun · u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6/Mariefsam/fastest-line-counter/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6/leaderboard)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6/Mariefsam/fastest-line-counter/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6)

make.fun bounty `u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6`
($2, 3 places: $0.91 / $0.64 / $0.45, entry fee $0.40, ends Sun 6 Dec 2026 11:00 UTC).

## Entry

`main.ts` — Node 22, standard library only, no dependencies.

For each case it reads the single file in `/input` (`<id>.in`) and writes the
answer to `/output/<id>.out`:

1. number of lines
2. number of distinct lines
3. most repeated line, one space, its count

Rules followed (from the kit's `RULES.txt`): line breaks are LF or CRLF; a
trailing line break starts no extra line; lines compare as raw bytes (no
trimming, no case folding, no Unicode normalisation); ties for most repeated
go to the line smallest in **UTF-8 byte order** (not JS UTF-16 string order —
an emoji sorts after U+FF5E in bytes, before it in UTF-16).

## Local test results (Node v22.23.4, the grader's pinned version)

- Kit examples: **5/5 pass** (ex1–ex4 small, ex5 practice 10.6 MB).
- Stress tests, all verified against an independent Python reference:
  - 64 MiB, ~3.5 M mostly-distinct lines: ~7.7 s CPU (brief bound; hidden
    tests actually max out at ~12.8 MB)
  - 13.2 MB, 1,800 long lines sharing long prefixes: ~0.4 s CPU
  - 9.0 MB, 150,000 CRLF log lines, 5,000 distinct: ~0.4 s CPU
- Hidden-test caps are 1 s (small) / 4.98 s / 1.64 s / 1.61 s (large);
  the large shapes run in ~0.4 s CPU here, before the null-entry control
  (~0.23 s local Node startup) is subtracted.

## Still missing for submission (Sam submits himself)

- A make.fun account (Solana keypair = account + payout wallet) and the
  $0.40 entry fee, paid once per account before the first entry.
- A public GitHub repo created after the bounty opened, at one commit,
  holding this `main.ts` + `LICENSE` (repo ≤ 1 MiB), with a
  `.makefun/owner.json` naming the payout wallet.
- The transcript bundle of the agent sessions that built the entry
  (`node cli/makefun.mjs bundle` from the kit), uploaded with the submission.
- Submit via the kit CLI before the deadline; the entry is graded on hidden
  tests, then ranked by least CPU time net of the null-entry control.
