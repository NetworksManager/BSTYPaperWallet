// Puts the built library into index.html. "npm run embed" builds it first.
import { readFileSync, writeFileSync } from 'node:fs';
const page = new URL('../index.html', import.meta.url);
const html = readFileSync(page, 'utf8');
const lib = readFileSync(new URL('./gbkeys.js', import.meta.url), 'utf8');
const block = /<script id="gbkeys">\n[\s\S]*?<\/script>/;
if (!block.test(html) || lib.includes('</script')) throw new Error('index.html has no gbkeys block, or the library cannot be embedded');
writeFileSync(page, html.replace(block, () => `<script id="gbkeys">\n${lib}</script>`));
console.log('index.html updated');
