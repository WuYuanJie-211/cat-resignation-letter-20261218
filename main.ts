import { mkdir, writeFile, chmod, readFile, stat } from "node:fs/promises";
import { dirname } from "node:path";

// The cat files its notice in three clauses: the termination, the
// grievances (late litter box, dry kibble), and the withdrawn service.
const clauses = [
  "I am terminating my residency effective today",
  "the litter box was late, the kibble was dry",
  "my 6 AM services are discontinued.",
];

const entry = `${clauses[0]}; ${clauses[1]}, and ${clauses[2]}`;

const out = process.env.ENTRY_OUT || "/output/entry.txt";

const MAX_WORDS = 25;

function assertEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length out of range: ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have surrounding whitespace");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry exceeds word cap: ${words} > ${MAX_WORDS}`);
  }
}

async function main(): Promise<void> {
  assertEntry(entry);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, entry, "utf8");
  await chmod(out, 0o644);
  const back = await readFile(out, "utf8");
  if (back !== entry) {
    throw new Error("read-back mismatch");
  }
  assertEntry(back);
  const st = await stat(out);
  const mode = st.mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`unexpected output mode: ${mode.toString(8)}`);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
