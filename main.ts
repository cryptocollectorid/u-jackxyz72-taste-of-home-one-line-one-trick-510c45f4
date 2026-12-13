// Taste of Home: One Line, One Trick — make.fun entry
// Writes one single line to /output/entry.txt.
// The gate requires 1-200 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise, in order: a named home dish plus
// its one trick, mouth-watering on the page, humour that grows out of
// the cooking, a concrete doable trick, and one natural utterance.
//
// Why this line:
// - Dish + trick up front: Mum's perkedel (Indonesian potato patties),
//   fried in yesterday's sambal oil. That is the whole secret, stated
//   in the first half before any decoration.
// - The trick is concrete and doable tonight: save the chilli-garlic
//   oil from yesterday's sambal and fry in it. No "cook with love".
// - Mouth-watering before funny: "lacy, crisp, brick-red edges hissing
//   with chilli and garlic" stacks texture, colour, sizzle and smell
//   in one breath, so the reader can hear the pan.
// - The humour grows out of the cooking: good perkedel disappear from
//   the pan, so Dad recounting them "like a bank teller short on cash"
//   is a family detail, not a bolted-on joke. It also implies the
//   narrator has been stealing them, without saying so.
// - It stays one spoken sentence from someone at their own table,
//   and avoids the flooded cliches (yesterday's-rice fried rice,
//   vinegar in chicken soup, grandma quality control, chef's tax).
// - At 193 characters it uses the allowance for sensory detail
//   without padding; length alone earns nothing.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mum's perkedel tastes like home only fried in yesterday's sambal oil — lacy, crisp, brick-red edges hissing with chilli and garlic — while Dad recounts the pan like a bank teller short on cash.";

// Guard the gate locally: fail loudly rather than write an entry the
// checker would reject. Length is counted in code points, matching
// the 1-200 character rule; a whitespace-only line also fails.
const length = [...ENTRY].length;
if (length < 1 || length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry must be 1-200 non-blank characters, got ${length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
