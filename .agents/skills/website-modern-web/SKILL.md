---
name: website-modern-web
description: Consult Google Modern Web Guidance before HTML, CSS, browser JavaScript, responsive layout, accessibility, performance or interaction changes in this website repository, and use its legacy scanner for broad modernization audits.
---

# Website Modern Web Guidance

This is a project-specific adapter to the upstream Modern Web Guidance CLI, not a fork or a replacement for its official skills. Read the root AGENTS.md and the applicable product/design guidance first.

## Targeted frontend work

1. Understand the requested behavior and inspect the existing surface, including its fallbacks and browser needs.
2. From the repository root, use Node.js 22+ and the pinned CLI to look for relevant guidance:

   ```sh
   npx --yes modern-web-guidance@1.0.5 search "accessible modal dialog focus"
   ```

   Substitute a generic, task-specific query. Never include private content.
3. Retrieve the relevant guide ID(s) returned by search:

   ```sh
   npx --yes modern-web-guidance@1.0.5 retrieve "GUIDE_ID"
   ```

   Replace GUIDE_ID with a real returned ID.
4. Check compatibility and the guide's recommended fallbacks. Adopt only changes that satisfy the request and retain required behavior. Prefer broadly supported native features and progressive enhancement.
5. Test the changed surface and report what was validated. If guidance shaped the change, mention Modern Web Guidance in the summary.

Do not use legacy-scan for every feature task; it is intended for codebase-wide modernization reviews.

## Broad audit

Run `npx --yes modern-web-guidance@1.0.5 legacy-scan . --json` from the root. Save the raw results outside this repository so project data is not committed/published. Verify hits manually, including legitimate fallbacks and false positives. Report verified candidates and a proposed migration plan before editing. After approved changes, retrieve relevant guides and rescan as appropriate. The scanner covers only a subset of the guidance.

## When the CLI is unavailable

Try the pinned command offline if already cached (e.g. `npx --offline --yes modern-web-guidance@1.0.5 search "accessible modal dialog focus"`). Otherwise use the [v1.0.5 upstream guide index](https://github.com/GoogleChrome/modern-web-guidance/tree/v1.0.5/skills/modern-web-guidance/guides) and [official Chrome documentation](https://developer.chrome.com/docs/modern-web-guidance). State that the CLI was unavailable; do not claim a scanner result or guide retrieval that did not happen.

See [the repository workflow](../../../docs/modern-web-guidance.md) for setup, version updates, audit scope and verification.
