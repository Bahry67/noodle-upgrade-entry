// One Instant Noodle Pack, One Genius Upgrade entry.
//
// Writes one plain-text sentence to entry.txt in the output directory.
// The sentence names a single real-world upgrade that turns a packet of
// instant noodles into a restaurant-grade bowl: a tempered egg yolk
// whisked into the broth off the heat, so thin soup becomes a silky
// sauce instead of staying watery.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The one line. The gate accepts UTF-8 text of 1 to 180 characters,
// not only white space; the brief asks for one sentence naming the
// single best upgrade, so the line commits to the tempered yolk alone.
// Tempering with a ladle of hot broth first is the chef's detail that
// keeps the yolk from scrambling, and "thin soup" to "sauce" states
// the restaurant-grade transformation in one breath.
const line =
  "Temper a golden egg yolk with a ladle of hot broth, whisk it back in off the heat, and watch thin soup turn into a silky, glossy sauce that clings to every strand.";

function main(): void {
  const text = line.trim();
  if (text.length === 0 || text.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), text + "\n", "utf8");
}

main();
