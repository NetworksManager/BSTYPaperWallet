# GlobalBoost Paper Wallet (BSTY)

An open source paper wallet generator by GlobalBoost ([GlobalBoost.ai](https://globalboost.ai)). It makes addresses for BSTY, ready for GlobalBoost Ordinals, and prints them in one of two designs: a modern trading card with your own art, or the classic wallet with the GlobalBoost roundel. Keys are made in your web browser. Nothing is sent to a server, and the page works without an internet connection.

Use it at [paperwallet.globalboost.ai](https://paperwallet.globalboost.ai), or download `index.html` and open it on your own computer.

<img src="paper%20wallet%20example.PNG" alt="Two Modern Card paper wallets, one with the engraved seal and one with a picture" width="727">

The keys in the pictures are samples. Never send coins to an address you saw in a picture.

**On this page:** [Quick start](#quick-start) | [Two designs](#two-designs) | [Every tab, with an example](#every-tab-with-an-example) | [Address types](#address-types) | [Spending](#spending-from-a-paper-wallet) | [Staying safe](#staying-safe) | [Randomness and dice](#randomness-and-dice) | [Checking the page](#checking-the-page-yourself)

## Quick start

1. Open the page and move your mouse, or drag a finger, until the seal is complete.
2. Choose **Modern Card** or **Classic Legacy**. The preview shows exactly what will be printed.
3. Press **Print**. In the print window choose Letter or A4, portrait, and 100% scale.
4. Scan both QR codes on the paper with a phone that is offline, and compare them with the text next to them.
5. Send a small amount to the address first. When you see it in the block explorer, send the rest.

Every tab has a "How it works, step by step, with an example" section, and every group of settings has an **Explain** button. This README says the same things in one place.

## Two designs

The switch is at the top of the Paper Wallet settings. Changing it keeps the same keys. A link can also open the page with the classic design chosen: `index.html?design=classic`.

<img src="design%20styles.png" alt="The design switch and preview, with Modern Card above and Classic Legacy below" width="776">

| | Modern Card (default) | Classic Legacy |
| --- | --- | --- |
| **What it is** | A strip of three panels that folds into a trading card. The private key ends up inside. | The design this page printed before the card: the roundel in the middle, the address on the left, the private key on the right. |
| **Size** | 7.44 by 3.5 inches, folded 2.5 by 3.5 | 5.06 by 2.72 inches, the size of every wallet this page has printed since 2024 |
| **On a page** | 2 | 3 |
| **Front** | Your picture, or an engraved seal drawn from the address | The GlobalBoost roundel |
| **Colors** | Neon, or Save ink | Mostly white, uses little ink |
| **Choose it for** | A gift that looks premium | Old-school offline storage, next to older printed wallets |
| **Both have** | All three address types, BIP38 encryption, your own name and caption, cut lines, and QR codes with the highest error correction | |

**Example, a gift.** Modern Card, Taproot, a photo from the day, the name "Happy birthday, Sofia", Neon. Print on heavy matte paper, fold it, and slide it into a trading card sleeve.

**Example, storage.** Classic Legacy, BIP38 on, two copies on plain paper, kept in two places.

<img src="classic%20wallet%20example.png" alt="Two Classic Legacy paper wallets with the GlobalBoost roundel, one with a Legacy and one with a Taproot address" width="505">

"Classic Legacy" is only the look. It works with Taproot and SegWit addresses as well as Legacy ones. Wallets printed with the 2024 version of this page have the same size but show a turquoise coin picture instead of the roundel.

### Settings

**Art on the front** (Modern Card). Upload a picture, drop it on the page, paste it, or give a link. Large photos are made smaller on your device. "Fill the frame" suits a square photo, "Show it all" a wide logo. Without a picture each wallet gets its own engraved seal, like the fine lines on a banknote. It is drawn from the public address, so no two are alike and it gives nothing secret away. The picture is only printed. It is not written to the chain.

**Wallet name and caption.** The name can have 40 characters, the caption 90. Example: "Happy birthday, Sofia" and "Open when you turn 18". Everybody who sees the wallet can read them, so don't write the amount or a passphrase hint there.

**Neon or Save ink** (Modern Card). Neon prints the dark design. Save ink prints the same card on white. Example: Neon for one gift, Save ink for twenty.

**How many.** "Addresses to generate" is the number of wallets, "Addresses per page" how many go on a sheet. Two cards, three classic wallets or seven lines of the plain list fill a Letter or A4 page, and the page warns you when you ask for more. Example: 10 gifts are 5 pages of Modern Cards.

**BIP38 encryption.** Locks the printed private key with a passphrase, so that someone who finds or photographs the paper can't spend the coins.

1. Tick **BIP38 Encrypt?**, enter a passphrase and press **Generate**. Each wallet takes a few seconds. The printed key then starts with `6P`.
2. Before you send coins, enter that key and the passphrase in **Wallet Details** and check that the address is the same.

Example: protect a gift with the passphrase "correct horse battery staple". The person who gets it must know those words, so tell them in person. That phrase is famous, so make up your own. A lost passphrase can't be reset by anyone, and the coins are gone with it.

**Print settings.** Scale 100% or "Actual size", not "Fit to page". Letter or A4, portrait, default margins, headers and footers off. A Modern Card should measure 3.5 inches from top to bottom, a Classic Legacy wallet 2.72. "Print instructions at the bottom" adds a short guide for the owner. "Plain list, no design" prints only addresses, keys and QR codes.

## Every tab, with an example

The examples below use one public sample key, made from the words "correct horse battery staple". Anyone can spend from it, so never send coins to it. The page warns you whenever that key comes up.

### Paper Wallet

- **What it is.** An address and its private key on paper. The coins stay on the chain, the paper holds the only key.
- **When to use it.** Gifts, and keeping coins for years without a computer that can be hacked.
- **How and example.** See [Two designs](#two-designs).
- **Good to know.** Print before you send coins. When you close the page, the wallets on it are gone. **Generate** makes new keys and does not touch wallets you already printed.

### Single Wallet

- **What it is.** One address and private key, each with a QR code, and the finished line that imports the key.
- **When to use it.** You need one address right now, without a printed design.
- **How.** Press **Generate New Address**, then print it or write it down. To spend, open "Import this key into GlobalBoost Core" and paste the line into the console.
- **Example of that line.**

  ```
  importdescriptors '[{"desc":"tr(L3p8oAcQTtuokSCRHQ7i4MhjWc9zornvpJLfmg62sYpLRJF9woSu)#h906xtyt","timestamp":0,"label":"paper wallet"}]'
  ```

- **Good to know.** Every press of the button forgets the last key.

### Bulk Wallet

- **What it is.** Many wallets at once, as a list with a number, an address and a private key on each line.
- **When to use it.** Giveaways, a shop that shows each customer a new address, or a batch for cold storage.
- **How.** Enter a start index and the number of rows, and press **Generate**. A bar shows the progress, and **Stop** keeps what was made so far. **Save CSV** keeps everything. **Save addresses only** leaves the private keys out.
- **Example.** 50 wallets for a giveaway: start index 1, rows 50. Load every address with the same amount and hand one private key to each winner.
- **Good to know.** The full list can spend every wallet on it, so keep it on an encrypted drive. A web server only ever needs the addresses.

### Brain Wallet

- **What it is.** A wallet worked out from a passphrase. The same words always give the same wallet, to you and to anyone who guesses them.
- **When to use it.** To open a brain wallet you already have. For new coins the Paper Wallet tab is safer, because nothing here is random.
- **How.** Enter the passphrase twice and press **View**. Capitals, spaces and punctuation count.
- **Example of a strong passphrase.** Ten words picked by dice from a word list: `gravel tulip ninety cobalt drift pepper lantern oboe quarry mitten`. Make your own, these are public.
- **Example of a bad one.** "correct horse battery staple" gives the Legacy address `YHxtGGYtSZnBNGAQnHVEpCVraSQJpbjuUb`, which everyone can work out.
- **Good to know.** Brain wallets made with an earlier version of this page have a Legacy address. Choose **Legacy** to see it again.

### Vanity Wallet

- **What it is.** An address that starts with letters you choose. A vanity pool does the search, and this tab joins the two parts of the key. Legacy addresses only.
- **How.** Generate a Step 1 key pair and save its private key. Give the pool the **public** key. Enter your part and the pool's answer in Step 2, choose **Add** unless the pool says multiply, and press **Calculate Vanity Wallet**.
- **Example.** These two parts add up to the address `YHxtGGYtSZnBNGAQnHVEpCVraSQJpbjuUb`:

  ```
  Your part  1111111111111111111111111111111111111111111111111111111111111111
  Pool part  B3AABA0EADB88C54AE48C74B7BA51DD1CA852DFECFF5E372C89E962AC3D28979
  ```

- **Good to know.** Never give your Step 1 private key to a pool. A pool that sends you a finished private key can spend your coins.

### Split Wallet

- **What it is.** Shamir's secret sharing. One private key is cut into shares, and any few of them, as many as you decide, rebuild it. Fewer reveal nothing.
- **When to use it.** For amounts that no single person or place should control.
- **How.** Set the number of shares and how many are needed, then press **Generate**. The page checks that the shares rebuild the key before it shows them. Print them and cut them apart. To combine, enter enough shares and the address you printed, and press **Combine Shares**.
- **Example, 2 of 3.** One share at home, one in a bank deposit box, one with your sister. Any two of these sample shares rebuild the sample key:

  ```
  3XxLNfPnCqdx2FcL4cXfVK3Ro2uuS4586czkEUxxfDm68tP
  3Y2aE8oyaYiZKWeeCqWVNo3EAykUDLNXfRuZyhqHWeMepDK
  3Y8rYtD9snEHhnbXmTq9uDyz6DmSJYe7tSzJWGc2sQNTvMq
  ```

- **Good to know.** With too few shares the math still gives a key, but a wrong one. Enter the printed address and the page tells you whether the key is right. Shares made with an earlier version combine as before, and the older address and key are listed next to the new ones.

### Wallet Details

- **What it is.** The safe way to look inside any private key. It is read in the page and never leaves your computer.
- **When to use it.** To check a paper wallet, find out what an old key is, undo BIP38 encryption, or get the import line.
- **How.** Paste the key and press **View Details**. You see its address of every type, its other formats and the import lines.
- **Example, an old key.** `XtCaY5SNUCCohqFsXTh9kHGhRNEBbLV5qeB6Y1oc9q7Gwn7r581g` was written for the GlobalBoost-Y 0.17 wallet. The page shows the same key in today's format, `L3p8oAcQTtuokSCRHQ7i4MhjWc9zornvpJLfmg62sYpLRJF9woSu`.
- **Good to know.** Typing a key in puts it on that computer. For cold storage do it offline, or move the coins afterwards.

| The key starts with | It is |
| --- | --- |
| `5`, or `K` or `L` when compressed | GlobalBoost Core 25 and later, the format this page prints |
| `7` or `8`, or `X` when compressed | GlobalBoost-Y 0.17 |
| `7`, or `X` when compressed | GlobalBoost-Y 0.16 and older |
| `6P` | Encrypted with BIP38 |
| `S`, 22 to 30 characters | Mini format |
| 64 hex characters, Base64, or 99 dice rolls (B6) | Raw formats |

GlobalBoost has written private keys in three ways over the years. All three hold the same secret number and control the same address. A wallet only imports keys written its own way, so Wallet Details converts them.

## Address types

One private key controls all three. Changing the type keeps the key and shows its other address.

| Type | Starts with | Use it for |
| --- | --- | --- |
| **Taproot** (the default) | `gb1p` | Ordinals and inscriptions, and everything else unless you have a reason not to. Pay to taproot, bech32m. |
| **Native SegWit** | `gb1q` | Plain payments from senders who don't know Taproot yet. Pay to witness public key hash, bech32. |
| **Legacy** | `X` or `Y` | Services that only take the old format. |

The Taproot address is the key path address of the key with no scripts (BIP 86), which is what GlobalBoost Core makes from `tr(KEY)`.

Before a wallet is shown, the page checks it: two separate libraries must agree on the public key, the printed private key must read back as the same key, and a signature made with it must be valid for the address. New wallets use compressed private keys, which start with a **K** or an **L**.

## Spending from a paper wallet

1. **Check the balance** at [bstyexplorer.globalboost.info](https://bstyexplorer.globalboost.info). You don't need the private key for that.
2. **Open GlobalBoost Core 25 or later** on a computer you trust and let it finish syncing.
3. **Get the import line.** Enter the private key in **Wallet Details**, and the passphrase too if the key starts with `6P`. Copy the line for the address type on your paper. For the Taproot address of the sample key it is:

   ```
   importdescriptors '[{"desc":"tr(L3p8oAcQTtuokSCRHQ7i4MhjWc9zornvpJLfmg62sYpLRJF9woSu)#h906xtyt","timestamp":0,"label":"paper wallet"}]'
   ```

4. **Paste it into the console** (Window, then Console). `"success": true` means it worked. If your wallet has a password, unlock it first:

   ```
   walletpassphrase "your wallet password" 600
   ```

5. **Wait for the search.** The wallet looks through the whole chain for the coins. To shorten that, replace the 0 after `timestamp` with a date before the wallet was first used, as Unix time. Example: `1735689600` is January 1, 2025.
6. **Send everything to a new address** and treat the paper as used.

To write the line yourself, use the name that matches the address, `tr(KEY)` for Taproot, `wpkh(KEY)` for Native SegWit or `pkh(KEY)` for Legacy, and ask the wallet for the checksum:

```
getdescriptorinfo "tr(L3p8oAcQTtuokSCRHQ7i4MhjWc9zornvpJLfmg62sYpLRJF9woSu)"
```

The answer has `"checksum": "h906xtyt"`, which goes behind the `#`.

**With a wallet file made by an older version** (a legacy wallet) use this instead:

```
importprivkey "L3p8oAcQTtuokSCRHQ7i4MhjWc9zornvpJLfmg62sYpLRJF9woSu" "paper wallet"
```

It finds coins on the Legacy and Native SegWit addresses of a key, but not on its Taproot address. For Taproot, create a new wallet and use `importdescriptors`.

### If the wallet holds an inscription

GlobalBoost Core sees an inscribed boost as ordinary coins and can spend it by accident, even as a fee. Import the key into an empty wallet, and pick the coins by hand (coin control) when you send.

## Staying safe

1. **Go offline for larger amounts.** Download `index.html`, carry it to a computer that is not connected, and make your wallets there.
2. **Look for "Network lock on".** It means the page tried to reach the internet a moment ago and the browser refused.
3. **Use your own printer, on a cable.** Shared, office and network printers can keep a copy of every page.
4. **Treat the paper like cash.** Whoever holds or photographs the private key can spend the coins.
5. **Test before you trust.** Scan both codes, send a small amount, and import one wallet to see that it spends.
6. **Print two copies** and keep them in two dry, private places.
7. **Keep a BIP38 passphrase apart from the paper**, and make sure someone can find it if you can't.

The page contacts no other site. The logos, typefaces and libraries are inside `index.html`, and a content security policy stops it from loading or sending anything. The one exception is a picture link you ask for yourself.

### Pictures from a link

Uploading a file is the safer way and works offline. If you give a link instead, the page:

1. Saves the link and restarts, so that no private key is in it.
2. Loads that one picture. The site that hosts it can see that someone opened it.
3. Locks itself. The browser then refuses every outside request until the page is closed or reloaded, and no script can undo that.
4. Only then collects randomness and makes your wallets.

No key can be made while the page is still able to load a picture. This also works from a downloaded copy, when the computer is online.

## Randomness and dice

Every key combines two things: numbers from the browser's cryptographic generator, and a pool of 256 bytes that starts out random and changes with each mouse movement, touch or key press.

You can add dice rolls to that pool. Open "Add your own dice rolls" on the start screen, roll a real six-sided die, and type the numbers.

- **Example.** `4 2 6 1 3 5 5 2`. Spaces and new lines don't matter.
- **How many.** 99 rolls hold 256 bits, as much as a private key, and fill the seal on their own. With fewer, your mouse fills the rest.
- **Can it do harm?** No. The rolls are hashed and added to the pool with XOR, and the browser's own numbers go into every key as well. Poor rolls add nothing, but they can't take anything away.
- **Dice alone.** For a key you can check by hand, enter 99 rolls in Wallet Details in base 6 (write 0 for a 6). The first question in that tab explains it.

## Languages and access

The page is available in English, Spanish, French, Greek, Italian, German, Czech, Hungarian, Japanese, Chinese and Russian. Labels and safety notes are translated, the newer ones by machine, and corrections are welcome. The printed wallets and the longer explanations are in English.

Everything works from the keyboard. The arrow keys move between tabs, Enter opens one. Progress and results are announced to screen readers, and the page follows the system settings for high contrast and reduced motion.

## Checking the page yourself

The page carries its own tests. Add one of these to the address:

| Address ending | What it does |
| --- | --- |
| `?unittests=true` | Runs 83 tests of keys, addresses, formats, both printed designs, dice and shares, and shows the results at the bottom of the page. |
| `?asyncunittests=true` | Runs the BIP38 encryption tests. These take a few minutes. |
| `?design=classic` | Opens with the Classic Legacy design chosen. |
| `?testnet=true` | Switches to GlobalBoost testnet addresses and keys. |
| `?culture=es` | Opens the page in a given language (`en`, `es`, `fr`, `el`, `it`, `de`, `cs`, `hu`, `jp`, `zh-cn`, `ru`). |

The address and key formats follow `src/kernel/chainparams.cpp` in [GlobalBoost-Y](https://bitbucket.org/globalboost/globalboost-y): address version 77, private key version 128 and the bech32 prefix `gb` on mainnet, and 65, 193 and `tb` on testnet.

The address code is `tools/gbkeys.src.js`. It joins the audited [noble](https://github.com/paulmillr/noble-curves) and [scure](https://github.com/paulmillr/scure-base) libraries and has no random number generator of its own. To rebuild it, and to check that the copy inside `index.html` is the same:

```
cd tools
npm ci
npm test
```

That also compares 1,000 random keys with two other libraries, runs published examples from BIP 86, 173, 341 and 350, and checks that the page still has its security policy and loads nothing from outside. After a change to `gbkeys.src.js`, run `npm run embed` to put the new build into the page.

## Look and feel

The brand is GlobalBoost, and GlobalBoost.ai is its address. The page uses the GlobalBoost logo, typefaces, navigation and footer on a dark ground with cyan, violet and pink. The two typefaces, Bricolage Grotesque and Instrument Sans, are embedded in `index.html` under the SIL Open Font License. Everything on the printed wallets except your picture, the seal and the roundel is drawn as a vector, so it stays sharp at any print size.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole wallet. This one file is all you need to run it. |
| `.htaccess` | Web server settings for the site: HTTPS only, and the same content security policy as the page, sent as headers, plus a rule that stops other sites from framing it. |
| `tools/` | The source, build and tests of the address code. Not needed to run the page or on the web server. |
| `CNAME` | The custom domain for GitHub Pages, which served the site until December 2026. The current hosting doesn't use it. |
| `apple-touch-icon.png` | The icon phones use when the site is added to a home screen. |
| `paper wallet example.PNG`, `classic wallet example.png`, `design styles.png` | The pictures on this page. |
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
