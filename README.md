# Autonomous Codex Lab

A small repository for testing a constrained autonomous engineering loop:

```text
GitHub issue labeled codex-task
  -> Codex author creates a branch and PR
  -> CI runs
  -> independent read-only Codex reviewer comments
  -> policy gate verifies evidence
  -> GitHub auto-merges approved autonomous PRs
```

## Activate Codex Workflows

The workflows use the official `openai/codex-action`. Add an Actions secret
named `OPENAI_API_KEY`, then set the repository variable `CODEX_ENABLED` to
`true`.

Until activated, normal CI and policy checks still run, but AI authoring and
review jobs skip safely.

## Trigger A Test

Create an issue describing a small change, then add both labels:

- `codex-task`
- `autonomous`

The author workflow will implement the issue and open a pull request. The
reviewer uses a separate read-only Codex run. Auto-merge is requested only when
the reviewer returns `VERDICT: APPROVE` and the PR carries the `autonomous`
label.

## Local Development

```bash
npm test
node src/cli.js normalize "  Hello,   World!  "
```

## Safety Model

- AI workflows run only for trusted users with repository write access.
- The author runs with workspace write access but without direct API secrets.
- The reviewer runs read-only and cannot push code.
- A separate posting job receives only the review text and minimal GitHub
  permissions.
- Required checks and branch protection guard `main`.
- Workflow files are protected through `CODEOWNERS`.

Control-plane validation completed through a protected pull request.
