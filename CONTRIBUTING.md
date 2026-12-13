# Contributing to Privora

Reproduce the issue with fictional text. Include the browser version, platform, Privora version, mode, expected behavior and actual result. Remove personal data from screenshots. Follow [security reporting](SECURITY.md) for sensitive issues.

For changes, create a topic branch and keep each pull request focused. Add a regression test and run the [development checks](docs/development.md). For a detector change, include both a positive case and a benign lookalike. For an adapter change, check keyboard, click, paste, multiline text and navigation. Identify which tests used fixtures and which used live pages.

Keep draft content out of logging, persistence, analytics and outbound requests. Document new permissions, dependencies and retention changes. Explain any changes in benchmark errors alongside headline metrics.
