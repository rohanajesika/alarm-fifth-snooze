// Alarm clock, fifth snooze: deadpan text, vivid rating hook,
// fresh morning details (bladder, toothpaste) over saturated
// blanket / hostage / witness archetypes.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision: v1 sat exactly on the 139 cap with saturated cold
// details and no hook. Rating device + fresher bladder/toothpaste
// specifics, comfortably under the cap.
const line =
  "Snooze five, morning review: \u2605\u2606\u2606\u2606\u2606. " +
  "Bladder furious, toothpaste dried out, 9am already typing 'per my last email.'";

if (line.length < 1 || line.length > 139) {
  throw new Error(`entry length ${line.length} outside 1..139`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars=${line.length}`);
