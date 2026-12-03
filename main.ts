// one-star-earth — alien tourist review writer (v1, written from DESIGN-SPEC.md)
// Node 22, stdlib only. Sole job: emit the locked two-sentence review,
// byte-identical, to the resolved output path. No network, no randomness.

import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

// The locked entry: 196 chars / 200 bytes UTF-8, no trailing newline.
// Em-dashes are \u2014 escapes so the byte sequence is exact.
const REVIEW =
  "The shower had two settings \u2014 scalding and arctic \u2014 the Wi-Fi password was taped to the door, and checkout meant sitting in traffic for most of my lifespan. One star; would not rebook this planet.";

// Pick where entry.txt goes. Precedence:
//   1. MAKEFUN_OUTPUT_DIR -> <dir>/entry.txt
//   2. OUTPUT_PATH -> used as-is
//   3. argv[2] -> directory gets entry.txt joined; a file path is used directly
//   4. /output/entry.txt
// Absolute inputs are honoured verbatim via resolve(); relative inputs are
// resolved against process.cwd(), never against this script's directory.
function pickTarget(): string {
  const dirEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (dirEnv) return join(resolve(dirEnv), "entry.txt");

  const pathEnv = process.env.OUTPUT_PATH;
  if (pathEnv) return resolve(pathEnv);

  const arg = process.argv[2];
  if (arg) {
    const target = resolve(arg);
    if (existsSync(target) && statSync(target).isDirectory()) {
      return join(target, "entry.txt");
    }
    return target;
  }

  return "/output/entry.txt";
}

function main(): void {
  const target = pickTarget();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, REVIEW, "utf8");
}

main();
