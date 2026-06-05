# Codex Repository Instructions

This repository is a controlled experiment for autonomous issue-to-PR delivery.

## Objective

Implement the requested issue with the smallest complete change, prove it with
tests, and leave a clear pull request for independent review.

## Required Workflow

1. Read the issue and inspect the repository before editing.
2. Keep changes scoped to the issue.
3. Add or update tests for changed behavior.
4. Run `npm test`.
5. Do not change GitHub workflows unless the issue explicitly requests it.
6. Never commit secrets, generated dependencies, or build output.

## Engineering Rules

- Use Node.js standard-library APIs unless the issue requires a dependency.
- Keep source files in `src/` and tests in `test/`.
- Preserve the public API unless the issue explicitly requests a breaking change.
- Treat input validation and error behavior as part of the public API.

## Pull Request Expectations

- Explain what changed and why.
- Include a `## Verification` section listing commands run.
- Call out unresolved risks honestly.
- Never merge your own pull request.
