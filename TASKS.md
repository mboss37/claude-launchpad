# Claude Launchpad — Task Tracker

> Claude: Read this at session start. Keep this file SHORT — only current state matters.
> Rules: (1) Only show current + next sprint tasks. (2) Completed sprints get one summary line. (3) Session log: max 3 lines per session, keep only last 3 sessions. (4) Target: under 80 lines total.

## Status
- **Unmaintained since 2026-12-17.** No sprints are planned. The repo stays open source (MIT) and is open for takeover; see the notice in README.md.
- The December 2026 cleanup shipped as 1.18.1, the final release.
- CI: `.github/workflows/test.yml` runs typecheck, tests, benchmarks and both regression suites on every push. It needs no secrets.

## Completed Sprints
- **Sprints 0-35** (2025-11 → 2026-07): bash scaffolder → TS CLI → doctor/eval/memory → npm launch → security hardening → workflow discipline → enforcement layer → verification discipline. One line per sprint lives in git history (this file before 2026-07-08) and CHANGELOG.md.
- **Sprint 36**: Publish Gate (v1.13.0) — WP-036: regression suite silently tested a stale v1.10.1 PATH binary for two months (13/21 red locally, green in containers); now hard-pins repo dist + builds first, 21/21 local. WP-043: memory CLI honesty — non-TTY guard (exit 1), all sync failures throw, stats/doctor registered (doctor was built but unreachable), context --json emits real hookSpecificOutput envelope, npx-form hooks + doctor migration for shipped bare-form hooks, dead extract/search deleted. Review: 5 Important all fixed in-sprint (incl. no-op --fix flag, pull --all exit 0, own settings.json duplicate matcher). 578 tests (+10), 57 bench, self-score 100%.
- **Sprint 37**: Honest Memory Core (v1.14.0) — WP-044 decay purity (base_importance anchor, 10-runs==1 idempotency), WP-045 dead vector layer deleted (sqlite-vec gone: ONE native dep now; O(n) dedup; dead error/config code), WP-046 per-project content_hash + honest sync counts, WP-047 secret detection (real this time). Review caught 2 Critical: migration 007 would have bricked every existing install (vtab drop needs its module — now load-for-drop with safe fallback, proven by legacy-DB fixture tests) and sync re-imported compounding decay (payloads now carry base_importance). 4 Important also fixed (anchor erosion on edits, dedup scope, update validation bypass, greedy token regex). 591 tests, 57 bench, 21/21 regression.
- **Sprint 38**: Real Benchmark Gate (v1.14.0) — mutation testing proved retrieval/injection benches were decorative (passed with scoring gutted). Calibrated thresholds to measured baselines, matched-objective oracle, noise control-vs-inflated assertions, two weight-mutation discriminators, git-path score normalized ≤1.0 w/ golden-value test. 4-mutation panel documented + verified 4/4 red, healthy 59/59. Review: 2 Important fixed in-sprint (git-path had zero coverage; vacuous-pass guard).
- **Sprint 39**: Truthful Guards (v1.15.0) — WP-042 force-push ERE anchored+widened (19 behavioral tests; doctor migrates shipped projects), WP-052 publish hook gated on real success, WP-013 local-settings fixer gap, WP-039 agent-brief structure in Stop-and-Swarm, WP-040 Key Decisions why-log + 20-commit nudge. Review: 2 Important fixed in-sprint (rewriter emitted old pattern; ERE coverage regression). 619 tests (+27), 21/21 regression, self-score 100%.
- **Sprint 41**: Polish Sweep (v1.17.0) — WP-049 curation (soft-delete+undo, re-rate, tags, FTS search, relations cache), WP-010 native async SessionEnd push (empirically verified; field migration incl. own repo), WP-011 if:/async guidance in hooks.md v2 (+upgrade path), WP-020 computed eval counts, WP-041 minimumReleaseAge (workspace.yaml — package.json variant was a silent no-op, caught by review). Review: 1 Critical + 3 Important fixed in-sprint. 637 tests, 59 bench, 21/21 regression.
- **Sprint 40**: Dashboard Find-Then-Act (v1.16.0) — WP-048: search→Enter keeps filter + returns keyboard to list, d=delete/X=purge (convention), relation titles not UUIDs, modal keyboard exclusivity, write-time index reconciliation, error boundary. First-ever dashboard interaction tests (ink-testing-library, 8 behaviors, bite-verified). Review: 2 Important fixed in-sprint. 627 tests (+8), 59 bench, 21/21 regression.
- **Sprint 42**: Cursor M2 (unpublished) — WP-058: `doctor --fix` for Cursor/both + live Agent canary green on `2026.08.25-3e8eec8`. WP-055: sandbox parse errors, shared `scoreIssues`, wired harness profiles, sprint-size parity, formatter alignment. Review: 0 Critical, 4 Important fixed in-sprint (both-mode `--min-score` stale score, structurally bad `hooks.json`, missing/stale hook repair, tautological C4). 705 tests, 21/21 + 25/25 regression. No version bump.
- **Cursor M3–M5** (v1.18.0): eval through Cursor Agent, same-DB `memory install --harness cursor`, docs sweep. Cursor is a first-class local harness. 785 tests, 59 bench, 21/21 + 25/25 regression.

## Current Sprint
<!-- Empty between sprints. Pull from BACKLOG.md when starting. -->

## Release Plan
- **v1.17.1** ✅ shipped 2026-07-08 (npm latest, verified via clean-dir npx -v) — patch: 1.17.0 binary misreported its version (stale dist in tarball); publish pipeline now builds + verifies the artifact. Earlier releases: CHANGELOG.md.
- **v1.18.0** ✅ shipped 2026-09-03 (npm latest, tag `v1.18.0`, [GitHub release](https://github.com/mboss37/claude-launchpad/releases/tag/v1.18.0)) — Cursor as a second local harness.
- **v1.18.1** ✅ shipped 2026-12-18 (npm latest, tag `v1.18.1`, [GitHub release](https://github.com/mboss37/claude-launchpad/releases/tag/v1.18.1)) — final release: patched dependency minimums and the unmaintained notice.
- **v2.0.0** not scheduled — reserved for a doctor plan/apply rewrite if ever committed to.
- Rule: a release line says only "shipped" or "ready"; verify against `npm view claude-launchpad dist-tags` before trusting this section. Publishing ends with flipping this line — a publish without that edit is unfinished.

## Session Log
### 2026-12-17
- Final cleanup, project marked unmaintained. Added the test workflow, removed the credential-bound canaries (issue #8 closed as a false alarm), updated dependencies to zero known advisories, deleted shipped sprint plans and dead code, corrected the README. 774 tests, 59 bench, 21/21 + 25/25 regression. Shipped as 1.18.1, the final release.

### 2026-09-03
- Shipped v1.18.0: Cursor as a first-class local harness. `npm view` latest is 1.18.0, tag `v1.18.0` is `66a8f15`, GitHub release is live. WP-057 closed.

### 2026-09-01
- Closed Sprint 42 on `feat/cursor-harness-support`: Cursor `--fix` + live canary (Agent `2026.08.25-3e8eec8`) + WP-055 parity. Review 4 Important fixed in-sprint. GitHub canary still blocked on `CURSOR_API_KEY`. Next: M3 eval. Do not publish.
