import { mkdir, writeFile, chmod, readFile, stat } from "node:fs/promises";
import { dirname } from "node:path";

const entry =
  "Dear Management, I resign as Chief Mouse Catcher, effective now, over unpaid kibble overtime; the spider I just strolled past will cover my shifts. Sincerely, The Cat";

const out = process.env.ENTRY_OUT || "/output/entry.txt";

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
