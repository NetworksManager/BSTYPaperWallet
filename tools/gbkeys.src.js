// GBKeys: modern GlobalBoost (BSTY) addresses for the paper wallet.
//
// Everything cryptographic here comes from the audited noble and scure libraries. This file
// only joins the pieces together in the way the BIPs and GlobalBoost Core describe:
//   Taproot        BIP 341 key path with no scripts (BIP 86), bech32m (BIP 350)   gb1p...
//   Native SegWit  P2WPKH (BIP 141), bech32 (BIP 173)                             gb1q...
//   Legacy         P2PKH, base58check                                             X... or Y...
// It has no random number generator. Private keys are made by the page and passed in.
import { schnorr, secp256k1 } from '@noble/curves/secp256k1.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { ripemd160 } from '@noble/hashes/legacy.js';
import { bech32, bech32m, createBase58check, hex } from '@scure/base';

const Point = secp256k1.Point;
const N = Point.Fn.ORDER;
const base58check = createBase58check(sha256);
const hash160 = (bytes) => ripemd160(sha256(bytes));
const toBytes = (a) => (a instanceof Uint8Array ? a : Uint8Array.from(a));
const toBig = (bytes) => BigInt('0x' + hex.encode(bytes));
const to32 = (n) => hex.decode(n.toString(16).padStart(64, '0'));
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// compressed (33 bytes) or uncompressed (65 bytes) public key in, checked 33 bytes out
function compress(pub) {
  return Point.fromBytes(toBytes(pub)).toBytes(true);
}

// BIP 341: Q = P + H_TapTweak(x(P))G, with P taken at its even y. Returns the x-only output key.
function taprootOutputKey(pub) {
  const x = compress(pub).slice(1);
  const internal = schnorr.utils.lift_x(toBig(x));
  const tweak = toBig(schnorr.utils.taggedHash('TapTweak', x));
  if (tweak >= N) throw new Error('Taproot tweak out of range');
  return internal.add(Point.BASE.multiply(tweak)).toBytes(true).slice(1);
}

// The private key that signs for the Taproot output key.
function taprootSigningKey(priv) {
  const d0 = toBig(toBytes(priv));
  const pub = secp256k1.getPublicKey(toBytes(priv), true);
  const d = pub[0] === 3 ? N - d0 : d0;
  const tweak = toBig(schnorr.utils.taggedHash('TapTweak', pub.slice(1)));
  return to32((d + tweak) % N);
}

function encodeSegwit(hrp, version, program) {
  const coder = version === 0 ? bech32 : bech32m;
  return coder.encode(hrp, [version].concat(coder.toWords(program)));
}

// Reads a bech32 or bech32m address back. Throws when anything about it is wrong.
function decodeSegwit(hrp, address) {
  for (const [coder, isM] of [[bech32, false], [bech32m, true]]) {
    let d;
    try { d = coder.decode(address); } catch (e) { continue; }
    if (d.prefix !== hrp) throw new Error('Wrong address prefix');
    const version = d.words[0];
    if (isM !== (version !== 0)) throw new Error('Wrong checksum kind for this address version');
    const program = coder.fromWords(d.words.slice(1));
    if (version === 0 && program.length !== 20 && program.length !== 32) throw new Error('Wrong length');
    if (version === 1 && program.length !== 32) throw new Error('Wrong length');
    return { version, program };
  }
  throw new Error('Not a valid address');
}

// net: { hrp: "gb", p2pkh: 77 }
function address(pub, type, net) {
  if (type === 'taproot') return encodeSegwit(net.hrp, 1, taprootOutputKey(pub));
  if (type === 'segwit') return encodeSegwit(net.hrp, 0, hash160(compress(pub)));
  if (type === 'legacy') return base58check.encode(Uint8Array.from([net.p2pkh, ...hash160(compress(pub))]));
  throw new Error('Unknown address type');
}

// Proves that a private key can spend from an address: decodes the address again, signs a
// message with the private key and checks the signature against what the address commits to.
function proves(priv, type, addr, net) {
  const p = toBytes(priv);
  const msg = sha256(new TextEncoder().encode('GlobalBoost paper wallet self-check ' + addr));
  if (type === 'taproot') {
    const d = decodeSegwit(net.hrp, addr);
    if (d.version !== 1) return false;
    return schnorr.verify(schnorr.sign(msg, taprootSigningKey(p), new Uint8Array(32)), msg, d.program);
  }
  const pub = secp256k1.getPublicKey(p, true);
  let hash;
  if (type === 'segwit') {
    const d = decodeSegwit(net.hrp, addr);
    if (d.version !== 0) return false;
    hash = d.program;
  } else {
    const raw = base58check.decode(addr);
    if (raw[0] !== net.p2pkh) return false;
    hash = raw.slice(1);
  }
  if (!same(hash160(pub), hash)) return false;
  return secp256k1.verify(secp256k1.sign(msg, p, { prehash: false }), msg, pub, { prehash: false });
}

// The checksum GlobalBoost Core expects after a descriptor (same algorithm as Bitcoin Core).
function descriptorChecksum(desc) {
  const INPUT = '0123456789()[],\'/*abcdefgh@:$%{}IJKLMNOPQRSTUVWXYZ&+-.;<=>?!^_|~ijklmnopqrstuvwxyzABCDEFGH`#"\\ ';
  const OUTPUT = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  const GEN = [0xf5dee51989n, 0xa9fdca3312n, 0x1bab10e32dn, 0x3706b1677an, 0x644d626ffdn];
  let c = 1n;
  const step = (v) => {
    const top = c >> 35n;
    c = ((c & 0x7ffffffffn) << 5n) ^ BigInt(v);
    for (let i = 0; i < 5; i++) if ((top >> BigInt(i)) & 1n) c ^= GEN[i];
  };
  let cls = 0, count = 0;
  for (const ch of desc) {
    const pos = INPUT.indexOf(ch);
    if (pos < 0) throw new Error('Character not allowed in a descriptor');
    step(pos & 31);
    cls = cls * 3 + (pos >> 5);
    if (++count === 3) { step(cls); cls = 0; count = 0; }
  }
  if (count > 0) step(cls);
  for (let i = 0; i < 8; i++) step(0);
  c ^= 1n;
  let out = '';
  for (let i = 0; i < 8; i++) out += OUTPUT[Number((c >> BigInt(5 * (7 - i))) & 31n)];
  return out;
}

globalThis.GBKeys = {
  publicKey: (priv) => secp256k1.getPublicKey(toBytes(priv), true),
  compress, taprootOutputKey, address, decodeSegwit, proves, descriptorChecksum,
  sha256: (bytes) => sha256(toBytes(bytes)),
  hex: (bytes) => hex.encode(toBytes(bytes)),
};
