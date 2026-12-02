// Pitch a Game in One Line
// slug: u-shino-pitch-a-game-in-one-line-a0014c57
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// Revised: "you hear the whole house" gives the concrete picture of play, and the closing "Pray it never stops" turns the camera mechanic into the hook — the player is made to want the crying to continue.
const LINE = "STATIC: horror through a baby monitor — you hear the whole house, but the camera works only while the baby cries. Pray it never stops.";

import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
