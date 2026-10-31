# Contributing

ForgeFront Factory Resilience is publicly visible for judging under the proprietary [LICENSE](LICENSE). Public visibility does not grant reuse rights. Obtain maintainer authorization before contributing or redistributing code. Do not include third-party assets without verified rights and attribution.

The current hackathon implementation lives under `hackathon/`; the root runtime is historical reference. Read [AGENTS.md](AGENTS.md), [RUN_GUIDE.md](hackathon/RUN_GUIDE.md), [HACKATHON_CONTRIBUTIONS.md](hackathon/HACKATHON_CONTRIBUTIONS.md) and [SECURITY_CONTROLS.md](hackathon/SECURITY_CONTROLS.md). Product AI uses the documented Meta models only. Keep `operationalRelease` false and label synthetic data, illustrative costs and explicit offline Sample mode.

Describe the observed problem and expected behavior in an issue. For changes, write a failing regression test first, implement the behavior, update matching documentation, and run `npm test --prefix hackathon`, `npm test`, `npm run check` and `npm run check:judge --prefix hackathon`. Run the full browser flow when changing interaction behavior. Scan history and working-tree content with gitleaks before maintainer review. Back up existing files before editing; backup files and private local state must stay ignored.

Never attach keys, operator tokens, real factory data, personal paths, export passphrases or unredacted logs. Capture test output with `node hackathon/scripts/capture-evidence.mjs output.txt node --test path/to/test.mjs`. Keep evidence truthful about live versus Sample results. Report security issues privately using [SECURITY.md](SECURITY.md), rather than a public issue. Maintainers review and commit approved work; this build run leaves its diff uncommitted.
