// Checks GBKeys against the published BIP test vectors and against two other libraries.
// Run "npm install" once, then "npm test".
import { readFileSync } from 'node:fs';
import { randomBytes, createHash } from 'node:crypto';
import * as btc from '@scure/btc-signer';
import * as bjs from 'bitcoinjs-lib';
import * as ecc from 'tiny-secp256k1';
import { bech32, bech32m } from '@scure/base';
import './gbkeys.js';
bjs.initEccLib(ecc);
const K = globalThis.GBKeys;
const NET = { hrp: 'gb', p2pkh: 77 };
let pass = 0, fail = 0;
const is = (name, got, want) => { if (got === want) pass++; else { fail++; console.log(`FAIL ${name}\n  got  ${got}\n  want ${want}`); } };
const throws = (name, f) => { try { f(); fail++; console.log(`FAIL ${name}: accepted`); } catch { pass++; } };
const unhex = (s) => Uint8Array.from(Buffer.from(s, 'hex'));

// 1. The library inside index.html is exactly the one built from gbkeys.src.js
const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const built = readFileSync(new URL('./gbkeys.js', import.meta.url), 'utf8');
const m = page.match(/<script id="gbkeys">\n([\s\S]*?)<\/script>/);
is('embedded library matches the build', m ? createHash('sha256').update(m[1]).digest('hex') : 'not embedded', createHash('sha256').update(built).digest('hex'));

// 2. BIP 86 and BIP 341 vectors (Bitcoin addresses, so with the bc prefix)
const BTC = { hrp: 'bc', p2pkh: 0 };
is('BIP86 first address', K.address(unhex('02cc8a4bc64d897bddc5fbc2f670f7a8ba0b386779106cf1223c6fc5d7cd6fc115'), 'taproot', BTC), 'bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr');
is('BIP86 output key', K.hex(K.taprootOutputKey(unhex('02cc8a4bc64d897bddc5fbc2f670f7a8ba0b386779106cf1223c6fc5d7cd6fc115'))), 'a60869f0dbcf1dc659c9cecbaf8050135ea9e8cdc487053f1dc6880949dc684c');
is('BIP341 key path vector', K.address(unhex('02d6889cb081036e0faefa3a35157ad71086b123b2b144b649798b494c300a961d'), 'taproot', BTC), 'bc1p2wsldez5mud2yam29q22wgfh9439spgduvct83k3pm50fcxa5dps59h4z5');
is('BIP173 P2WPKH vector', K.address(unhex('0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798'), 'segwit', BTC), 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4');

// 3. BIP 350 rules: wrong checksum kind, wrong version, wrong prefix, changed letters
throws('BIP350 invalid vector: v1 with a bech32 checksum', () => K.decodeSegwit('bc', 'bc1p38j9r5y49hruaue7wxjce0updqjuyyx0kh56v8s25huc6995vvpql3jow4'));
const prog = unhex('a60869f0dbcf1dc659c9cecbaf8050135ea9e8cdc487053f1dc6880949dc684c');
const make = (coder, version, bytes) => coder.encode('gb', [version, ...coder.toWords(bytes)]);
is('v1 with bech32m reads back', K.hex(K.decodeSegwit('gb', make(bech32m, 1, prog)).program), K.hex(prog));
throws('v1 with bech32', () => K.decodeSegwit('gb', make(bech32, 1, prog)));
throws('v0 with bech32m', () => K.decodeSegwit('gb', make(bech32m, 0, prog.slice(0, 20))));
throws('v1 with 20 bytes', () => K.decodeSegwit('gb', make(bech32m, 1, prog.slice(0, 20))));
throws('a Bitcoin address', () => K.decodeSegwit('gb', 'bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr'));

// 4. Descriptor checksum, from the Bitcoin Core tests and documentation
is('descriptor checksum', K.descriptorChecksum('raw(deadbeef)'), '89f8spxm');
is('descriptor checksum, pkh', K.descriptorChecksum('pkh(02c6047f9441ed7d6d3045406e95c07cd85c778e4b8cef3ca7abac09b95c709ee5)'), '8fhd9pwu');

// 5. Random keys against @scure/btc-signer and bitcoinjs-lib (libsecp256k1)
const scureNet = { bech32: 'gb', pubKeyHash: 77, scriptHash: 139, wif: 128 };
const bjsNet = { messagePrefix: '', bech32: 'gb', bip32: { public: 0, private: 0 }, pubKeyHash: 77, scriptHash: 139, wif: 128 };
const count = Number(process.env.COUNT || 1000);
const fixed = ['00'.repeat(31) + '01', '00'.repeat(31) + '02', 'fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364140'];
for (let i = 0; i < count; i++) {
  const priv = i < fixed.length ? unhex(fixed[i]) : Uint8Array.from(randomBytes(32));
  if (!ecc.isPrivate(priv)) continue;
  const pub = Uint8Array.from(ecc.pointFromScalar(priv, true));
  is('public key', K.hex(K.publicKey(priv)), Buffer.from(pub).toString('hex'));
  const a = Object.fromEntries(['taproot', 'segwit', 'legacy'].map((t) => [t, K.address(pub, t, NET)]));
  is('taproot, scure', a.taproot, btc.p2tr(pub.slice(1), undefined, scureNet).address);
  is('taproot, bitcoinjs', a.taproot, bjs.payments.p2tr({ internalPubkey: pub.slice(1), network: bjsNet }).address);
  is('segwit, scure', a.segwit, btc.p2wpkh(pub, scureNet).address);
  is('segwit, bitcoinjs', a.segwit, bjs.payments.p2wpkh({ pubkey: pub, network: bjsNet }).address);
  is('legacy, scure', a.legacy, btc.p2pkh(pub, scureNet).address);
  is('legacy, bitcoinjs', a.legacy, bjs.payments.p2pkh({ pubkey: pub, network: bjsNet }).address);
  is('taproot form', /^gb1p[02-9ac-hj-np-z]{58}$/.test(a.taproot), true);
  is('segwit form', /^gb1q[02-9ac-hj-np-z]{38}$/.test(a.segwit), true);
  is('legacy form', /^[XY]/.test(a.legacy), true);
  if (i < 100) {
    const other = Uint8Array.from(randomBytes(32));
    for (const t of ['taproot', 'segwit', 'legacy']) {
      is(`${t} key proves its address`, K.proves(priv, t, a[t], NET), true);
      is(`${t} other key does not`, K.proves(other, t, a[t], NET), false);
    }
    const at = 6 + (i % 50), ch = a.taproot[at] === 'q' ? 'p' : 'q';
    throws('one changed letter', () => K.decodeSegwit('gb', a.taproot.slice(0, at) + ch + a.taproot.slice(at + 1)));
  }
}
// 6. The page is still one file that loads nothing from outside, with both printed designs
const policies = [...page.matchAll(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/g)].map((x) => x[1]);
is('one policy, unchanged', policies.join(' | '), "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob: https:; font-src data:; worker-src blob:; child-src blob:; base-uri 'none'; form-action 'none'");
is('the lock leaves only pictures from this page', page.includes('meta.setAttribute("content", "img-src data: blob:");'), true);
is('the lock runs before every other script', page.indexOf('<script') === page.indexOf('<script id="networklock">'), true);
const outside = page.match(/<(?:script|img|image|iframe|source|audio|video|object|embed)\b[^>]*\s(?:src|href|data)="(?!data:|#)[^"]*"|<link rel="(?:stylesheet|preload|preconnect|dns-prefetch)|@import/gi) || [];
outside.push(...(page.match(/\burl\((?!data:|#)[^)]*\)/g) || []));
is('nothing is loaded from outside', outside.join(' '), '');
for (const design of ['modern', 'classic']) is(`the ${design} design can be chosen`, page.includes(`name="design" id="design${design}" value="${design}"`), true);

console.log(`${pass} checks passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
