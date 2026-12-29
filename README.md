# Codex Beyond the Prompt

A practical exploration of advanced OpenAI Codex capabilities and engineering workflows. The series looks at how developers can give Codex project context, delegate work, verify results and integrate agentic workflows with their existing tools.

**WebLens is the shared playground. Codex is the subject.** WebLens is a small, offline-first Bun and TypeScript application that checks local HTML. Its examples are designed to make the Codex workflows easy to try in another repository or technology stack.

## What the series explores

The overview and planned deep dives cover:

- Project instructions with `AGENTS.md` and reusable skills.
- Planning, measurable goals, Git worktrees and subagents.
- Deterministic checks, code review, hooks, sandboxing and approvals.
- Model Context Protocol (MCP), plugins, scheduled tasks and cloud work.
- Noninteractive Codex execution, the SDK and iterative repair loops.

These are topics for the series, not a list of integrations already implemented in this repository. An iterative repair loop is a developer-owned workflow pattern; WebLens does not yet include one. Feature availability depends on the Codex interface and configuration.

## Article series

No published article links have been confirmed yet. Article 00, **Codex Beyond the Prompt: A Practical Guide to Advanced Workflows**, is in draft. Planned deep dives include persistent context and skills, goals, parallel work, verification, repair loops, extensions, asynchronous work and programmatic integration. Titles and scope may change.

Article drafts and research notes are maintained locally in `drafts/` and `docs/` and are excluded from Git. They are not included in a clone.

## Run WebLens

Install [Bun](https://bun.com/) 1.5 and Git, then clone the repository and install dependencies:

```bash
git clone https://github.com/roberto-butti/codex-beyond-the-prompt.git
cd codex-beyond-the-prompt
bun install --frozen-lockfile
```

Analyze either local fixture:

```bash
bun run analyze fixtures/valid.html
bun run analyze fixtures/missing-title.html
```

The report checks for a page title, meta description, viewport declaration, HTML `lang` attribute and canonical link. These are presence checks: they do not validate language tags, fetch canonical URLs or predict search or AI rankings. A warning describes the input and does not cause a nonzero exit; missing input and file-read errors do.

Run the test suite or the full quality pipeline:

```bash
bun test
bun run quality
```

The quality command runs tests, type checking, linting and a non-writing formatting check using Bun's built-in tools. The analyzer and tests use local files; dependency installation requires access to the package registry or a populated cache.

## Try the Codex examples

Start Codex in the repository using a supported interface and authenticated account. For an instruction-discovery example, start a fresh session and ask it to summarize the applicable project guidance in [`AGENTS.md`](AGENTS.md). Compare the response with the file.

The repository also includes the [`add-rule` skill](.agents/skills/add-rule/SKILL.md). In a Codex session that supports project skills, invoke it with a bounded request, for example:

```text
$add-rule Add a rule that reports whether a robots meta tag has non-empty content.
```

This task can change project files. Use a disposable branch or Git worktree if you want to keep your checkout clean, then review the diff and run `bun run quality`. Agent output can vary; inspect the result rather than assuming it followed every instruction.

For the parallel-work experiment, create separate worktrees from the same commit, give each Codex session an independent task, and review and integrate the resulting diffs. The recorded WebLens experiment required conflict resolution because both tasks changed shared files. Worktrees isolate edits but do not prevent merge conflicts.

## Repository structure

| Path                         | Purpose                                                     |
| ---------------------------- | ----------------------------------------------------------- |
| `src/`                       | WebLens analyzer and CLI                                    |
| `fixtures/`                  | Local HTML inputs for examples and tests                    |
| `tests/`                     | Bun tests for the analyzer                                  |
| `AGENTS.md`                  | Project guidance for Codex sessions                         |
| `.agents/skills/add-rule/`   | Reusable rule-development skill                             |
| `CODEX_PROJECT_BOOTSTRAP.md` | Project vision, editorial roadmap and verification approach |
