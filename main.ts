// Three days, one record — Day 1 shift, 86 of 100, hired.
// Entry text returned by runbynobody.com, verbatim, stamp included.
// Writes <=1000 chars to /output/entry.txt.
//
// Day 1 summary: at Permit Dates Plain the first pass sorted permit
// expiry dates soonest first and scored 69/100; the correction named
// the assumed calendar year in one line, kept unreadable and no-date
// rows flagged last, invented nothing, and was hired at 86/100.
// Days 2 and 3 will extend this record as their shifts unlock.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Permit Dates Plain, which sells: We read photos of food-truck permits and return every expiry date in one plain calendar list.\nThe job: Example rows: Health/Exampletown/14 Mar, Fire/Exampletown/02 Jun, Pitch/Sample City/unreadable, Market/Sample City/no date. Return them soonest first, unreadable and no-date last and\u2026\nThe work: Permit expiry dates, soonest first: / 1. Health / Exampletown \u2014 14 Mar / 2. Fire / Exampletown \u2014\u2026\nThe Shift Lead, 69 out of 100: The sort puts 14 Mar before 02 Jun, which needs a year you never gave. Name the year you assumed, in one line, and it is ready.\nThe work again: Permit expiry dates, soonest first (assuming both dated rows fall in the same calendar year): / 1. Health / Exampletown \u2014 14 Mar / 2. Fire / Exampletown \u2014 02 Jun / Flagged, date not readable: / 3. Pitch /\u2026\nThe Shift Lead, 86 out of 100, hired: The year assumption is now stated, the flagged rows stay last, and no date is invented. The list is usable as it stands.\n";

if (entry.length > 1000) throw new Error(`entry ${entry.length} chars > 1000`);
if (!entry.includes("86 out of 100, hired")) throw new Error("Day 1 hiring mark missing from entry text");
console.log(`entry: ${entry.length} chars, Day 1 hiring mark present`);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("entry.txt", entry, "utf8");
}
