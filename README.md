# Privora

![Privora detects alex@example.org in a draft and replaces it with an EMAIL placeholder.](docs/privora.svg)

**Privora reviews AI chat drafts in your browser.** It flags sensitive details, explains why they matched, and lets you edit the text before sending. Its optional Echo feature shows how separate messages can reveal more together.

**Experimental v0.1.1** · Chrome Manifest V3 · Local JavaScript · No API key

[Try it](#try-it) · [Read the study](research/report.md) · [Inspect the detector](extension/engine.js) · [Development guide](docs/development.md) · [Privacy](PRIVACY.md)

## Try it

[Download the v0.1.1 preview ZIP](https://github.com/ank-codes1/Privora/archive/54817d60ad3de052b369157956b9e8d3227f6284.zip) and extract it. The website and extension use the same detection code.

**Offline demo** — Open `index.html` in Chrome. Choose an example, select **Analyze message**, then compare the original and sanitized drafts. The demo works without a chatbot account.

**Chrome extension**

1. Visit `chrome://extensions`, enable **Developer mode** and choose **Load unpacked**.
2. Select the **extension** subfolder containing `manifest.json`. Keep that folder in place.
3. Reload your chatbot tab. Open Privora and check for **Composer found**.
4. Type `Send notes to alex@example.org` without sending it. Select **Redact & review**. The draft should read `Send notes to [EMAIL]`.

> [!WARNING]
> Use fictional details for testing. If you see **No composer found** or no warning, assume the draft is unprotected. A chat provider can read text as you type. Privora cannot guarantee interception.

Adapters target ChatGPT, Gemini, Claude, Copilot and Perplexity. Live compatibility remains unverified. See [troubleshooting](docs/development.md#troubleshooting) if an adapter misses the message box.

## What changes across messages?

Imagine sending three separate drafts with Echo enabled. The graph links categories without keeping their values.

| Fictional message | Category added | Running level |
| --- | --- | --- |
| I am 24 years old. | Age | Contextual |
| I live in Demo City. | Location | Medium |
| My birthday is June 8. | Birthday | High |

The third message completes a configured combination. In the demo, remove the birthday to see the level fall. This simulates a change in the evidence. It cannot erase an earlier disclosure or estimate the probability of identifying someone.

## How the review works

- **Detect** — Patterns, checksums and English disclosure phrases find possible identifiers, credentials and personal attributes.
- **Review** — Monitor warns, Protect pauses matching sends at the selected threshold, and Strict requires editing flagged drafts.
- **Replace** — Choose category labels, full redaction or partial masking. Check the result before submitting.
- **Inspect** — Optional session history and Echo show category counts, timestamps and changes in exposure. Both start off.

## Evaluation

The [benchmark](research/run.mjs) compares three detectors on 1,500 synthetic prompts. A prediction must match both the category and exact text span.

| Detector | Precision | Recall | F1 |
| --- | ---: | ---: | ---: |
| Pattern matching | 66.7% | 33.3% | 44.4% |
| Patterns with validation | 75.0% | 33.3% | 46.2% |
| Validation and context | 88.9% | 88.9% | 88.9% |

The contextual detector flagged **120 of 420 benign prompts**. In a separate test of 420 conversations, Echo caught 120 of 180 intended combinations and flagged 60 of 240 negative scenarios. A generic school statement could be mistaken for a school name.

These are development results from repeated templates used to refine the rules. They do not measure protection on live websites. [Read the methodology and limitations](research/report.md) or [inspect the raw metrics](research/results.json).

## Build and contribute

Use Node.js 22+ and Python 3.10+. No package installation is needed for the core checks.

```sh
node --test tests/*.test.mjs
python3 build.py
node research/run.mjs
```

The build produces `privora.zip`. The benchmark regenerates synthetic inputs and refreshes the result files. [Development guide](docs/development.md) · [Contributing](CONTRIBUTING.md) · [Security reporting](SECURITY.md) · [Changelog](CHANGELOG.md)
