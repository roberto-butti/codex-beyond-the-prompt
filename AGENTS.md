# WebLens project guidance

- Keep WebLens small and offline-first. Codex workflows are the subject of the series; the analyzer is a teaching example.
- Use Bun 1.5 and prefer its built-in tools and APIs when they are suitable.
- Keep analysis rules deterministic and report observable facts; do not claim a result predicts search or AI rankings.
- When changing a rule, add or update focused tests and fixtures as needed.
- Run `bun run quality` after code or configuration changes and report the actual result.
- Preserve the local editorial notes in `docs/` and `drafts/`; they are intentionally ignored by Git.
