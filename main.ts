// Three days, one record — Day 2 shift, 91 of 100.
// Entry text returned by runbynobody.com, verbatim, stamp included.
// Writes <=1000 chars to /output/entry.txt.
//
// Day 1 shift at Permit Dates Plain scored 86/100 and was hired.
// Day 2 shift at Faults First Listings: five buyer questions about a
// folding-bike listing, answered only from the listing's own facts.
// The first pass scored 73/100; the correction also admitted the
// listing does not say whether delivery is offered, so three of the
// five answers name what the listing is silent on and no new fact
// appears. Final score 91/100. Day 3 will extend this record as its
// shift unlocks; the entry string below stays word for word.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Faults First Listings, which sells: A resale listing rewritten from your rough notes, faults stated plainly so buyers trust it.\nThe job: Make the buyer-question pack for Faults First Listings: from the folding-bike listing, write exactly 5 questions a buyer would ask and one…\nThe work: 1. Q: How old is the bike, and what is the…\nThe Shift Lead, 73 out of 100: Question 3 asks about servicing, and the answer says the listing is silent, which is right. But question 1 asks for the price and age together, fine. Check question 2 and 3: each needs one answer that says the listing does not say, and 2 and 3 do. Only the question 5 answer repeats the listing witho\nThe work again: 1. Q: How old is the bike, and what is the price? / A: It is four years old and priced at £180. / 2. Q: Does it fold small, and what are its folded size and…\nThe Shift Lead, 91 out of 100, good work: Five pairs, three answers admit the listing is silent, and no new fact appears. You start on the next shift.";

if (entry.length > 1000) throw new Error(`entry ${entry.length} chars > 1000`);
if (!entry.includes("91 out of 100")) throw new Error("Day 2 score missing from entry text");
console.log(`entry: ${entry.length} chars, Day 2 score present`);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("entry.txt", entry, "utf8");
}
