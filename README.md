# Daud Hidayat Ramadhan Portfolio

Personal portfolio website for Daud Hidayat Ramadhan, Application Security Engineer building DevSecOps security automation, grounded in backend engineering. The site presents professional profile information, selected case studies, work experience, education, certifications, and social metadata.

## Live Website

The portfolio is available at:

```txt
https://daudhr.com
```

Canonical domain:

```txt
https://daudhr.com
```

The `www` version redirects to the apex domain:

```txt
https://www.daudhr.com -> https://daudhr.com
```

## Tech Stack

- Astro
- Svelte integration
- Tailwind CSS & DaisyUI
- Astro content collections & sitemap
- Bun runtime & package manager (`bun.lock`)
- Cloudflare Pages (static hosting + `_headers` / `_redirects`)

## Features & Security Controls

- SEO title, canonical URL, Open Graph, Twitter Card, and JSON-LD structured data
- Sitemap, `robots.txt`, and `llms.txt`
- Strict HTTP security headers in `public/_headers` with build-time SHA-256 hash-based Content Security Policy (CSP) for Astro islands
- Automated CSP verification tests (`bun run test`)
- Pre-deploy DevSecOps CI pipeline (`.github/workflows/pre-deploy-security.yml`):
  - SHA-pinned GitHub Actions & digest-pinned multi-stage Chainguard Nginx container build
  - Syft SPDX SBOM generation & Trivy SCA / container image gates with SARIF upload
  - Semgrep SAST & Conftest OPA/Rego Policy as Code (`policies/`)
  - SLSA build provenance attestation & keyless Sigstore/Cosign container signing
  - OpenSSF Scorecard workflow (`.github/workflows/scorecard-experiment.yml`)
- Automated dependency updates via `.github/dependabot.yml` (`bun`, `github-actions`, `docker`)
- Vulnerability disclosure policy in [SECURITY.md](./SECURITY.md)

## Access And Usage

Main sections on the homepage (`https://daudhr.com`):

- About
- Selected work / case studies
- Work experience & education
- Certifications
- Contact

Additional endpoints:

- Projects index: `https://daudhr.com/projects`
- Sitemap: `https://daudhr.com/sitemap-index.xml`

## Local Development

This project is standardized on **Bun** (`bun@1.5.0`, single lockfile `bun.lock`). Node.js `>=22.12.0` is also supported for tooling compatibility.

Install dependencies:

```bash
bun install --frozen-lockfile
```

Run the development server:

```bash
bun run dev
```

Build for production:

```bash
bun run build
```

Run automated tests (after build):

```bash
bun run test
```

Run code checks:

```bash
bun run check
```

## Deployment Notes

The project builds as a static Astro site deployed to Cloudflare Pages. After deployment, verify:

- `https://daudhr.com` loads cleanly with strict CSP and security headers
- `https://www.daudhr.com` redirects to `https://daudhr.com`
- `/sitemap-index.xml`, `/favicon.ico`, and `/favicon-48x48.png` are accessible
- Theme toggle and Google Analytics load without CSP console violations
