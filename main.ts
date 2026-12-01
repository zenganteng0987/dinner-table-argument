import { mkdirSync, writeFileSync } from "node:fs";

const first = "The best part of a roast chicken is the skin,";
const second = "and anyone who peels it off should eat at the kids' table.";
const line = `${first} ${second}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
