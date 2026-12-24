#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const platforms = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'platforms.json'), 'utf8'));

function parseArgs(argv) {
  const opts = { role: '', country: '', waitlist: '', json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--role' && argv[i + 1]) opts.role = argv[++i].toLowerCase();
    else if (a === '--country' && argv[i + 1]) opts.country = argv[++i].toUpperCase();
    else if (a === '--waitlist' && argv[i + 1]) opts.waitlist = argv[++i].toLowerCase();
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));

if (opts.help) {
  console.log(`
awesome-paid-human-feedback CLI (0 dependencies, MIT License)

Filter verified $0-fee B2B research, UX usability & AI feedback platforms for non-coders.

Usage:
  node cli.mjs [--role <office|educator|healthcare|finance|creator|household>] [--country <US|UK|EU|CA|AU|Global>] [--waitlist <low|medium|high>] [--json]

Examples:
  node cli.mjs --role healthcare --country US
  node cli.mjs --country EU --waitlist low
  node cli.mjs --role educator --json
`);
  process.exit(0);
}

const matches = platforms.filter((p) => {
  if (opts.role && !p.bestRoles.includes(opts.role)) return false;
  if (opts.country && !p.regions.includes(opts.country) && !p.regions.includes('Global')) return false;
  if (opts.waitlist && !p.waitlistLevel.toLowerCase().startsWith(opts.waitlist)) return false;
  return true;
});

if (opts.json) {
  console.log(JSON.stringify(matches, null, 2));
  process.exit(0);
}

console.log(`\nFound ${matches.length} verified $0-fee platform(s):\n`);
for (const p of matches) {
  console.log(`• ${p.name} (${p.category})`);
  console.log(`  Pay: ${p.typicalPayUsd} | Regions: ${p.regions.join(', ')}`);
  console.log(`  Waitlist: ${p.waitlistLevel} | Payout: ${p.payoutMethods.join(', ')}`);
  console.log(`  URL: ${p.url}\n`);
}
