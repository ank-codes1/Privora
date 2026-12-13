# Privora

**Your data. Your control.** An experimental Chrome extension and offline website for reviewing sensitive text before sending AI chat messages.

## Try it in two minutes

1. [Download the source ZIP](https://github.com/ank-codes1/Privora/archive/5ef905a29a9ac939c32cc9a62fc9b60379116004.zip) and extract it.
2. Open **index.html** in Chrome to run the interactive website. No build, login or API key is required.
3. For the extension, open **chrome://extensions**, enable Developer mode, choose **Load unpacked** and select the extracted **extension** folder containing manifest.json. Keep that folder in place.
4. Reload a supported chat page. Type `Email me at alex@example.org` in a new draft. Check for a warning, select **Redact & review** and verify the replacement before sending. Use synthetic examples only.
5. Pin Privora. Enable cumulative analysis in Settings to try Echo. For a local simulation without contacting a chatbot, open the website's Echo section.

**Experimental.** All adapters need verification against live sites. If the popup reports no composer, or a fictional draft gets through, assume protection is unavailable. The site can already access a draft as you type. Privora cannot retract messages or block every possible transmission.

## What is here

| Path | Role |
|---|---|
| extension/ | Installable Manifest V3 package, settings, dashboard, warning UI and badge worker |
| extension/engine.js | Shared detector, validation, redaction, category severity and combination rules |
| index.html, site.js | Local scanner, animated examples, research dashboard and installation guide |
| research/ | [Technical report](research/report.md), [measurements](research/results.json) and deterministic generator |
| tests/ | Node tests and an optional Chromium fixture run |

### Data flow

```mermaid
flowchart TD
  A[Chat draft] --> B[Local detection]
  D[Website demo] --> B
  B --> C[Merge spans and assess risk]
  C --> E[Review and edit]
  C --> F[Allow send attempt]
  F --> G[Optional category counts]
  G --> C
  G --> H[Local graph]
```

### Protection controls

Monitor allows the send and warns. Protect pauses supported send events above the user threshold. Strict requires editing or sanitization for all detected categories. Send anyway is a one-draft approval in Protect. The redaction button edits the draft and leaves submission to you. Semantic labels preserve category names. Full replaces spans with a generic tag. Partial exposes the last two characters of some values. Credential and financial matches always receive a placeholder. Review each replacement for missed details.

Site toggles pause analysis per hostname. Chrome site-access controls determine actual browser permissions. The extension declares storage for preferences and activeTab for interaction with the selected chat. Static content scripts match ChatGPT, Gemini, Claude, Copilot and Perplexity. There is no external server, remote script, analytics SDK or cloud NLP model.

### Echo and activity

Both are off by default. Edit the severity groups and combination rules in engine.js to adjust scoring. The highest observed severity sets a floor. Two distinct categories raise the minimum to Medium. A listed triple raises it to High because location, affiliation and personal attributes can narrow a group. Repeated categories only raise counts. Tap a graph node to simulate removal. These labels are heuristic.

The page keeps counters, category metadata and optional activity timestamps in memory. Allowed attempts can be counted even if the site later rejects them. Blocked attempts count as analyses. The graph omits blocked attempts. Raw drafts are temporarily used for local review and are never written to extension storage. Reset from the popup, reload, navigate to a different URL, change settings or wait for idle expiry. An unchanged URL cannot distinguish all account or thread changes. Clear manually when switching users. Opening the dashboard shows a snapshot. Return to a tab in the dashboard to refresh. Clearing cannot delete a message sent to a provider.

### Development and reproducibility

Use Node 22+ and Python 3.10+. Core code has no npm dependencies. From the project root run

```sh
node --test tests/*.test.mjs
node research/run.mjs
python3 build.py
python3 -m http.server 8080 --bind 127.0.0.1
```

Visit http://127.0.0.1:8080. The builder creates privora.zip with manifest.json at its root. The generator creates research/dataset.jsonl and refreshes the JSON and JS results. Timing and memory vary. The report describes the original run. The generated dataset and package are excluded from the repository.

For optional real DOM fixtures install Playwright with `python3 -m pip install playwright`, run `python3 -m playwright install chromium`, then `python3 tests/browser.py`. This suite uses intercepted fictional pages. Independently check the current live sites with fictional drafts after browser or website updates.

### Verification and version history

0.1.0 introduces shared rules, local warnings, category graph, website and benchmark. Node simulations exercise control flow using stub editors. They cannot establish live selector compatibility. The website is static. There is no hosted deployment or Chrome Web Store listing.

The guard handles selected clicks, Enter and form submits. Attachments, iframes, voice, custom editors, other shortcuts, and sites reading before submission may bypass it. Rich-text replacement can change formatting or fail. English rules can miss spelling variations, non-English prompts, unlabeled identifiers and unusual key formats. The optional local NER model, independent evaluation and live compatibility certification are future work. Do not rely on this release for secrets.
