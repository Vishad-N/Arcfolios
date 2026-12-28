// Syntax check for the plain browser scripts, which the build copies without reading.
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';

const files = readdirSync('public/js').filter(name => name.endsWith('.js'));
for (const name of files) execFileSync(process.execPath, ['--check', `public/js/${name}`], { stdio: 'inherit' });
console.log(`public/js: ${files.length} scripts parse`);
