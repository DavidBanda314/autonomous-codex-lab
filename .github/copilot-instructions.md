# GitHub Copilot Instructions

Read and follow `/AGENTS.md` before making or reviewing changes.

## Coding Agent

- Implement only the assigned issue.
- Keep changes small and preserve the public API unless requested otherwise.
- Add focused tests for every behavior change.
- Run `npm test` and `git diff --check`.
- Do not modify `.github/` unless the issue explicitly requests governance or
  automation changes.
- Open a pull request with `## Summary`, `## Verification`, and `## Risks`.

## Code Review

- Review only the pull request diff.
- Prioritize correctness, regressions, security, missing tests, and violations
  of `AGENTS.md`.
- Report actionable findings with exact file and line references.
- Do not approve changes solely because tests pass.
- If no actionable issues exist, say so clearly and identify residual risk.
