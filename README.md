# WebLens

WebLens is a small, offline-first playground for the **Codex Beyond the Prompt** article series. Codex workflows are the subject; the analyzer supplies reproducible examples.

The rules report whether a page has a non-empty title and meta description, a viewport meta tag and a canonical link with a non-empty href in its head, and a non-empty `lang` attribute on its `html` element. The language and canonical checks report presence; they do not validate language tags or fetch URLs. Results describe the input; they do not predict search ranking or AI visibility.

## Requirements

Bun 1.5. Install the project development dependency with `bun install`.

```bash
bun run analyze fixtures/valid.html
bun run analyze fixtures/missing-title.html
bun run quality
```

The quality command runs tests, type checking, linting and a non-writing format check. A warning in an analysis report is an observation about the page, not a CLI failure; missing input and read errors exit nonzero. No network access is needed to analyze the fixtures.

The project brief is in `CODEX_PROJECT_BOOTSTRAP.md`. Local editorial and verification notes in `docs/` and `drafts/` are excluded from Git.
