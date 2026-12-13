# Privacy and data handling

Privora v0.1.1 runs detection in the browser. The extension has no backend, analytics service or remote inference endpoint.

| Information | Location | Lifetime |
| --- | --- | --- |
| Draft and preview | Editor and temporary review interface | During review, editing or a short approval window |
| Site controls and preferences | Chrome extension local storage | Until reset or removal |
| Attempt, warning and edit counts | Page memory | Current session |
| Echo categories, counts, reasons and timestamps | Page memory, opt-in | Current session |
| Activity labels and times | Page memory, opt-in | Up to 80 recent entries |

**Clear session** resets the current tab's state. Changing preferences, reloading the chat, changing URL or reaching the configured idle timeout also resets session data. **Clear all data** resets settings and clears session state. Close any open dashboard snapshots too. If an account changes without changing the URL, clear the session manually.

Static content scripts run on the listed ChatGPT, Gemini, Claude, Copilot and Perplexity hosts. The manifest requests storage and activeTab. Review [the permissions](extension/manifest.json). Site toggles pause detection. Chrome's site access controls govern permission to run.

The host page can read its own editor. Allowed messages are handled by that provider. Clearing Privora cannot delete a message from a provider. Partial masks and missed findings may leave sensitive text visible. The demo writes to the clipboard only when you choose to copy.

Use synthetic examples when reporting issues. Never include a real chat transcript, credential or private identifier.
