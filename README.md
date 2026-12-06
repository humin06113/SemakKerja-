# SemakKerja

A browser extension that helps Malaysians spot fake job offers. Highlight a job ad, a Facebook post or an email, click the small shield icon that appears, and see how closely the text matches common scam patterns.

*Semak kerja* is Malay for "check the job".

> **Status:** prototype (v0.6.0). It checks wording and context only. It cannot tell you whether a company is real, so treat the result as a prompt to verify, not a verdict.

## Why an extension and not a form

Nobody wants to copy and paste a job ad into a form. The extension works where the person is already reading: click the icon, get the result. On supported sites the icon is already next to the job title, so there is nothing to select. On every other site you highlight the text instead. The same engine can also power a web page.

## Features

- **One-click check on supported sites.** On JobStreet, a small shield icon sits right after the job title. Click it and the extension reads the whole job ad (title, company, pay, location and description) and leaves out the job list and "similar jobs" sections. The result panel opens beside the ad, over the job list, so the ad stays readable. A coloured dot on the icon previews the result.
- **Highlight to check (any site).** A round shield button appears beside the end of your selection, like Grammarly. A small coloured dot previews the result: grey (nothing found), amber (some warning signs), red (high risk).
- **Other ways in.** Right-click the selection and choose "Check with SemakKerja", click the toolbar icon, or press `Alt+Shift+S`. With nothing selected, the toolbar icon and shortcut open a paste box that works on any site.
- **A score and a verdict.** A 0-100 score with a verdict: Some warning signs (15+), Suspicious (40+), High risk (70+).
- **Reasons you can read.** Each warning shows a High or Medium label, a one-line explanation and the exact words that triggered it.
- **A 997 banner.** From a score of 40 up, the panel opens with "Already paid or shared details? Call 997 and your bank straight away."
- **Next steps.** Short checklist: look the company up on SSM (ssm.com.my), search "Semak Mule PDRM" with the phone number and bank account, find the company's website yourself, never pay or send IC and bank details before verifying.
- **Dark mode.** The panel follows the system theme. It is rendered in a Shadow DOM, so site styles don't affect it.

## What it checks

**Wording rules** (`engine.js`, each with a weight)

| Rule | Examples |
| --- | --- |
| Asks for payment | registration, processing or training fees, deposits, top-ups, "pay first" |
| Asks for codes or a selfie with ID | OTP, TAC, PIN, CVV, password, selfie holding ID |
| Mentions IC or bank details | IC copy, MyKad, bank account |
| Job or travel abroad (strong) | Cambodia, Myanmar, Laos, free flight, visa or accommodation, call centre abroad |
| Mentions work abroad (mild) | "overseas", "abroad" on their own |
| Asks you to move money | receive and forward money, payment agent, `terima wang` |
| "Easy task" pattern | like and share, rating tasks, daily commission |
| Too easy or too good | no experience, no interview, urgent, work from home |
| Contact through chat apps | WhatsApp, Telegram, WeChat |
| Claims to act for another company | "on behalf of", "authorised agent" |

Rules cover English and Bahasa Malaysia. `OTP`, `TAC`, `PIN` and `CVV` are case-sensitive, so the ordinary word "pin" doesn't trigger them.

**Hard-stop floors.** One strong signal sets a minimum score so it can't read as mild: payment and codes at least 40, moving money and scam-region abroad jobs at least 70.

**Links.** Shortened URLs, raw IP addresses, lookalike (punycode) characters, throwaway TLDs, many hyphens and plain `http`.

**Context checks** (`analyze.js`)

- **Pay.** Converts per-hour, day, week, month or year pay to a monthly figure (handles `RM3k`, ranges, `USD 500`), guesses the role level from the text (intern, entry, mid, senior, director) and compares against a rough band. Also flags pay below the RM1,700 monthly minimum wage for full-time roles.
- **Currency.** Flags pay in a foreign currency for a Malaysian job, treats crypto pay or a wallet request as a strong flag, and asks which currency is meant for a bare `$`.
- **Employer.** The text or page title should name a registered company (for example "... Sdn Bhd") or give a labelled SSM number. On open platforms (Facebook, Instagram, Xiaohongshu, TikTok, LinkedIn, Telegram, WhatsApp Web, Threads, X, Reddit) an unnamed employer is flagged and the score cannot stay at zero. A bare 12-digit number is not accepted as an SSM number.
- **Contact details.** Free email addresses (Gmail and similar) and a phone number with no company email.
- **Account age.** Read from the page where it is shown ("Page created", "Date joined"); otherwise the panel offers a dropdown. A new account with an easy or high-paying offer is a strong flag.
- **Location.** No automatic verdict. If an address or landmark is found, the panel links to Google Maps so you can check it yourself.

## Privacy

Everything runs locally in your browser. There are no network calls, no API keys, no analytics and no accounts, and the text you highlight is never sent anywhere. The only outbound action is a link you choose to click, such as the Google Maps check.

The extension asks for the `contextMenus` permission and injects its scripts on all pages (`<all_urls>`) so the icon can appear wherever you read. Chrome shows this as "read and change all your data on all websites", although the code only reads the text you select.

## Install (Chrome, Edge, Brave)

1. Download or clone this repository.
2. Open `chrome://extensions` (Edge: `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the `semakkerja-extension` folder.
5. Reload any page that was already open, then highlight some text.

If the button doesn't appear, reload the page, or click the toolbar icon (pin it from the puzzle-piece menu) or press `Alt+Shift+S` to open the paste box. For errors, open the extension's **Errors** button on `chrome://extensions`.

## Project layout

```
semakkerja-extension/
  manifest.json   Manifest V3: permissions, content scripts, shortcut
  engine.js       Wording rules, link checks, scoring and verdict levels
  analyze.js      Pay, currency, employer, account age and location checks
  content.js      Highlight button, site adapters (inline icon), result panel, page-age detection
  background.js   Right-click menu, toolbar icon and keyboard shortcut
  icons/          16, 48 and 128 px icons
```

Load order matters: `engine.js`, then `analyze.js`, then `content.js` (set in `manifest.json`). `analyze.js` uses helpers defined in `engine.js`.

## Customising

- To support another site, add an adapter to the `ADAPTERS` list in `content.js`. It needs a `match(hostname)` function and a `find()` function that returns `{anchor, container}` pairs: the element to put the icon in, and the element whose text is scanned.
- To change or add a rule, edit the `TR` list in `engine.js`. Each rule has an `id`, label, weight `w`, severity, a regex `src` (case-insensitive), an optional case-sensitive regex `cs` and an explanation.
- To change the minimum score for hard-stop rules, edit `FLOOR` in `engine.js`.
- To change pay bands or exchange rates, edit `BANDS` and `RATES` in `analyze.js`.

After any change, click the reload icon on the extension's card in `chrome://extensions`.

## Limitations

- **It judges wording, not the company.** It cannot verify SSM registration, phone numbers or bank accounts. Use the checklist links for that.
- **No credit-bureau (CTOS) integration.** There is no open API for it, and calling external services would break the privacy design. CTOS also reports credit standing, not scams.
- **Rules are regex-based.** Real job ads can trigger them (a genuine role that mentions WhatsApp or "urgent"), and scammers can reword around them. For example, "no registration fee" currently still counts as a fee mention.
- **Pay bands and exchange rates are hard-coded rough guides**, not market data, and may be out of date.
- **Account age** is only detected when the site shows it, and Facebook and LinkedIn often hide it.
- **The one-click icon currently supports JobStreet only.** It relies on JobStreet's `data-automation` attributes and has been tested on a mock page, not yet against live JobStreet, so selectors may need adjusting. Facebook and LinkedIn need their own adapters; until then, highlight the post text. If the icon doesn't appear on JobStreet, highlighting still works.
- **Desktop browsers only.** Chrome extensions don't run in most mobile apps, where many victims see these offers.
- **Not yet covered by an automated test suite.**

## Ideas for later

- One-click icon adapters for Facebook (next to the poster's name) and LinkedIn, with "See more" expanded and comments left out.
- Show detected company name, SSM number, phone and bank account with copy buttons and one-click links to SSM and Semak Mule.
- Recognise a company email domain as a hint for employer identification, with a prompt to verify it.
- Skip negated phrases such as "no registration fee".
- Chinese and Bahasa Malaysia interface and Chinese scam keywords (for Xiaohongshu).
- "Copy summary" and "Wrong result?" buttons.
- Limit the highlight button to job-like text, with a pause-on-this-site option.
- A web page or PWA with a Share Target for phones.
- Unit tests with sample texts and the expected verdict band for each.

## If you think you've been scammed

Stop contact, don't send more money, and call **997** and your bank immediately. Search "Semak Mule PDRM" to check a phone number or bank account.

## Disclaimer

SemakKerja is an informational tool, not legal or financial advice. A low score is not a guarantee that an offer is genuine, and a high score is not proof that it is a scam. Always verify an employer through official channels.

## License

No license has been chosen yet. Add one (for example MIT) before publishing.
