# BSTY Paper Wallet

An open source paper wallet generator for GlobalBoost (BSTY). It creates legacy addresses and their private keys in your web browser. Nothing is sent to a server, and the page works without an internet connection.

Use it at [paperwallet.globalboost.ai](https://paperwallet.globalboost.ai), or download `index.html` and open it on your own computer.

<img src="paper%20wallet%20example.PNG" alt="Three printable BSTY paper wallets" width="486">

The keys in the picture are samples. Never send coins to an address you saw in a picture.

## What it does

| Tab | What you get |
| --- | --- |
| **Single Wallet** | One address and its private key, each with a QR code. |
| **Paper Wallet** | Printable wallets with the GlobalBoost roundel, three to a page, with optional BIP38 passphrase encryption. |
| **Bulk Wallet** | Many addresses at once as comma separated values. |
| **Brain Wallet** | A wallet derived from a passphrase you choose. |
| **Vanity Wallet** | Combines two key parts into one wallet, for use with a vanity address pool. |
| **Split Wallet** | Splits a private key into shares, so that a set number of them is needed to rebuild it. |
| **Wallet Details** | Reads a private key in any supported format and shows its address and its other formats. |

The page is available in English, Spanish, French, Greek, Italian, German, Czech, Hungarian, Japanese, Chinese and Russian.

## Addresses and private keys

Addresses are legacy (pay to public key hash) addresses. They start with an **X** or a **Y**.

Private keys are printed in Wallet Import Format (WIF) for the current wallet, GlobalBoost Core 25 and later. GlobalBoost has written private keys in three ways over the years. All three hold the same secret number and control the same address. Only the first characters differ.

| Wallet version | Key starts with | Compressed key starts with |
| --- | --- | --- |
| GlobalBoost Core 25 and later (current) | 5 | K or L |
| GlobalBoost-Y 0.17 | 7 or 8 | X |
| GlobalBoost-Y 0.16 and older | 7 | X |

A wallet only imports keys written its own way. If you hold a paper wallet printed for an older version, paste its private key into the **Wallet Details** tab. The page reads all three formats, shows the key in the current format, and lists the two older formats for anyone who still runs an older wallet.

## Spending from a paper wallet

Import the private key into the GlobalBoost Core wallet, then send the coins from there. In GlobalBoost Core open **Window**, then **Console**. Replace `YOURPRIVATEKEY` with the private key from your paper wallet.

Wallets created with GlobalBoost Core 25 or later (descriptor wallets):

```
getdescriptorinfo "pkh(YOURPRIVATEKEY)"
```

Copy the value shown as `checksum`, then run this with that value in place of `CHECKSUM`:

```
importdescriptors '[{"desc":"pkh(YOURPRIVATEKEY)#CHECKSUM","timestamp":0,"label":"paper wallet"}]'
```

Wallet files that were created by an older version (legacy wallets):

```
importprivkey "YOURPRIVATEKEY" "paper wallet"
```

The wallet then searches the block chain for the coins, which can take a while. If your wallet is encrypted, unlock it first with `walletpassphrase`. Once you have spent from a paper wallet, treat it as used and move anything that is left to a new one.

You can check a balance at any time, without the private key, at [bstyexplorer.globalboost.info](https://bstyexplorer.globalboost.info).

## Staying safe

- For larger amounts, download `index.html`, move it to a computer that is not connected to the internet, and create your wallets there.
- The page loads nothing from other sites. The logos and typefaces are inside `index.html`, and a content security policy in the page stops it from contacting anything outside itself.
- Links in the navigation and footer open in a new tab, so a wallet on screen is not lost by clicking one.
- Random numbers come from the browser's cryptographic generator, mixed with your mouse movements, touches or key presses.
- Anyone who sees a private key can spend the coins. Keep printed wallets somewhere dry and private, and treat them like cash.
- A BIP38 passphrase cannot be recovered. If you lose it, the coins are gone.

## Checking the page yourself

The page carries its own tests. Add one of these to the address:

| Address ending | What it does |
| --- | --- |
| `?unittests=true` | Runs the key, address and format tests and shows the results at the bottom of the page. |
| `?asyncunittests=true` | Runs the BIP38 encryption tests. These take a few minutes. |
| `?testnet=true` | Switches to GlobalBoost testnet addresses and keys. |
| `?culture=es` | Opens the page in a given language (`en`, `es`, `fr`, `el`, `it`, `de`, `cs`, `hu`, `jp`, `zh-cn`, `ru`). |

The address and key formats follow `src/kernel/chainparams.cpp` in [GlobalBoost-Y](https://bitbucket.org/globalboost/globalboost-y): address version 77 and private key version 128 on mainnet, 65 and 193 on testnet.

## Look and feel

The page shares its colors, typefaces, navigation and footer with [globalboost.ai](https://globalboost.ai). The two typefaces, Bricolage Grotesque and Instrument Sans, are embedded in `index.html` under the SIL Open Font License. The printable wallet is drawn as a vector, so it stays sharp at any print size.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole wallet. This one file is all you need to run it. |
| `.htaccess` | Web server settings for the site: HTTPS only, and the same no-outside-connections rule as the page, sent as headers, plus a rule that stops other sites from framing it. |
| `CNAME` | The custom domain for GitHub Pages, which served the site until December 2026. The current hosting doesn't use it. |
| `apple-touch-icon.png` | The icon phones use when the site is added to a home screen. |
| `paper wallet example.PNG` | The picture at the top of this page. |
| `LICENSE` | The license and the notices for the code and typefaces inside `index.html`. |

## How the site is published

The site is served from GlobalBoost's cPanel web hosting.

1. In cPanel, the domain `paperwallet.globalboost.ai` has its own folder, also named `paperwallet.globalboost.ai`.
2. That folder holds `index.html`, `apple-touch-icon.png` and `.htaccess` from this repository.
3. The DNS for `globalboost.ai` has an `A` record with the name `paperwallet` that points to the hosting's IP address.
4. The certificate comes from Let's Encrypt through acme.sh, which renews it automatically.

To publish a change, upload the changed files to that folder with cPanel's File Manager. Install the certificate before `.htaccess` on a new host, because it sends every visit to HTTPS.

## Credits

This is a GlobalBoost edition of [bitaddress.org](https://github.com/pointbiz/bitaddress.org) by pointbiz, by way of liteaddress.org and the bstyaddress.org adaptation by mendozg. The JavaScript libraries inside `index.html` keep their own copyright notices and licenses next to their code. The typefaces are Bricolage Grotesque by the Bricolage Grotesque Project Authors and Instrument Sans by the Instrument Sans Project Authors.

## License

MIT. See [LICENSE](LICENSE). The GlobalBoost name and logo are not part of the open source license.
