// The funniest one-line text from an alarm clock after the fifth snooze.
// Final: impossible morning maths (40 < 20 + 30) plus the duvet-as-roommate
// image — concrete, relatable, and unmistakably the clock keeping score.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fifth snooze. Meeting in 40, hair needs 20, commute needs 30, and you're still spooning the duvet like it pays half the rent.";

if (entry.length < 1 || entry.length > 139 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-139 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
