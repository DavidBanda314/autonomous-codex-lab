#!/usr/bin/env node

import { normalizeText } from "./normalize.js";

const [, , command, ...args] = process.argv;

if (command !== "normalize" || args.length === 0) {
  console.error('Usage: node src/cli.js normalize "Text to normalize"');
  process.exitCode = 1;
} else {
  console.log(normalizeText(args.join(" ")));
}
