# Modern Web Guidance: development workflow

## Purpose

Use [GoogleChrome/modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) to inform AI-assisted frontend implementation while keeping the existing static site, Cloudflare Pages deployment and surface-specific design systems intact.

The project adapter is available to repository-aware Codex agents under `.agents/skills/website-modern-web/SKILL.md`. Claude Code loads CLAUDE.md, which imports AGENTS.md and directs it to the same adapter. Other agents can read AGENTS.md directly. No global skill installation is necessary to execute the CLI.

## Setup

Use Node.js 22 or later on a development machine with npm registry access. Version 1.0.5 is the reviewed upstream release for this initial integration ([release](https://github.com/GoogleChrome/modern-web-guidance/releases/tag/v1.0.5), [package manifest](https://github.com/GoogleChrome/modern-web-guidance/blob/v1.0.5/package.json)). From the repository root:

```sh
node --version
npx --yes modern-web-guidance@1.0.5 --version
npx --yes modern-web-guidance@1.0.5 search "responsive images and image layout"
```

The first invocation downloads and caches the CLI. It is not a frontend dependency, and there is no package installation or build step for Cloudflare Pages. The .mwgrc project configuration disables telemetry and leaves experimental features off. Use generic queries without private data.

Optional: to install the official skill for your chosen agent, run `npx modern-web-guidance@1.0.5 install` from the repository root and choose the agent and intended installation scope in the wizard. Review any generated files before committing. This is not needed for the project adapter.

## Day-to-day implementation

1. Read AGENTS.md and applicable surface documentation.
2. Search the CLI for a particular feature, then retrieve the matching guide IDs (see the project adapter).
3. Check compatibility, choose a suitable native or fallback implementation, and keep the diff focused.
4. Preview locally and validate relevant mobile, desktop, keyboard, RTL/LTR and reduced-motion behavior. Test backend integration separately using a suitable Cloudflare preview.
5. Report the changes, checks actually run, and remaining limitations in the PR.

## Baseline modernization audit

From the repository root (macOS/Linux shell):

```sh
npx --yes modern-web-guidance@1.0.5 legacy-scan . --json > ../website-modern-web-baseline.json
```

PowerShell:

```powershell
npx --yes modern-web-guidance@1.0.5 legacy-scan . --json | Out-File -Encoding utf8 ../website-modern-web-baseline.json
```

Check the exit status and that the output is valid JSON before using it. Record the Git commit and tool version locally. Store raw reports outside the published repository; do not commit raw output or private data. The scanner covers only a subset of web guidance. Verify every candidate against the current code, the guide and any documented keep/drop conditions before proposing modifications.

The initial source-review baseline is in [modernization-plan.md](modernization-plan.md). A machine-generated baseline is pending successful execution on a machine with the pinned package available.

## Maintaining the integration

Periodically review new [upstream releases](https://github.com/GoogleChrome/modern-web-guidance/releases). Update the version consistently in AGENTS.md, the project adapter, this document and the baseline plan through a reviewable PR. Re-run the smoke commands and baseline before accepting an upgrade. Avoid floating versions in repeatable audits. For automatic skill updates, consult the [upstream installation guide](https://developer.chrome.com/docs/modern-web-guidance/get-started), but keep project audit commands pinned.

Phase 1 does not add required CI, production dependencies, a website build process or runtime changes. Add automated quality checks in a separate reviewed phase.
