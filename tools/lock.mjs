// Encrypts the private reel data (private/reel.json + the CV it names) into
// media/reel.lock.js, which is the only form of it that gets published.
// Usage:  node tools/lock.mjs        (asks for the password)
//    or:  REEL_PASSWORD=... node tools/lock.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const ITER = 310000;
const b64 = buf => Buffer.from(buf).toString('base64');

let password = process.env.REEL_PASSWORD;
if (!password) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  password = (await rl.question('Reel password: ')).trim();
  rl.close();
}
if (!password) { console.error('No password given.'); process.exit(1); }

const cfg = JSON.parse(await readFile('private/reel.json', 'utf8'));
const payload = { reels: cfg.reels };
if (cfg.cv) payload.cv = { name: cfg.cv, b64: b64(await readFile(`private/${cfg.cv}`)) };

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(payload)));

await writeFile('media/reel.lock.js', `window.REEL_LOCK=${JSON.stringify({ iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) })};\n`);
console.log(`Locked ${cfg.reels.length} reel(s)${cfg.cv ? ' + CV' : ''} -> media/reel.lock.js`);
