// What the smart fridge drops in the family group chat at 2 a.m.,
// on the fourth door opening of the night. The leftovers remember.
// One sentence, 108 characters, inside the 180-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Fourth 2 a.m. visit: you're not hunting a snack anymore, you're checking if the leftovers have forgiven you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
