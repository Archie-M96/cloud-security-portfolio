---
title: "Workstream 03: Inventory & E-Commerce Portal — POPIA & API Security"
engagementType: "WIL — Binary Bit Technology"
clientSector: "Commercial Retail & Inventory"
status: "Discovery / Baseline Audit"
dateUpdated: "2026-11"
stack:
  - "API Rate Limiting"
  - "AWS KMS / RDS"
  - "Cloudflare WAF"
complianceFrameworks:
  - "POPIA Condition 7"
  - "OWASP API Top 10"
keyMetrics:
  - label: "Current Stage"
    value: "Lead Discovery"
  - label: "Primary Focus"
    value: "PII & API Hardening"
  - label: "Environment"
    value: "Active Development"
order: 3
---

## 1. Engagement Context & Scope
Reviewing customer account workflows, order data persistence, and backend API endpoints for a commercial inventory and ordering platform to align data handling with POPIA Section 19 integrity and confidentiality requirements.

## 2. Baseline Audit Checklist (In Progress)
* **PII Data Minimization & Encryption:** Map where customer contact and order records are stored and enforce encryption at rest and in transit.
* **API Endpoint Protection:** Review input validation, broken object-level authorization (BOLA) risks, and rate limiting on public endpoints.
