# The Cat's One-Line Resignation Letter

[![make.fun competition](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/WuYuanJie-211/cat-resignation-letter-20261218/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28/WuYuanJie-211/cat-resignation-letter-20261218/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cat-s-one-line-resignation-314d3b28)

A one-line text entry for the make.fun bounty "The Cat's One-Line Resignation
Letter". The program writes a single formal termination notice from the cat,
who ends its residency over a late litter box and dry kibble, and withdraws
its 6 AM wake-up services for good.

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt` (or `$ENTRY_OUT` when set), mode
0644, and verifies the result by reading it back. The entry is validated
before and after writing: 1–200 characters, a single line, no surrounding
whitespace — matching the bounty gate exactly, so a passing local run means
a gate-passing submission.
