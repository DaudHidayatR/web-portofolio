---
featured: true
featuredOrder: 2
category: real-projects
title: RepoRx
description: >-
  A browser-first repository security reviewer that turns static repository
  signals into prioritized, evidence-backed remediation from a public GitHub
  URL or local ZIP upload.
challenge: >-
  Surface urgent repository security risks—such as exposed secrets, unsafe
  GitHub Actions, Docker misconfigurations, and vulnerable dependencies—without
  executing untrusted code, requiring accounts, or hiding context behind an
  opaque numeric score.
contribution: >-
  Built the deterministic TypeScript Web Worker scanner (18 native rules plus
  bounded OSV advisory lookup), metadata-first ZIP defenses, Cloudflare Worker
  archive proxy, and redacted Markdown/HTML report exports.
image: '@assets/projects/reporx/reporx-architecture.webp'
imageAlt: >-
  RepoRx browser-first repository security review architecture showing public
  GitHub streaming via Cloudflare Workers, browser-local ZIP analysis,
  metadata-first archive safety guards, 18 deterministic Web Worker rules,
  bounded OSV advisory lookup, and redacted Markdown/HTML report exports.
imageWidth: 1440
imageHeight: 810
imageDisplay: diagram
startDate: 2026-06-01
skills:
  - TypeScript
  - Application Security
  - DevSecOps
  - Cloudflare Workers
  - Web Workers
  - OSV
  - GitHub Actions Security
  - Docker Security
demoLink: https://reporx.daudhr.com
sourceLink: https://github.com/DaudHidayatR/RepoRx
---
## Overview

RepoRx is a browser-first repository security reviewer that turns static repository signals into prioritized, evidence-backed remediation. Given a public GitHub repository URL, a local ZIP archive, or its built-in synthetic demo mode, it reports what it found, where it found it, why it matters, what to change, and which trusted reference supports the recommendation.

Repository code is never executed, and RepoRx runs without a database, authentication, telemetry, or runtime AI decision-making. Local ZIP analysis stays entirely in the browser tab.

## Problem

Repository security guidance is scattered across CI workflows, container files, dependency metadata, and secret-handling practices. Existing platforms often require hosted configuration, repository permissions, paid tiers, or specialist interpretation—and a single numeric score can obscure the difference between an urgent credential exposure and minor hygiene gaps.

RepoRx addresses this with a focused, transparent static review:

1. Review accessible repository files without executing them.
2. Show irreversibly redacted evidence alongside explicit coverage limits.
3. Prioritize concrete **Top Fixes** rather than a dominant numeric score.
4. Keep local ZIP analysis completely inside the browser.

## What I Built

RepoRx combines a browser-side scanning engine with a minimal Cloudflare Worker proxy for public GitHub archives:

| Area | Rules | What RepoRx Checks |
|---|---:|---|
| GitHub Actions | 4 | Broad token permissions, mutable third-party action references, `pull_request_target`, and direct untrusted-context interpolation in scripts. |
| Potential secrets | 4 | Private-key markers, provider-token formats, credential-bearing database URLs, and contextual high-entropy values with irreversible redaction. |
| Docker | 4 | Final root user, mutable base-image references, world-writable permissions, and secret-like build variables. |
| Repository hygiene | 3 | Security policy, tracked environment files, and supported dependency-update automation. |
| Dependency hygiene | 3 | Missing npm-family lockfiles, wildcard versions, and cleartext HTTP dependency sources. |
| OSV intelligence | 1 | Published advisories matching exact npm versions resolved from `package-lock.json` v2/v3. |

## Security & Engineering Focus

- **Metadata-first ZIP defenses:** Path traversal validation, encrypted-archive rejection, entry/expansion/file/text budgets, compression-ratio checks, nested-archive rejection, and automatic binary/generated-directory skipping.
- **Deterministic Web Worker pipeline:** All 18 native rules run in a browser Web Worker so scanning stays responsive without blocking the UI.
- **Graceful OSV enrichment:** Advisory lookups are bounded and availability-dependent, with explicit coverage states so native findings remain complete even if OSV is unavailable.
- **Safe portable reports:** Exports redacted Markdown and standalone offline HTML reports with escaped untrusted text and HTTPS-only reference links.
- **Minimal Cloudflare Worker proxy:** Streams public GitHub archives through a narrowly scoped Worker route (`/api/github/:owner/:repository`) with no database or persistent storage.

## Live Demo

Try the live demo at [reporx.daudhr.com](https://reporx.daudhr.com) using a public GitHub URL, a local `.zip` file, or the built-in **Try Demo** mode.
