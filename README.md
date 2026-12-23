# BSTY Paper Wallet

An open source paper wallet generator for GlobalBoost (BSTY), by [GlobalBoost.ai](https://globalboost.ai). It makes Taproot addresses, ready for GlobalBoost Ordinals, and prints them on a card with your own art on the front. Keys are made in your web browser. Nothing is sent to a server, and the page works without an internet connection.

Use it at [paperwallet.globalboost.ai](https://paperwallet.globalboost.ai), or download `index.html` and open it on your own computer.

<img src="paper%20wallet%20example.PNG" alt="Two printable BSTY paper wallets, one with the engraved seal and one with a picture" width="727">

The keys in the picture are samples. Never send coins to an address you saw in a picture.

## The printed wallet

Each wallet is a strip of three panels. Cut it out, fold the **Secret** side back behind the art, then fold the **Share** side back over it. You get a card of 2.5 by 3.5 inches, the size of a trading card, with your art on the front, the address on the back and the private key hidden inside.

- **Your art.** Upload a picture, drop it on the page or paste it. The file never leaves your device. You can also give a link to a picture, see [Pictures from a link](#pictures-from-a-link).
- **No picture?** Each wallet gets its own engraved seal, like the fine line work on a banknote. It is drawn from the wallet's public address, so every address has a different one.
- **Your words.** Add a wallet name and a caption. With a Taproot address the caption is "GlobalBoost Ordinal Ready" until you change it.
- **Print colors.** Neon prints the dark design. Save ink prints the same card on white.
- **Real size.** Two wallets fit on a Letter or A4 page, with cut lines, fold marks and short instructions. Print at 100% scale. The QR codes use the highest error correction level.

## What it does

| Tab | What you get |
| --- | --- |
| **Paper Wallet** | Printable cards as described above, with optional BIP38 passphrase encryption, or a plain list without art. |
| **Single Wallet** | One address and its private key, each with a QR code, and the exact command that imports it. |
| **Bulk Wallet** | Many addresses at once as comma separated values. |
| **Brain Wallet** | A wallet derived from a passphrase you choose. |
| **Vanity Wallet** | Combines two key parts into one wallet, for use with a vanity address pool. Legacy addresses only. |
| **Split Wallet** | Splits a private key into shares, so that a set number of them is needed to rebuild it. |
| **Wallet Details** | Reads a private key in any supported format and shows its address of every type, its other formats and the import commands. |

The page is available in English, Spanish, French, Greek, Italian, German, Czech, Hungarian, Japanese, Chinese and Russian. The newer labels were translated by machine, and corrections are welcome. The printed card and the longer help texts are in English.

## Addresses and private keys

| Type | Starts with | Good for |
| --- | --- | --- |
| **Taproot** (the default) | `gb1p` | Ordinals and inscriptions, and everything else. Pay to taproot, bech32m. |
| **Native SegWit** | `gb1q` | Everyday payments with low fees. Pay to witness public key hash, bech32. |
| **Legacy** | `X` or `Y` | Older wallets and services that only accept the old format. |

One private key has an address of every type. Changing the type on the page keeps the key and shows its other address. The Taproot address is the key path address of the key with no scripts (BIP 86), which is what GlobalBoost Core makes from `tr(KEY)`.

Before a wallet is shown, the page checks it: two separate libraries must agree on the public key, the printed private key must read back as the same key, and a signature made with it must be valid for the address.

New wallets use compressed private keys, which start with a **K** or an **L**. Two things stay as they were, so that nobody loses track of older coins:

- **Brain wallets** made with an earlier version have a Legacy address. Choose Legacy to see the same address again.
- **Split wallets** made with an earlier version combine as before. The page lists the older address and its private key next to the new ones.

Private keys are printed in Wallet Import Format (WIF) for the current wallet, GlobalBoost Core 25 and later. GlobalBoost has written private keys in three ways over the years. All three hold the same secret number and control the same address. Only the first characters differ.

| Wallet version | Key starts with | Compressed key starts with |
| --- | --- | --- |
| GlobalBoost Core 25 and later (current) | 5 | K or L |
| GlobalBoost-Y 0.17 | 7 or 8 | X |
| GlobalBoost-Y 0.16 and older | 7 | X |

A wallet only imports keys written its own way. If you hold a paper wallet printed for an older version, paste its private key into the **Wallet Details** tab. The page reads all three formats, shows the key in the current format, and lists the two older formats for anyone who still runs an older wallet.

## Spending from a paper wallet

Import the private key into the GlobalBoost Core wallet, then send the coins from there. In GlobalBoost Core open **Window**, then **Console**.

The quickest way is to paste the private key into the **Wallet Details** tab on a computer you trust. The page writes the finished command for each address type.

To write the command yourself, use the name that matches the address. Replace `KEY` with the private key from your paper wallet.

| Address type | Descriptor |
| --- | --- |
| Taproot | `tr(KEY)` |
| Native SegWit | `wpkh(KEY)` |
| Legacy | `pkh(KEY)` |

For a Taproot address in a wallet created with GlobalBoost Core 25 or later (a descriptor wallet):

```
getdescriptorinfo "tr(KEY)"
```

Copy the value shown as `checksum`, then run this with that value in place of `CHECKSUM`:

```
importdescriptors '[{"desc":"tr(KEY)#CHECKSUM","timestamp":0,"label":"paper wallet"}]'
```

Wallet files that were created by an older version (legacy wallets):

```
importprivkey "KEY" "paper wallet"
```

That finds coins on the Legacy and Native SegWit addresses of a key, but not on its Taproot address. For Taproot, create a new wallet and use the descriptor.

The wallet then searches the block chain for the coins, which can take a while. If your wallet is encrypted, unlock it first with `walletpassphrase`. Once you have spent from a paper wallet, treat it as used and move anything that is left to a new one.

You can check a balance at any time, without the private key, at [bstyexplorer.globalboost.info](https://bstyexplorer.globalboost.info).

### If the wallet holds an inscription

GlobalBoost Core sees an inscribed boost as ordinary coins and can spend it by accident, even as a fee. Import the key into an empty wallet, and pick the coins by hand (coin control) when you send. The picture you add to the card is only printed. It is not written to the chain.

## Staying safe

- For larger amounts, download `index.html`, move it to a computer that is not connected to the internet, and create your wallets there.
- The page contacts no other site. The logos, typefaces and libraries are inside `index.html`, and a content security policy stops it from loading or sending anything. The one exception is a picture link you ask for yourself, described below.
- **Network lock on**, at the top of the page, means the page has just tested this: it asked for an outside image and the browser refused.
- Use a printer you trust. Shared and network printers can keep copies of what they print.
- Links in the navigation and footer open in a new tab, so a wallet on screen is not lost by clicking one.
- Random numbers come from the browser's cryptographic generator, mixed with your mouse movements, touches or key presses.
- Anyone who sees a private key can spend the coins. Keep printed wallets somewhere dry and private, and treat them like cash.
- A BIP38 passphrase cannot be recovered. If you lose it, the coins are gone.

### Pictures from a link

Uploading a file is the safer way and works offline. If you give a link instead, the page:

1. Saves the link and restarts, so that no private key is in it.
2. Loads that one picture. The site that hosts it can see that someone opened it.
3. Locks itself. The browser then refuses every outside request until the page is closed or reloaded, and no script can undo that.
4. Only then collects randomness and makes your wallets.

No key can be made while the page is still able to load a picture. This also works from a downloaded copy, when the computer is online.

## Checking the page yourself

The page carries its own tests. Add one of these to the address:

| Address ending | What it does |
| --- | --- |
| `?unittests=true` | Runs the key, address and format tests and shows the results at the bottom of the page. |
| `?asyncunittests=true` | Runs the BIP38 encryption tests. These take a few minutes. |
| `?testnet=true` | Switches to GlobalBoost testnet addresses and keys. |
| `?culture=es` | Opens the page in a given language (`en`, `es`, `fr`, `el`, `it`, `de`, `cs`, `hu`, `jp`, `zh-cn`, `ru`). |

The address and key formats follow `src/kernel/chainparams.cpp` in [GlobalBoost-Y](https://bitbucket.org/globalboost/globalboost-y): address version 77, private key version 128 and the bech32 prefix `gb` on mainnet, and 65, 193 and `tb` on testnet.

The address code is `tools/gbkeys.src.js`. It joins the audited [noble](https://github.com/paulmillr/noble-curves) and [scure](https://github.com/paulmillr/scure-base) libraries and has no random number generator of its own. To rebuild it, and to check that the copy inside `index.html` is the same:

```
cd tools
npm ci
npm test
```

That also compares 1,000 random keys with two other libraries and runs published examples from BIP 86, 173, 341 and 350. After a change to `gbkeys.src.js`, run `npm run embed` to put the new build into the page.

## Look and feel

The page uses the [globalboost.ai](https://globalboost.ai) logo, typefaces, navigation and footer on a dark ground with cyan, violet and pink. The two typefaces, Bricolage Grotesque and Instrument Sans, are embedded in `index.html` under the SIL Open Font License. Everything on the printed card except your picture and the seal is drawn as a vector, so it stays sharp at any print size.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole wallet. This one file is all you need to run it. |
| `.htaccess` | Web server settings for the site: HTTPS only, and the same content security policy as the page, sent as headers, plus a rule that stops other sites from framing it. |
| `tools/` | The source, build and tests of the address code. Not needed to run the page or on the web server. |
| `CNAME` | The custom domain for GitHub Pages, which served the site until December 2026. The current hosting doesn't use it. |
| `apple-touch-icon.png` | The icon phones use when the site is added to a home screen. |
| `paper wallet example.PNG` | The picture at the top of this page. |
| `BSTY Paper Wallet preview.png` | A picture of the whole page. |
| `LICENSE` | The license and the notices for the code and typefaces inside `index.html`. |
| `bitbucket-pipelines.yml` | Copies every push on Bitbucket to GitLab. It builds and runs nothing. |

## How the site is published

The site is served from GlobalBoost's cPanel web hosting.

1. In cPanel, the domain `paperwallet.globalboost.ai` has its own folder, also named `paperwallet.globalboost.ai`.
2. That folder holds `index.html`, `apple-touch-icon.png` and `.htaccess` from this repository.
3. The DNS for `globalboost.ai` has an `A` record with the name `paperwallet` that points to the hosting's IP address.
4. The certificate comes from Let's Encrypt through acme.sh, which renews it automatically.

The page and `.htaccess` belong together. With an older `.htaccess` everything works except pictures from a link.

To publish a change, upload the changed files to that folder with cPanel's File Manager. Install the certificate before `.htaccess` on a new host, because it sends every visit to HTTPS.

## Credits

This is a GlobalBoost edition of [bitaddress.org](https://github.com/pointbiz/bitaddress.org) by pointbiz, by way of liteaddress.org and the bstyaddress.org adaptation by mendozg. The JavaScript libraries inside `index.html` keep their own copyright notices and licenses next to their code. The Taproot and SegWit code uses noble and scure by Paul Miller. The typefaces are Bricolage Grotesque by the Bricolage Grotesque Project Authors and Instrument Sans by the Instrument Sans Project Authors.

## License

MIT. See [LICENSE](LICENSE). The GlobalBoost name and logo are not part of the open source license.
