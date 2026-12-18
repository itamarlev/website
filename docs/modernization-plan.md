# Modernization baseline and plan

## Phase 1: source review (2026-12-18)

Reviewed main commit `4ec0e258b5de8ed836a0494a42ba09f7ce0e69d3`: 19 HTML pages, 8 CSS files, 14 JavaScript files. The initial static review found native dialogs, details, CSS custom properties, clamp(), OKLCH colors, lazy-loading, localized layouts and reduced-motion handling. Retain working native features.

This is a source-level review, not a measured browser performance report or an output of Google's scanner. The pinned CLI (1.0.5) requires registry access on first use; an offline probe found no cached package in the review environment. Generate the machine baseline using [the documented commands](modern-web-guidance.md) before broad modernization.

## Proposed backlog (not implemented)

| Priority | Surface | Verified observation | Proposed next step |
| --- | --- | --- | --- |
| High | thoughts-assistant/index.html | Six native dialogs lack explicit accessible names; the main composer uses a placeholder. | Label dialogs and composer, test keyboard behavior, preserve storage and reminder flows. |
| High | trips/bulgaria-2026/index.html and trips/zurich-black-forest-alsace-2026/index.html | Travel photographs use lazy loading but lack responsive srcset and explicit intrinsic dimensions. | Check existing CSS-reserved space, optimize image variants and preserve imagery, day links and map functionality. |
| Medium | index.html, assets/home.css | The homepage has an inline stylesheet and a Google Fonts CSS import; home.css appears unused from reviewed source. | Verify references, consolidate CSS carefully, optimize fonts and preserve appearance. |
| Medium | indiandance/js/site.js | Scroll-linked visuals are computed from JavaScript scroll/resize handlers and animation frames. | Evaluate CSS scroll-driven effects with browser support and existing fallback; preserve visual identity. |
| Medium | health/dash-14-day-guide/ and health/fmd-5-day-guide/ | Custom completion dialogs manually manage visibility, key events and focus. | Assess native dialog conversion without changing program content or completion tracking. |

Separate follow-up checks: verify public repository versus deployment access policy, and validate that the existing /api/protein-estimate route is included in Cloudflare Functions invocation configuration. These are out of scope for Phase 1; do not change access, secrets, or routing as part of tooling adoption.

## Next phases

- Phase 2: agree on a test matrix and introduce advisory quality automation (accessibility, link/HTML validation, performance and browser tests), then set gates from measured baselines.
- Phase 3: a homepage implementation pilot with before/after screenshots, measured performance and navigation checks.
- Phase 4: modernize individual applications one surface at a time after approval.

Each phase is reviewable in a separate PR. Do not apply changes to generated output, rewrite frameworks, or force shared visual styles. Preserve all existing URLs, storage, API behavior, localization and data. Treat scanner hits as candidates; never aim for zero findings by deleting legitimate fallbacks.
