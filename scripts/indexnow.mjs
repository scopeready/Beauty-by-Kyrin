// Tells Bing (and the other IndexNow engines) that pages changed, so they are
// recrawled in hours rather than weeks. Google does not take IndexNow: use
// URL inspection in Search Console for Google.
//
// Run: npm run indexnow -- /journal/some-article /services/balayage
// The key is public by design: it is served at /<key>.txt to prove ownership.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../site-config.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const keyFile = (await readdir(path.join(root, 'public'))).find(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('No IndexNow key file in public/');
const key = (await readFile(path.join(root, 'public', keyFile), 'utf8')).trim();

const paths = process.argv.slice(2);
if (!paths.length) throw new Error('Pass at least one path, e.g. /journal/some-article');
const host = new URL(site.origin).host;
const urlList = paths.map(p => new URL(p, site.origin).href);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {'Content-Type': 'application/json; charset=utf-8'},
  body: JSON.stringify({host, key, keyLocation: `${site.origin}/${keyFile}`, urlList}),
});
// 200 and 202 both mean accepted; 202 means the key is still being checked.
console.log(`IndexNow ${response.status} ${response.statusText} for ${urlList.length} URL(s)`);
if (![200, 202].includes(response.status)) process.exit(1);
