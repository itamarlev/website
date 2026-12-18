# Website engineering instructions

## Scope and architecture

- Keep this repository deployable as a static HTML, CSS and JavaScript site with no required build step. Cloudflare Pages Functions, D1, R2, routing and authentication are separate server-side concerns.
- Preserve existing URLs, page content, language switching, local-storage schemas, service-worker behavior, API contracts and access controls unless a task explicitly changes them.
- Never put secrets, personal booking details, tokens or private data into source, documentation, audit artifacts or prompts to external services. The GitHub repository is public even when the deployed site uses Cloudflare Access.
- Read the relevant surface's code first. Root DESIGN.md and PRODUCT.md describe the Bulgaria travel atlas; apply their requirements there, not as a visual redesign of every other application. Use the applicable Impeccable guidance and preserve each site's identity.

## Modern Web Guidance

For frontend tasks (HTML, CSS, browser JavaScript, accessibility, responsive design, performance or interactions), read [the repository skill](.agents/skills/website-modern-web/SKILL.md) before choosing an implementation. It delegates technical recommendations to [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance).

- Use the pinned development CLI from the repository root on Node.js 22+: `npx --yes modern-web-guidance@1.0.5 search "<specific task>"`, then `npx --yes modern-web-guidance@1.0.5 retrieve "<guide-id>"` for relevant returned IDs.
- Prefer established native browser behavior and progressive enhancement. Use newly available features only when compatibility and a usable fallback are verified. Do not enable experimental origin trials or volatile single-browser features by default.
- Do not replace working code merely to use newer syntax. Limit the diff to the requested task.
- For a broad modernization audit only, use the legacy scanner as described in [the workflow](docs/modern-web-guidance.md). Verify findings against their context and the retrieved guidance before proposing changes. A clean scan is not proof of overall quality.
- Never add the tooling as a browser/runtime dependency. If Node/npm or network access is unavailable, use the upstream versioned guide index or official documentation as a fallback; report which checks could not run. Do not invent retrieved guides or scan results.
- The project opts out of CLI telemetry via .mwgrc. Keep queries generic and omit private content.

## Interface standards

- Use semantic elements, accessible labels, visible keyboard focus, meaningful headings and appropriate live announcements.
- Support Hebrew RTL and English LTR where applicable; prefer logical properties for directional layout.
- Keep layouts usable on narrow mobile screens, support reduced-motion preferences, and avoid blocking essential content on JavaScript or optional browser features.
- Reuse existing design tokens, CSS and components within a surface. Share new primitives only when compatible; do not force a global visual theme.
- Preserve responsive image proportions and prioritize above-the-fold assets; lazy-load appropriate below-the-fold assets.

## Verification and delivery

- Inspect changed paths, then test affected pages at mobile and desktop widths. When applicable, check keyboard, RTL/LTR, reduced motion, current Chromium/Firefox/Safari and existing stored-data workflows.
- Use the local static preview described in README.md. API and authentication flows need a configured Cloudflare preview or suitable controlled test environment; a static server cannot verify them.
- Record tests actually run, untested scenarios and any compatibility fallbacks. If Modern Web Guidance informed an implementation, mention that in the change summary.
- Do not deploy or merge unless requested. Use a focused branch/PR for repository-wide tooling or modernization work.
