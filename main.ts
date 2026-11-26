// The Painfully Honest Out-of-Office: a single auto-reply of at most
// 200 characters, painfully honest about the sender's absence and inbox
// and still polite enough that a manager would let it stand.
// The honesty is the confession — an inbox the sender has already
// emotionally resigned from — and the politeness is the wrapping: the
// reply is promised, just "with the enthusiasm it deserves, which is to
// say, eventually". The sting is a turn of phrase, not an insult, so the
// reply survives being forwarded to a manager.

import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence out-of-office auto-reply, capped at 200 chars by the
// competition rules.
const REPLY =
  "I am away until Monday, ignoring an inbox I have already emotionally resigned from, and I will reply to your email with the enthusiasm it deserves, which is to say, eventually.";

// Guard: the reply must stay a single sentence within the 200-char limit.
function assertReplyValid(reply: string): void {
  if (reply.includes("\n") || reply.length > 200) {
    throw new Error("Reply must be a single sentence of at most 200 chars");
  }
}

assertReplyValid(REPLY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REPLY + "\n", "utf8");
