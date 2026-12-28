# Codex Beyond the Prompt — Project and Editorial Bootstrap

**Project:** WebLens / Codex Beyond the Prompt  
**Document purpose:** a complete handoff from the planning conversation to a new Codex workspace.  
**Status:** editorial and technical brief; implementation and feature-by-feature verification are still to be done.  
**Working language:** English for the repository, code, documentation and publishable article drafts. Discussion with the author can take place in Italian or English.

---

## 1. Start here: instructions for Codex

You are collaborating with Roberto Butti, a software engineer, technical author and open-source maintainer, to create a practical editorial series about **advanced OpenAI Codex capabilities**. The project begins in an empty directory. We will develop a small example repository called **WebLens** while writing the articles incrementally in a `drafts/` directory.

Treat this document as the project's initial source of intent, scope, editorial principles and roadmap. Read it in full before making changes.

The central rule is:

> **WebLens is the playground. Codex is the subject.**

We are not writing a tutorial about building a website analyzer with AI. We are teaching developers what they can do with Codex beyond typing prompts into a chat, when they should use the available capabilities, and how to get started with each one.

Work with the author in small, reviewable stages. Build only the application functionality necessary to explain the next Codex capability. Do not attempt to implement the entire roadmap or draft all articles in a single session. Do not publish, push to a remote repository, create real scheduled jobs, or enable broad permissions without the author's explicit direction.

### First assignment

1. Inspect the working directory, installed tools, existing instructions, Git state and available Codex interfaces. Do not overwrite any existing files.
2. Propose a minimal implementation and confirm any consequential decisions that remain unclear; the defaults in this document are intentionally conservative. Proceed with straightforward local scaffolding when appropriate.
3. Establish the initial repository structure, a very small deterministic WebLens core, a fixture and an automated test. Set up a reliable, locally runnable quality command. Keep the baseline simple and explain how to run it.
4. Create `drafts/` and a short article-series editorial index, with a working outline for Article 00. Preserve this document in the repository as a planning reference if it is not already there.
5. Establish a research/verification record for the Codex capabilities. Start with the official Codex documentation and distinguish confirmed facts from hypotheses and untested examples.
6. Run the initial tests and quality checks. Report what was created, the actual observed results, any limitations, and the next small milestone. Stop after the baseline and overview outline; then work with the author on the first article.

Do not invent observed outputs or claim to have tested Codex features that cannot be exercised in the current environment. If the required tool or interface is unavailable, state that fact and propose a reproducible procedure for the author to run.

---

## 2. Editorial vision

### Working series title

**Codex Beyond the Prompt**  
*From coding assistant to engineering platform.*

Possible overview titles:

- Beyond the Prompt: Unlocking the Power of OpenAI Codex
- OpenAI Codex Beyond the Basics: A Practical Developer's Guide
- Beyond the Prompt: Powerful Ways to Use OpenAI Codex

Do not lock a number into the title until the actual selection is validated.

### Purpose and audience

The audience is developers who already use Codex or a coding agent for everyday tasks such as implementing features, debugging, generating tests and refactoring. They may not be aware of persistent instructions, reusable skills, goals, worktrees, subagents, hooks, integrations, scheduled work or programmatic execution.

The desired reader reaction is: **“I didn't know Codex could do that. Now I understand when and how to use it.”**

This is not a beginner introduction to prompting, a product feature catalog, a feature-by-feature comparison with another agent, a GEO tutorial, or a full WebLens implementation guide. The value comes from connecting each Codex capability to a recognizable developer problem, a tiny hands-on example and a practical takeaway.

The project originated from a discussion of a multi-post account attributed to Boris Cherny describing his workflow with Claude Code. Its themes included parallel work, remote execution, approvals, verification, recurring maintenance, outcome-oriented delegation, external context, repository principles, automated review, optimization and ambitious tasks. The text was supplied in the planning conversation; the original thread was not independently verified. These themes inspired the exploration, but **do not use that account as the outline, reproduce its wording, or make one-to-one product comparisons**. If the author opts to mention the inspiration publicly, verify the original attribution and URL first. Build the actual article around the Codex ecosystem, its native concepts, interfaces, commands, configurations and workflows.

### The author's perspective

- Practical engineering over marketing and hype.
- Strong interest in deterministic tooling: automated tests, linting, formatting, static analysis, repeatable quality pipelines and TDD.
- Comfortable with PHP, Laravel, JavaScript/TypeScript, Bun and modern web development. The example uses TypeScript/Bun to keep the setup lightweight, but the principles should transfer to PHP and other stacks.
- An existing line of thought on allocating intelligence appropriately: use deterministic tools for objective checks and agentic reasoning where judgment or problem-solving is needed.
- Clear, professional, approachable English for an audience of developers, architects and technical practitioners.

Potential connection to the author's earlier writing: *Allocating Intelligence — Rethinking Where AI Belongs in Software*, *The Last Human-Readable Code*, and *Expand the Radius of Software Engineering*, as well as articles about PHP tooling and Bun quality pipelines. These connections are optional context, not required references or claims.

### Editorial principles

1. **Codex first, application second.** Every example must demonstrate a meaningful Codex capability.
2. **Small examples, powerful concepts.** The complexity of an example must never exceed the complexity of the concept being explained.
3. **Show, don't just tell.** Include a small actionable command, configuration, interaction or workflow wherever it helps.
4. **Evidence over hype.** Verify documented commands and actually execute examples when possible. Clearly distinguish documentation, observation and recommendation.
5. **Beyond prompting.** Focus on the tools available around the agent, not just better prompt wording.
6. **Transferable knowledge.** A reader should be able to apply the idea in an unrelated repository.
7. **Codex-native.** Use current, precise Codex terminology and actual Codex mechanisms; avoid comparisons with Claude Code or other vendors.
8. **No unnecessary repetition.** The overview introduces capabilities; detailed articles deepen them. Keep intros short and end sections with a practical takeaway.
9. **Think in situations.** Start with a problem the reader recognizes, then introduce the feature.
10. **Be honest about limits.** Greater autonomy does not guarantee correctness; permissions, context, cost, availability and deterministic validation matter.

A useful test: if we need three paragraphs about WebLens before we can explain a Codex feature, simplify the example or choose another.

---

## 3. Publication strategy

We originally considered a single short article, then recognized that the material warranted a modular series. Write the overview first, followed by independent, coherent deep dives. Each article should work as a standalone DEV Community (DEV.to) publication while linking to the common repository and related published articles as they become available.

- **Overview:** discovery — what is available, why it is useful and a tiny example of how to start.
- **Deep dives:** mastery — selected mechanisms, reproducible workflows, meaningful caveats and tested code/configuration.
- **Repository:** one shared, evolving set of examples. It should remain useful even as article drafts change.
- **Future guide/book:** optional result of consolidating the Markdown articles after publication, not an initial project obligation. The author's Camene Markdown publishing project could eventually help produce EPUB/PDF/HTML.

Target approximately 2,000–2,500 words for the overview, 1,200–1,800 words for most deep dives, and up to 2,500 for a particularly valuable technical article such as repair loops. These are editorial guidelines, not quotas. Prefer a shorter useful article over artificial completeness.

### Draft organization

Use stable filenames in `drafts/`:

| File | Working title | Scope |
|---|---|---|
| `00-beyond-the-prompt.md` | Beyond the Prompt: Unlocking the Power of OpenAI Codex | Overview and discovery |
| `01-teach-codex-how-you-work.md` | Teach Codex How You Work | Persistent context, skills, skill creation and evaluation |
| `02-from-prompts-to-goals.md` | From Prompts to Goals | Planning, goals and measurable verification |
| `03-parallel-engineering.md` | Multiply Your Engineering Capacity | Worktrees, subagents, side chats, queue and steer |
| `04-trust-but-verify.md` | Trust, but Verify | Hooks, sandbox, approvals and review |
| `05-iterative-repair-loops.md` | Build Self-Repairing Quality Pipelines with Codex | Deterministic tooling, agent loops, bounded repair orchestration |
| `06-extend-codex.md` | Extend Codex | MCP and plugins |
| `07-asynchronous-codex.md` | Let Codex Work While You Don't | Automations, cloud environments and remote supervision |
| `08-codex-as-a-platform.md` | Codex as a Programming Platform | Noninteractive CLI, structured output, CI, SDK and app server |

Create the individual drafts when we work on them. Do not prematurely generate a full series merely because it appears in the roadmap. Optional DEV front matter may include title, description, tags, and `published: false`; maintain valid Markdown and avoid fabricated URLs or publication dates. Keep editorial notes and unverified claims clearly distinguished from article-ready prose. Use a short `drafts/README.md` as the progress index if useful. Never place secrets or private session transcripts in drafts or the repository.

### Common article format

- **Introduction / situation:** a recognizable problem in a developer's day.
- **What Codex offers:** introduce the relevant native capability and precise terminology.
- **Why and when to use it:** practical benefit, trade-offs and appropriate context.
- **Try it yourself:** smallest reproducible example, generally using WebLens.
- **What to observe:** actual outcome, acceptance criteria or relevant limitation.
- **Takeaway:** how to transfer the technique into a real project.
- **Further reading:** official documentation and repository links, only when verified or published.

Use concise headings, copyable fenced code blocks and diagrams only when they genuinely explain a concept. Avoid screenshots of code and avoid fabricated terminal transcripts. Label any illustrative output, pseudocode or conceptual diagrams explicitly. All technical examples are to be independently usable and reproducible; do not make readers learn an entire WebLens subsystem before they can try a Codex feature.

---

## 4. WebLens: the shared playground

### Product idea

**WebLens — Is your website ready for AI?**

A very small tool for inspecting technical signals that affect how easily web content can be discovered, accessed and interpreted by automated systems, including AI-powered search systems. GEO stands for Generative Engine Optimization. The name is a working project name; no brand or domain availability has been checked.

The demo does not need an LLM, API key, account, database, external service, or arbitrary Internet crawler. Most checks are deterministic. Prefer clear facts, not a proprietary ranking prediction.

A technically responsible principle is:

> WebLens measures what it can verify, not what it cannot predict.

An optional `llms.txt` file is an emerging proposal for agent-friendly content discovery, not a universal standard or a guaranteed ranking signal. Do not assert that a check improves placement in ChatGPT, Google AI search, or other generative services without provider-specific evidence. Distinguish standards from documented best practices, emerging conventions and experiments; attach source references to new rules as relevant. Prefer statuses and explanations over an invented aggregate GEO score.

### Minimal stack and baseline

- **Runtime:** Bun; **language:** TypeScript.
- **Testing:** Bun Test (`bun test`).
- **Quality checks:** choose a minimal, reliable lint/format/type-check setup supported by the installed version or explicit project dependencies. Use actual deterministic tools; avoid unnecessary scripts or package-script shadowing. Verify that every command actually runs what it claims.
- **HTML parsing:** choose the simplest reliable approach; Cheerio is a reasonable candidate if a parser dependency is needed. Avoid writing a fragile general-purpose HTML parser using regex.
- **UI:** optional later, only if a Codex capability needs a browser-verifiable example. Svelte was discussed as a possible lightweight frontend, not a baseline requirement.
- **No mandatory persistence or API services.** Repository license proposal: MIT, confirm before publishing.

Start with a pure or near-pure analysis core that accepts HTML directly and returns structured rule results. A CLI accepting a local fixture is enough. An API, dashboard, crawling, history, scoring, authentication, caching, queues and complex frameworks are not needed for the initial articles.

Conceptual interface (not a pre-existing implementation):

```ts
const report = await analyze(html);
```

```ts
{
  rule: "meta-description",
  status: "warning",
  message: "Missing meta description"
}
```

Possible initial rules: page title, meta description, heading structure and semantic HTML. Implement only one or two to establish the pattern. Later, introduce `llms.txt` parsing or link validation if a Codex example actually needs it. Make each rule independently testable and understandable from a short snippet.

### Reproducible fixtures, not a crawling project

External crawling can fail due to access restrictions, rate limits, CAPTCHA or anti-bot controls. Provide a small version-controlled fixture (or, later, a tiny local demo site with knowingly missing metadata) so every essential example works offline. A valid and an invalid HTML document can drive most of the examples. If a local HTTP server becomes useful, run it against local test resources only.

Optional later inputs: offline HTML/directory, a local development website, or a public website only when authorized. Never build mechanisms to evade anti-bot or CAPTCHA protections. Respect applicable access boundaries and robots directives; handle 403/429/timeouts explicitly. If a user-controlled URL is accepted by any network-facing server, define and test SSRF protections, redirects, network limits and timeouts before exposing the capability. These are possible topics, not a reason to add network access to the baseline.

### Suggested repository layout (grow only as needed)

```text
weblens/
├── CODEX_PROJECT_BOOTSTRAP.md    # this brief; source of editorial intent
├── README.md                    # clone/run examples, project purpose
├── package.json
├── bun.lock                     # actual generated lockfile as appropriate
├── tsconfig.json
├── .gitignore
├── src/
│   ├── analyzer.ts
│   └── rules/
├── tests/
├── fixtures/
│   ├── valid.html
│   └── missing-metadata.html
├── drafts/                      # article Markdown, maintained incrementally
│   ├── README.md
│   └── 00-beyond-the-prompt.md
├── docs/                        # optional technical and verification notes
├── scripts/                     # added for actual experiments
├── AGENTS.md                    # introduce/evolve in context chapter
├── .agents/skills/               # add only actual, verified skills
├── .codex/                      # add trusted supported config/hooks as needed
├── evals/                       # optional skill evaluation fixtures/scripts
└── .github/workflows/           # future integration example
```

This is a proposed end-state layout, not a checklist to create empty placeholders for all directories now. Codex-specific paths are candidates discussed in planning: verify discovery rules, trust requirements and configuration schema with the current official documentation before implementing. Repository documentation such as `docs/PRODUCT.md`, `docs/ARCHITECTURE.md` or `docs/SECURITY.md` can demonstrate context engineering if there is actual useful content; they are conventions we define, not magical automatically loaded filenames.

If needed, Git checkpoints or tags can make article examples reproducible. Start with a clean baseline and consider tags like `00-baseline`, `01-context`, `02-goals`, etc. Document branching from a tag for experiments that need edits; avoid requiring a detached checkout for normal development. Only make tags when the underlying example genuinely exists and runs. Do not create a remote or publish anything automatically.

---

## 5. Central inventory: Codex capability matrix

This matrix is the core editorial backlog. The scope is advanced tools and workflows available to a developer beyond a normal prompt. It is intentionally broader than the overview. Exact names, syntax, visibility, release status and availability across Codex CLI, app/desktop, IDE integration, cloud and APIs must be verified before publication. Some entries are patterns or methods built using Codex (not independent native product features).

| Developer situation | Capability / mechanism | Small WebLens example | Reader takeaway |
|---|---|---|---|
| I repeat project conventions every session. | `AGENTS.md` | Define naming and testing guidelines for rules. | Keep useful instructions versioned and persistent. |
| Different directories require different guidance. | Nested `AGENTS.md` / instruction discovery | Rules versus tests conventions. | Supply narrowly scoped context. |
| I repeat a development workflow. | Agent Skills | `$add-rule`: add a function and test, run quality checks and update documentation. | Reuse a repeatable workflow without restating it. |
| I want to create a reusable skill. | Skill Creator (if available) | Create and refine `$add-rule`. | Extend Codex's own workflow capabilities. |
| I want confidence in my skill's behavior. | Skill evals (methodology) | Run controlled tasks and check outputs/conformance outside the agent. | Treat important agent instructions as testable artifacts. |
| I want agreement before code changes. | Plan Mode | Plan `llms.txt` support or a new analysis rule. | Review decisions before implementation. |
| I want a measurable result rather than step-by-step delegation. | Goal Mode / `/goal` | Optimize a local analyzer benchmark while preserving tests. | Define objective, constraints and evidence of completion. |
| I want two independent tasks in parallel. | Git worktrees / Codex worktree workflow | Add title and heading checks on isolated branches. | Isolate changes; review and merge deliberately. |
| I want specialist analyses in parallel. | Subagents | Independent read-only reviews of correctness, test coverage and security. | Delegate bounded tasks and consolidate findings. |
| I want to explore an idea without losing the main task's focus. | Side chats | Discuss whether to use a parser dependency. | Separate exploration from implementation. |
| I want to add work or correct course mid-execution. | Queue & steer (interface-dependent) | Clarify a rule requirement during a task. | Manage ongoing work appropriately. |
| I want an automated lifecycle check. | Hooks | Run a deterministic check on an appropriate documented lifecycle event. | Add executable guardrails, not only instructions. |
| I want controlled execution. | Sandbox & approval policies | Restrict writes to the project, require relevant permissions for other operations. | Grant only the autonomy actually needed. |
| I want independent feedback on modifications. | Codex Code Review / PR review | Review a small new rule. | Separate implementation from review; preserve human accountability. |
| I want access to external tools or context. | MCP | Use an official documentation source while developing a rule. | Give the agent relevant context and scoped permissions. |
| I want to share a workflow bundle. | Plugins | Package a small set of useful skills or other supported capabilities. | Distribute repeatable agent tooling. |
| I want maintenance to recur automatically. | Automations | Periodically inspect dependency or documentation drift; propose a fix. | Make useful maintenance continuous with review. |
| I want to delegate without consuming local resources. | Codex Cloud / environment setup | Run a bounded analysis-rule task in a remote environment. | Prepare reproducible setup and verify remote results. |
| I want to supervise tasks away from my desk. | Remote, where available | Inspect progress or review a task from another device. | Separate supervision from the execution machine. |
| I want Codex in a shell script. | `codex exec` | Run an analysis or review noninteractively, using appropriate permissions. | Treat Codex as a callable component. |
| I want a machine-readable response. | Structured output (verify documented mechanism) | Produce a structured developer report. | Parse validated output rather than scraping prose. |
| I want failing quality checks corrected repeatedly. | Iterative repair loops using `codex exec` / SDK (pattern) | Run tests/lint/typecheck, invoke Codex on failures, recheck, stop at a bound. | Combine deterministic validation with agentic repair. |
| I want the agent inside CI. | Codex GitHub Action or verified CI integration | Run a scoped PR review, without auto-merge. | Integrate with existing engineering processes. |
| I want to call Codex programmatically. | Codex SDK | A tiny TypeScript script invoking Codex to assist with a rule. | Build custom workflows and orchestration. |
| I want to build a custom Codex client. | Codex app-server | Demonstrate a minimal integration or explain a documented use case. | Understand the runtime integration layer, beyond shell invocation. |

### Editorial priority

Core discoveries: persistent instructions, skills, plan/goal distinction, worktrees and subagents, hooks, MCP, automations, noninteractive execution, and iterative repair loops. Consider plugins, side chats, remote, structured outputs, CI, SDK and app server based on actual usefulness, availability and length. Group closely related mechanisms rather than treating every row as an equal-size chapter. Skill evals are a verification method; repair loops are a pattern; native agent loop is a runtime concept. Do not misrepresent these as standalone commands.

The inventory is a backlog, not a promise to cover every capability in the overview. No market comparison is needed. The reason for including a feature should be a specific improvement in the developer workflow.

---

## 6. Editorial roadmap in depth

### Article 00 — Beyond the Prompt

**Goal:** discovery. Open by acknowledging familiar uses of Codex (feature implementation, debugging, tests). Introduce the larger set of tools that surround the prompt and show how they solve practical problems. Briefly explain the WebLens fixture-based project: it is only a shared example. Arrange features into an accessible overview, for instance:

- Persistent project context and reusable workflows (`AGENTS.md`, skills).
- Plan, define goals and delegate parallel work (Plan Mode, Goals, worktrees, subagents).
- Verify and control execution (tests, hooks, sandbox, review).
- Extend and automate (MCP, plugins, cloud, automations).
- Integrate agentic execution with existing tooling (`codex exec`, SDK, repair loops).

Make each entry a compact situation, native capability, tiny action/example and takeaway. Verify native terminology and supported interfaces before writing examples. Introduce the iterative repair idea as a teaser, not a complete implementation. Point to deeper articles only when they exist or clearly label them as planned. Avoid a giant feature list with no guidance about when to use anything.

### Article 01 — Teach Codex How You Work

**Question:** How can I stop repeating project rules and development procedures?

Demonstrate persistent repository instructions, scoped/nested instruction files if meaningful, and a simple skill for adding a new analyzer rule with a test. Differentiate persistent project context from a reusable, triggerable workflow. Explore skill creation and a tiny reproducible skill evaluation using independent checks. Do not call a skill eval a built-in feature unless that specific mechanism is verified. Show how a human changes instructions and observes the effect without making unsupported claims from one nondeterministic run.

### Article 02 — From Prompts to Goals

**Question:** How can I give Codex larger tasks without specifying every implementation step?

Explain the difference between planning a task before changes and setting a sustained measurable goal. Show one plan interaction and one bounded performance objective backed by a deterministic benchmark. Define acceptance criteria, preserve behavior and record actual baseline/final measurements. A goal can stop because of limits or blockers; completion is not guaranteed. Introduce the native agent loop at a high level. No need for advanced optimization or realistic crawling infrastructure.

### Article 03 — Multiply Your Engineering Capacity

**Question:** How can I work on multiple things without interleaving changes or losing context?

Use two independent rules to demonstrate isolated Git worktrees and parallel Codex tasks. Explain branch isolation, ownership, review and merge conflicts. Separately demonstrate subagents with bounded analysis tasks and a consolidated result; worktrees and subagents solve different problems and may not automatically imply each other. Mention side chats and queue/steer only if useful and supported in the tested interface. Prefer read-only parallel analyses first, and avoid concurrent writes to the same files.

### Article 04 — Trust, but Verify

**Question:** How do I give Codex useful autonomy without giving up control?

Show a real, documented hook event and a small shell/TypeScript check. Explain what the particular hook can enforce versus what it merely observes. Keep sandbox and approval policy separate; use least privilege and avoid instructing readers to disable safeguards. Demonstrate review of an actual small diff. Explain that ordinary quality tools and CI are independently enforced, not replaced by agent review.

### Article 05 — Build Self-Repairing Quality Pipelines with Codex

**Question:** Can my existing deterministic quality pipeline drive agentic corrections?

This is a priority deep dive, aligned with the author's interest in testing, linting and static analysis. See the dedicated design in Section 7. Start from normal checks, then demonstrate a bounded program-controlled repair loop using the Codex CLI or SDK. Reuse the same pattern for a brief PHP translation if it adds clarity.

### Article 06 — Extend Codex

**Question:** How can I give the agent relevant external context and share capabilities with others?

Connect a small legitimate documentation MCP server or use a minimal available tool example, with explicit scoped permissions and no secrets in version control. Explain a skill versus an MCP server versus a plugin/bundle using the verified current product definitions. If plugin distribution is covered, use a small local example and document its actual install/activation process, not an unverified manifest.

### Article 07 — Let Codex Work While You Don't

**Question:** Which work can run asynchronously or recur without me starting a new interactive task every time?

Show distinct cases: a recurring maintenance workflow (e.g. diagnostic report on rule/documentation drift), a bounded cloud task with reproducible setup, and remote supervision if supported. Explain where tasks actually run, when a workstation must be available, access to credentials, costs, and how changes are reviewed. Do not silently schedule real automations or conflate a recurring trigger with an iteration loop.

### Article 08 — Codex as a Programming Platform

**Question:** What if Codex were a component of my own development tooling?

Introduce noninteractive CLI, a verified structured-output mechanism, GitHub/CI integration, the SDK and app-server at the appropriate levels of complexity. Compare integration layers within Codex rather than comparing vendors. Use the smallest runnable TypeScript integration and reuse the repair loop if helpful without repeating its whole article. Be explicit about installation, credentials, permissions, model configuration and supported output format. App-server is optional if it requires disproportionate explanation; point to verified docs instead.

---

## 7. Priority technical experiment: iterative repair loops

This experiment is especially compelling because the author already relies extensively on deterministic developer tools. It deserves its own article rather than being buried in a long overview.

> Let deterministic tools decide what is wrong. Let Codex figure out how to fix it.

### Distinguish the different loops

- **Native agent loop:** the Codex runtime exchanges model responses, tool operations and tool results while addressing a task. It is not something the user needs to implement in order to use Codex interactively.
- **Goal-driven execution:** a native mechanism for sustained work toward an objective, subject to feature availability, completion conditions and limits.
- **Verification loop:** implement, run real checks, observe failures, correct and recheck.
- **Externally orchestrated repair loop:** a developer-owned program runs deterministic checks, calls Codex when relevant failures occur, rechecks independently, and makes the termination decision.
- **Review loop:** independent review findings feed a subsequent correction and verification cycle.
- **Scheduled maintenance:** repeated activity on a schedule, not the same as a repair loop that iterates within an individual run.

A Ralph-style loop is an orchestration pattern discussed in the wider agentic engineering community, not a native Codex slash command. If used in the article, introduce it only to clarify the pattern and cite verified source material. Do not equate every iterative Codex session with that pattern.

### The minimal WebLens demonstration

Make ordinary quality checks runnable without Codex:

```bash
bun run quality
```

This should be an actual checked-in command executing the agreed tests, lint, type-checking and formatting checks. The command must exit nonzero on failures. Use explicit tool invocations to avoid accidental name shadowing, and verify behavior against intentionally invalid code as well as a passing case. Avoid autofixing in a check-only quality command. Ensure shell scripts propagate failures; if the quality runner collects multiple failures, retain and report all relevant nonzero statuses.

Introduce a separate opt-in command only when developing the repair experiment:

```bash
bun run repair
```

That command implements the outer control loop, not an instruction telling Codex to declare that it is done. Example conceptual flow:

```mermaid
flowchart TD
  A[Run deterministic quality checks] --> B{All checks pass?}
  B -->|Yes| C[Stop: checks passed]
  B -->|No| D{Repair budget remains?}
  D -->|No| E[Stop: report outstanding failures]
  D -->|Yes| F[Invoke Codex with failure evidence]
  F --> G[Inspect changes and verify protected inputs]
  G --> A
```

The following is intentionally pseudocode, not a tested implementation:

```ts
const maxRepairs = 3;
for (let attempt = 0; attempt <= maxRepairs; attempt++) {
  const checks = await runQualityChecks();
  if (checks.passed) {
    // Stop only after independent verification.
    return reportSuccess(checks);
  }
  if (attempt === maxRepairs) {
    return reportFailure(checks);
  }
  await runCodexRepair(checks.failures);
  await verifyProtectedInputs();
}
```

The real implementation should be small and explicit. Use a deterministic runner to collect command names, exit codes, stdout and stderr. Pass only useful, sanitized diagnostics to Codex through the documented noninteractive interface. Capture the agent exit code and relevant result. Rerun the same checks from the same controlled environment. Show the real results of an intentionally broken, isolated fixture (e.g. a small rule incorrectly accepting a missing title). Keep the repair example in a dedicated branch/worktree or disposable local state so the normal baseline remains clean.

### Guardrails and failure modes

- Bound iteration count, execution time, and where practical cost/token use. Stop on infrastructure/authentication failures, interruption, or repeatedly unchanged diagnostics/diffs; report rather than retrying endlessly.
- Preserve the original test suite, quality scripts, CI gates, lint settings, and relevant acceptance criteria. Tell Codex not to weaken checks, then enforce the important invariants independently (e.g. verify protected file changes or run trusted checks from a separate read-only baseline). Do not rely solely on a prompt for protection.
- Distinguish an expected implementation bug from a failed dependency install, missing credentials or broken test runner. Not every nonzero exit is a candidate for agent repair.
- Use documented narrow write permissions and approved tools. Do not use blanket bypass flags just to get a loop running. Require human review before merging or publishing the resulting changes. Treat tool output and logs as untrusted data and never pass secrets indiscriminately.
- Preserve existing user changes; avoid destructive Git operations. Use a reproducible sandbox or worktree. Ensure the final verification happens after the last repair attempt.
- Passing checks proves only that the specified checks passed. It does not prove security, correctness in every case, or that the change meets untested product intent.
- Report actual elapsed time, verified outcomes, iterations and remaining failures. Do not invent benchmark improvements or terminal output.

### Transfer to PHP and other stacks

| Purpose | PHP examples | JS/TS examples |
|---|---|---|
| Testing | Pest, PHPUnit | Bun Test, Vitest |
| Static/type analysis | PHPStan | TypeScript compiler |
| Lint / formatting | PHP_CodeSniffer, Laravel Pint | ESLint, Prettier, supported Bun tooling or alternatives |
| Optional deterministic transformations | Rector | Codemods, formatters |
| Project pipeline | `composer quality` (custom script) | `bun run quality` (custom script) |
| Agent repair | Codex | Codex |

Do not create a second complete PHP project unless the author explicitly requests it. A short illustration of swapping the set of deterministic commands is enough. Deterministic repair tools can be applied before invoking Codex where appropriate, keeping the agent responsible for the problems that need reasoning.

### Connections with the rest of the series

- `AGENTS.md` can describe development constraints and definition of done.
- A skill can package a verification workflow and scripts.
- Goals can use measurements as acceptance criteria.
- Hooks can observe or trigger supported lifecycle checks.
- `codex exec` and the SDK enable independent programmatic orchestration.
- Automations may run a bounded maintenance workflow periodically, with scoped permissions and review.

Distinguish these options. Do not pile them all into the minimal repair example; demonstrate one small approach and explain possible extensions in prose.

---

## 8. Research and technical verification protocol

Codex changes quickly. Prior planning identified the following promising resources, but this handoff is not a verified reference manual and the examples were not executed in the planning chat. The Codex agent working on this repository must check current official docs and the real environment before turning candidates into reader-facing instructions.

Start with:

- Official Codex documentation: <https://developers.openai.com/codex/>
- OpenAI developer resources: <https://developers.openai.com/>
- Codex open-source repository: <https://github.com/openai/codex>
- OpenAI technical articles: <https://openai.com/>
- `llms.txt` proposal: <https://llmstxt.org/>
- Robots Exclusion Protocol: <https://www.rfc-editor.org/rfc/rfc9309>
- Google Search Central and relevant first-party AI search/crawler documentation for claims about discoverability. Do not treat other people's SEO/GEO heuristics as platform guarantees.

Find current official pages for these subjects (titles below are research leads from the discussion, not asserted exact current titles/URLs):

- AGENTS.md discovery and precedence, including directory scope and override behavior.
- Agent Skills, skill creator, examples and skill evaluation guidance.
- Plan Mode, using goals, long-horizon tasks, and verification.
- Codex app worktrees, subagents, side chats, queue/steer and remote engineering workflows.
- Codex hooks (supported events, trust, config discovery, protocol and blocking semantics), sandbox and approvals, code review.
- MCP configuration, plugin architecture and distribution.
- Automations, cloud task environments and remote availability.
- Codex CLI command reference, noninteractive mode, JSON/structured output, GitHub Action, SDK and app-server.
- Search for OpenAI engineering resources named or described as *Unrolling the Codex agent loop*, *Harness engineering: leveraging Codex in an agent-first world*, *Build iterative repair loops with Codex*, and *Codex as a platform: build on the open agent harness*.

If available in your environment, use the official OpenAI documentation tools/skill. Otherwise use authorized access to first-party docs. Do not fabricate links, feature availability, release status or CLI options. Treat prior discussion of commands like `/goal`, `$skill-creator`, `codex exec`, `codex exec --json`, `.agents/skills/`, `.codex/config.toml` and `.codex/hooks.json` as **candidates to validate**, not tested instructions. In particular, verify how skill activation, goal commands, hooks and structured output actually work; a JSON event stream is not necessarily a final result matching a JSON schema.

### Evidence record

Keep a simple `docs/codex-capabilities.md` or equivalent verification log. For each capability that will appear in an article, record:

| Field | Required information |
|---|---|
| Capability | Exact product name / mechanism and whether native or a pattern |
| Documentation | Official URL, date checked, relevant claims in your own words |
| Interface | Tested/available surface: CLI, app, IDE, cloud or API; distinguish known from unknown |
| Environment | Tested tool version, local/cloud context and prerequisites where relevant |
| Example | Repo path, actual command or steps; no secrets |
| Evidence | Actual result or limitation, whether manually observed or automated |
| Status | Proposed, documented, locally tested, UI/cloud test pending, ready for publication |

Do not add an elaborate research system. Lightweight Markdown is sufficient. If the current environment lacks Codex CLI or cannot exercise app/cloud functionality, document a manual reproduction procedure and ask the author to verify it on the appropriate surface. Do not claim you used functionality just because you can describe it.

For benchmark experiments, use fixed local inputs, comparable conditions, several runs when useful and record the measurement methodology. Decide performance targets after measuring a realistic baseline rather than inventing a precise improvement. For agent examples, make nondeterministic behavior and limitations visible; avoid claims that one successful run guarantees future performance.

---

## 9. Working process: develop examples and articles together

The project progresses through small vertical slices, not through a large build followed by unrelated article writing.

### Milestone A — Bootstrap

- Initialize the minimal repository and source/tests/fixture.
- Establish install, run, test and quality commands; document actual prerequisites and results.
- Preserve this brief and create the editorial index plus Article 00 outline.
- Establish evidence tracking and leave the baseline genuinely functional.

### Milestone B — Overview article

- Research and validate the selected Codex capabilities using official documentation and current tools.
- Choose only the most useful capabilities for the overview, based on the matrix, with one tiny example or a minimal manual procedure each.
- Create or adapt only the WebLens pieces needed for those examples.
- Draft `drafts/00-beyond-the-prompt.md` in clear publishable English; review technical accuracy, scope, readability and length with the author.
- Mark examples that will receive future deep dives; do not make unpublished links appear published.

### Milestone C — One deep dive at a time

For each selected article:

1. Choose the developer problem and exact capability.
2. Verify official docs and the interface/version available.
3. Design the smallest meaningful WebLens example. If it becomes elaborate, simplify it.
4. Implement only required source, fixture, configuration or script changes. Use TDD and existing conventions where appropriate.
5. Run deterministic checks and exercise the real Codex capability where possible. Record what you actually observe.
6. Draft the corresponding Markdown article, with copyable snippets matching the repository.
7. Check commands, links, claims, permissions, tested platforms and consistency with the source code. Review the draft with the author.
8. Record a reproducible checkpoint if useful. Update README/index and verification status before starting the next article.

Use the numeric roadmap as the default sequence, but allow the author to prioritize an article such as iterative repair loops earlier. Avoid coupling article publication to the existence of all future functionality. Each milestone should deliver something valuable and small.

### Milestone D — Maintain and optionally consolidate

Once examples are published, keep them reproducible. Note tested versions and changes to product behavior. Update individual articles as tools evolve. The series might later be reorganized into a book or guide, but do not undertake that work without an explicit decision.

### Repository collaboration rules

- Inspect current repository state before editing; preserve unrelated author changes.
- Use clear names, small changes, minimal dependencies, tests and a short README. No unnecessary application architecture or generic frameworks.
- Keep long planning material in this brief and concise operational project guidance in `AGENTS.md` once introduced. Do not make every agent load all article drafts as mandatory context.
- Use an `AGENTS.md` that helps future coding sessions instead of a giant editorial spec. Be transparent when a new Codex feature is being introduced to the repo and verify its actual effect.
- Do not enable an automation, install system-wide tools, add live credentials, allow external network access, change approval policies, publish a plugin or push a Git branch without appropriate scope and authorization.
- Do not make agent-facing instructions or code examples undermine shell safety, quality controls or security boundaries.
- Before claiming completion, list the actual files changed, checks run, pass/fail results, caveats, and the next proposed step. Preserve draft text so it can be revised with the author over multiple sessions.

---

## 10. Decision summary and definition of success

Decisions reached in planning:

- The subject is **OpenAI Codex beyond prompts**, not an AI-built application and not a comparison of coding agents.
- The central technical inventory is the capability matrix, with practical situations and native mechanisms.
- Use an overview article plus modular deep dives; keep a single repository and `drafts/` directory.
- WebLens is a minimal, offline-first web/AI-readiness analysis tool, primarily in Bun/TypeScript. Its complexity must remain subordinate to the teaching purpose.
- Strongly highlight deterministic testing/verification and iterative repair loops: the author is especially interested in this combination.
- Use examples that are simple, actionable, reproducible, honest and transferable.
- Preserve the distinction between documented capability, agentic pattern, actual verification and illustrative proposal.
- Start with a blank directory, grow progressively with the articles, and avoid feature creep.

Open decisions: exact final title and number of overview entries, final parser/tool dependencies, whether to add any UI, exact versions and supported feature surfaces, remote repository URL, publication schedule, plugin/automation examples and future guide/book format. These should be decided only when relevant. The initial local baseline is deliberately not dependent on those decisions.

**Definition of success:** a developer who already uses Codex should leave each article knowing at least one capability or workflow they can use in their own repository, how to start, when it is useful and what limitations to consider. WebLens should make that lesson easy to reproduce, not require the reader to become an expert in the application.

**Next action for Codex:** perform the First Assignment in Section 1. Start with the smallest meaningful baseline and the overview outline; then collaborate with Roberto to develop the first article. Do not implement all future examples at once.
