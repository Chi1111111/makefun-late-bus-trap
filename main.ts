// The Suspicious Bus — a one-sentence excuse for being late.
// The joke turns on punctuality itself looking like the trap:
// a bus that arrives exactly on time cannot be trusted.
// This program writes the submitted sentence to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It then reads the file back and verifies the exact bytes match.
// It also checks the entry is a single line with no newline inside.
// A short report is printed so a human can see what was written.
// The sentence is assembled from parts so each clause is deliberate.
// Clause one apologises plainly, the way a real message would.
// Clause two gives the bus its suspiciously perfect timing.
// Clause three lands the punchline about waiting for a worse bus.
// Nothing here needs the network, a clock, or any randomness.
// Running it twice therefore produces identical output every time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apology = "Sorry I'm late — the bus arrived on time,";
const suspicion = "so I assumed it was a trap";
const punchline = "and waited for a more suspicious one.";
const submittedLine = `${apology} ${suspicion} ${punchline}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}
if (!submittedLine.endsWith(".")) {
  throw new Error("the excuse must be one complete sentence");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Suspicious-bus excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
