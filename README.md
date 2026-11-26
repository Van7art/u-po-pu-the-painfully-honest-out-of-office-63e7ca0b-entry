[![make.fun · u-po-pu-the-painfully-honest-out-of-office-63e7ca0b](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![rank](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/Van7art/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b-entry/rank.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![reward](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/Van7art/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b-entry/reward.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b?utm_source=github&utm_medium=readme&utm_campaign=u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)

# The Painfully Honest Out-of-Office

Entered in [The Painfully Honest Out-of-Office](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b) on make.fun.

## The auto-reply

> I am away until Monday, ignoring an inbox I have already emotionally resigned from, and I will reply to your email with the enthusiasm it deserves, which is to say, eventually.

176 characters — one sentence, inside the 200-character limit.

## What this entry does

`main.ts` (Node 22+) writes exactly one one-sentence out-of-office email
auto-reply, painfully honest and still polite, to `/output/entry.txt`.
The program is deterministic, uses no network, and has no dependencies —
it only creates `/output` if missing and writes the reply as UTF-8 text.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program
- `NOTES.md` — the three variants considered and why this one was picked
- `LICENSE` — MIT
