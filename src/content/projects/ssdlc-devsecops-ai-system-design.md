---
featured: true
featuredOrder: 1
category: real-projects
title: SSDLC, DevSecOps & Agentic AI System Design
description: >-
  An end-to-end architecture research and system design review (POC v1.3.1)
  unifying shift-left planning, immutable CI/CD and supply-chain verification,
  compliance as code, scoped secret delivery, and guardrailed multi-agent AI
  security workflows.
challenge: >-
  Design a cohesive Secure SDLC reference architecture that integrates
  deterministic DevSecOps release gates with agentic AI security workflows—without
  exposing raw infrastructure secrets, bypassing human approvals, or turning AI
  into an unverified decision authority.
contribution: >-
  Architected the 4-zone system design (POC v1.3.1) covering shift-left design
  checks, 7-stage delivery and compliance gates, OpenBao scoped secret delivery,
  MCP-mediated AI guardrails, and critical trade-off analysis across latency,
  blast radius, and governance.
image: '@assets/projects/ssdlc-devsecops-ai-system-design/ssdlc-devsecops-ai-architecture-v1-3-1.webp'
imageAlt: >-
  SSDLC and DevSecOps POC v1.3.1 system design architecture diagram showing
  Client Device shift-left planning and pre-commit checks, a 7-stage DevSecOps
  delivery pipeline (Build, Software Testing, Supply Chain with OCSF/OSCAL and
  SLSA/Cosign, branch-protected GitOps deployments to Dev/Staging/Production,
  and Security Assessment with Threat Modeling, DAST, AI Audit, and OWASP ASVS
  L1/L2), and Unprivileged Infrastructure containing Artifact Storage, OpenBao
  scoped secret delivery, Vulnerability Management/SOC, and an Agentic AI
  Sandbox mediated by MCP and AI Guardrails.
imageWidth: 1832
imageHeight: 1182
imageDisplay: diagram
startDate: 2026-05-01
skills:
  - Secure SDLC
  - DevSecOps
  - System Design
  - Agentic AI Security
  - MCP Guardrails
  - Web Penetration Testing
  - DAST
  - RAG
  - Strix AI
  - ARTEX
  - SLSA & Sigstore
  - OSCAL & OCSF
  - OpenBao
  - OWASP ASVS
  - GitOps
---
## Overview

This study documents **SSDLC - DevSecOps POC v1.3.1**, an ongoing system design research blueprint rather than a single standalone code repository. Its goal is to evaluate how organizations can connect early product design, deterministic CI/CD security verification, supply-chain compliance, isolated runtime promotion, and **guardrailed multi-agent AI security workflows** into one coherent operating model.

Instead of treating security scanners or AI assistants as disconnected add-ons, the architecture treats **evidence, identity, and trust boundaries** as first-class design primitives—keeping deterministic release gates strictly separated from AI-assisted analysis and sandboxed experimentation.

## System Design Walkthrough by Trust Zone

The v1.3.1 architecture is partitioned into four distinct trust boundaries, moving from developer workstations to unprivileged runtime and AI execution zones.

### 1. Client Device — Shift-Left Planning & Pre-Commit

Security risk begins before code reaches a repository. The left-most boundary enforces two early feedback loops:

- **Planning & Design:** Pairs functional artifacts (**BPMN**, **PRD**, **FSD**, wireframes, and UI/UX specs) with an explicit security design checkpoint covering **Data, Exposure, Auth, and Dependencies** so architectural flaws are caught before implementation.
- **Code & Pre-Commit:** Enforces local hygiene before commits leave the developer device—**linting**, **secret scanning (Gitleaks)**, and **GPG-signed commits** to establish author provenance from commit zero.

### 2. SSDLC & DevSecOps Delivery Flow (7 Stages)

Once code enters the repository, every change progresses through a structured 7-stage flow where each verification stage emits immutable release evidence to central storage:

| Stage | Core Controls & Gates | Artifact / Promotion Output |
|---|---|---|
| **1. Build** | SAST (Semgrep), SCA (Trivy), SBOM (Syft), container image build, and container image scanning (Trivy). | Sends scan reports & SBOM to **Artifact Storage / Release Evidence**. |
| **2. Software Testing** | Unit, integration, and end-to-end tests alongside continuous fuzzing via **FAST (ClusterFuzzLite)**. | Sends test & fuzzing evidence to Artifact Storage. |
| **3. Supply Chain** | Policy as Code (**Conftest + Kyverno**), **SLSA Provenance**, keyless image signing (**Cosign + Sigstore**), and Compliance as Code (**OCSF + OSCAL**). | Sends signed attestations & normalized compliance records. |
| **4. Deploy Development (`Dev`)** | Protected branch, Pull Request required, immutable `Tag@Digest` (`commit sha / rc`), and automated `Pass / Block` deploy gate. | GitOps sync into **Development env**. |
| **5. Deploy Staging (`Staging`)** | Protected branch, Pull Request required, immutable `Tag@Digest` (`Alpha/Beta`), PM bot approval check, and deploy gate. | GitOps sync into **Staging env**. |
| **6. Security Assessment** | Threat modeling, DAST & manual pentest, authorized AI-assisted web pentesting (**Strix AI**, **ARTEX**), AI Audit Security (bot event), OWASP **ASVS L1 / L2** checklist, and explicit `Pass / Excepted / Fail` verdict. | Targets isolated **Pentest Sandbox env** and archives assessment evidence. |
| **7. Deploy Production (`main/master`)** | Protected branch, Pull Request required, immutable `Tag@Digest` (`v`), multi-party bot approval (**PM + Infra Team + SOC Team**), and final deploy gate. | GitOps sync into **Production env**. |

### 3. Unprivileged Infrastructure, Evidence & Scoped Secrets

All runtime workloads and security support services run inside an **Unprivileged Infrastructure** boundary:

- **Artifact Storage & Release Evidence:** Acts as the single source of truth linking CI outputs (SAST, SCA, SBOM, SLSA, OSCAL/OCSF, and pentest results) to downstream SOC triage and AI context retrieval.
- **Environment Isolation:** Separates **Development**, **Staging**, **Pentest Sandbox** (dedicated to active security testing tools), and **Production** workloads so offensive testing never shares runtime blast radius with customer traffic.
- **Scoped Secret Delivery (`OpenBao`):** Injects narrowly scoped, environment-specific credentials independently to each runtime environment and to **Tool Adapters**—avoiding shared wildcard secrets across stages.
- **Closed-Loop Feedback (`Found New Vulnerability`):** Runtime vulnerabilities discovered in Production feed directly back into **Vulnerability Management / SOC**, closing the gap between pre-deploy assurance and post-deploy operations.

### 4. Agentic AI Sandbox & Control Plane

A defining addition in v1.3.1 is isolating multi-agent AI workflows behind an explicit **AI Control Plane**:

- **Agentic Sandbox (`Agentic AI Orchestrator`):** Coordinates specialized security and quality agents—**AI Agent Advisor**, **AI Agent QA**, **AI Agent Security Red Team** (evaluating authorized web pentesting workflows with **Strix AI** and **ARTEX** inside isolated targets), **AI Agent Security Blue Team**, and **AI Agent Security Researcher Team**—inside a dedicated sandbox boundary.
- **Mandatory Mediation (`MCP + AI Guardrails`):** Agents do not query production systems or hold raw secrets directly. Every interaction with **Artifact Storage**, **RAG and Memory** (grounding pentest context, findings correlation, and remediation guidance via Retrieval-Augmented Generation), and external tools passes through **MCP + AI Guardrails**.
- **Scoped Tool Adapters:** External actions execute through least-privilege **Tool Adapters** whose credentials are provisioned on demand by **OpenBao**, ensuring compromised prompts cannot escalate to arbitrary infrastructure access.

---

## Architectural Review: Key Strengths

1. **Immutable Promotion via `Tag@Digest`:** Promoting artifacts by digest across `Dev` (`sha/rc`), `Staging` (`Alpha/Beta`), and `Production` (`v`) eliminates tag-mutation drift between what was scanned, attested, and actually deployed.
2. **Evidence-First Compliance (`OCSF + OSCAL`):** Normalizing security findings with OCSF and mapping controls into OSCAL turns compliance from manual spreadsheet screenshots into machine-verifiable pipeline artifacts.
3. **Human Separation of Duties & Formal Risk Exceptions:** Production promotion requires multi-stakeholder verification (PM, Infra, SOC), while the Security Assessment stage explicitly models `Pass / Excepted / Fail` rather than forcing teams into ad-hoc gate bypasses.
4. **Defense-in-Depth Around Agentic AI:** Placing **MCP + AI Guardrails** and **OpenBao-backed Scoped Tool Adapters** between the orchestrator and external tooling directly addresses OWASP Top 10 for LLM/Agentic applications (excessive agency and secret leakage).
5. **Continuous Post-Deploy Loop:** Connecting Production discoveries back to Vulnerability Management / SOC and RAG memory ensures newly discovered vulnerabilities inform future triage and threat modeling.

---

## Critical Review: Trade-Offs, Risks & Failure Modes

Reviewing the architecture critically surfaces five engineering and security risks that must be managed during real-world adoption:

| Risk Area | Architectural Challenge in v1.3.1 | Required Design Guardrail |
|---|---|---|
| **Pipeline Latency & Developer Friction** | Running SAST, SCA, SBOM, image scanning, E2E tests, ClusterFuzzLite, PaC, and manual ASVS checks sequentially can slow routine iteration. | Split controls into **fast synchronous PR gates** (lint, secrets, targeted SAST/SCA, unit tests) and **asynchronous / release-candidate gates** (deep fuzzing, DAST, ASVS review). |
| **Prompt Injection via Artifacts & RAG** | The Agentic Sandbox reads untrusted code, scan outputs, and SOC tickets via Artifact Storage and RAG/Memory—making indirect prompt injection a primary threat vector. | Enforce strict input/output schema validation at **MCP + AI Guardrails**, isolate untrusted RAG content from system instructions, and require human sign-off for any state-changing action. |
| **AI Authority vs. Deterministic Gates** | Non-deterministic LLM outputs can hallucinate false negatives or inconsistent severity judgments if given direct blocking or approval authority. | Keep AI agents strictly **advisory** (triage, correlation, remediation drafts, pentest assistance); release eligibility must remain governed by deterministic policy gates (Trivy, Conftest, Kyverno, Cosign, human approvals). |
| **Exception Governance Debt (`Excepted`)** | Allowing an `Excepted` path in Security Assessment is pragmatic, but untracked exceptions quickly accumulate into permanent security debt. | Bind every exception to a **time-bounded TTL**, named risk owner, compensating control, and automated expiration alert inside Vulnerability Management / SOC. |
| **Adoption & Operational Complexity** | Implementing all four zones simultaneously (OpenBao, GitOps, OCSF/OSCAL, ClusterFuzzLite, and a 5-agent sandbox) is too heavy for small teams. | Roll out in maturity phases: **(1)** pre-commit + core CI gates + protected branches -> **(2)** `Tag@Digest` + SLSA/Cosign + OpenBao -> **(3)** ASVS/OSCAL + Pentest Sandbox -> **(4)** MCP-guardrailed Agentic AI workflows. |

---

## Next Research Iterations

To evolve this system design beyond **POC v1.3.1**, the next review cycles focus on:

- **MCP Guardrail Policy Spec:** Defining concrete allowlists, rate limits, PII/secret redaction filters, and audit log schemas for every Tool Adapter call.
- **Time-Bounded Exception Schema:** Modeling `Excepted` risk approvals as signed, expiring OSCAL POA&M records checked automatically at deploy gates.
- **Runtime Signal Enrichment:** Incorporating runtime anomaly telemetry (e.g., eBPF / admission policy denials) into the `Found New Vulnerability` feedback loop.
- **Incremental Reference Blueprints:** Documenting lightweight vs. enterprise adoption profiles so engineering teams can adopt controls proportionally to team size and risk tolerance.
