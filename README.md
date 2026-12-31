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

Published:

- [OpenAI Codex Beyond the Basics: 12 Advanced Workflows Every Developer Should Know](https://dev.to/robertobutti/openai-codex-beyond-the-basics-12-advanced-workflows-every-developer-should-know-3do6)
- [OpenAI Codex: Stop Repeating Yourself and Make Your Knowledge Reusable](https://dev.to/robertobutti/openai-codex-stop-repeating-yourself-and-make-your-knowledge-reusable-1j14)
- [OpenAI Codex: Stop Micromanaging and Start Defining Goals](https://dev.to/robertobutti/openai-codex-stop-micromanaging-and-start-defining-goals-33d8)

The planned deep dives are:

- Parallel Software Engineering with Codex: Worktrees and Subagents
- Trust, but Verify: Building Guardrails Around Codex
- Build Self-Repairing Quality Pipelines with Codex
- Extend Codex: MCP, Plugins, and Reusable Capabilities
- Let Codex Work While You Don't: Automation and Cloud Workflows
- Codex as a Programming Platform: CLI, SDK, and Beyond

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

The report checks for a page title, meta description, viewport declaration, HTML `lang` attribute, canonical link and robots meta tag with non-empty content. These are presence checks: they do not validate robots directives or language tags, fetch canonical URLs or predict search or AI rankings. A warning describes the input and does not cause a nonzero exit; missing input and file-read errors do.

Run the test suite or the full quality pipeline:

```bash
bun test
bun run quality
```

The quality command runs tests, type checking, linting and a non-writing formatting check using Bun's built-in tools. The analyzer and tests use local files; dependency installation requires access to the package registry or a populated cache.

## Try the Codex examples

Start Codex in the repository using a supported interface and authenticated account. For an instruction-discovery example, start a fresh session and ask it to summarize the applicable project guidance in [`AGENTS.md`](AGENTS.md). Compare the response with the file.

The repository also includes the [`add-rule` skill](.agents/skills/add-rule/SKILL.md). To reproduce the Article 01 example, create a disposable branch from the checkpoint before the robots rule was added:

```bash
git switch -c experiment/add-rule 638d34ca7bb37d6ea3ff388772a24791679987bc
```

In a Codex session that supports project skills, invoke it with:

```text
$add-rule Add a rule that reports whether a robots meta tag has non-empty content.
```

This task can change project files. Review the diff and run `bun run quality`. Agent output can vary; inspect the result rather than assuming it followed every instruction. The current `main` branch already contains a reviewed implementation of the robots rule.

For the parallel-work experiment, create separate worktrees from the same commit, give each Codex session an independent task, and review and integrate the resulting diffs. The recorded WebLens experiment required conflict resolution because both tasks changed shared files. Worktrees isolate edits but do not prevent merge conflicts.

## Repository structure

| Path                       | Purpose                                  |
| -------------------------- | ---------------------------------------- |
| `src/`                     | WebLens analyzer and CLI                 |
| `fixtures/`                | Local HTML inputs for examples and tests |
| `tests/`                   | Bun tests for the analyzer               |
| `AGENTS.md`                | Project guidance for Codex sessions      |
| `.agents/skills/add-rule/` | Reusable rule-development skill          |
