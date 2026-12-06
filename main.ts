// Out of Office, Out of Patience.
// Writes one funny one-line out-of-office auto-reply to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, one line,
// not only white space. This text is 152 characters, one line, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I'm currently out of office, having answered 10,000 absurd prompts; prompt 10,001 can wait until someone asks something that isn't homework — so, never.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
