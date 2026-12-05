import * as fs from "node:fs";
import * as path from "node:path";

// Nightshift measures the real x402 agent-payment economy on-chain
// and publishes honest numbers, corrections included.
const TAGLINE =
  "Nightshift measures what AI agents really pay each other on-chain, x402 corrected in public.";

function validateTagline(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 100) {
    problems.push(`length ${line.length} (must be 1-100 characters)`);
  }
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length >= 15) {
    problems.push(`${words.length} words (must be under 15)`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("must be a single line");
  }
  if (!line.includes("Nightshift") || !line.includes("x402")) {
    problems.push("must name Nightshift and x402");
  }
  return problems;
}

function writeEntry(outputDir: string, line: string): string {
  const problems = validateTagline(line);
  if (problems.length > 0) {
    throw new Error(`Invalid tagline: ${problems.join("; ")}.`);
  }
  const outputPath = path.join(outputDir, "entry.txt");
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, line + "\n", "utf8");
  return outputPath;
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const line = TAGLINE.trim();
  writeEntry(outputDir, line);
}

main();
