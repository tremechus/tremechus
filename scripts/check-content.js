// `npm run check`: checks the content files and fails on errors.
// Runs before every build, so a broken book can't be deployed.

import { checkContent } from '../src/data/checkContent.js';

const { errors, warnings } = checkContent();

for (const w of warnings) console.warn(`  warning  ${w}`);
for (const e of errors) console.error(`  error    ${e}`);

if (errors.length) {
    console.error(`\nContent check failed: ${errors.length} error(s). Fix them in src/data/ and try again.`);
    process.exit(1);
}
console.log(`Content check passed${warnings.length ? ` with ${warnings.length} warning(s)` : ''}.`);
