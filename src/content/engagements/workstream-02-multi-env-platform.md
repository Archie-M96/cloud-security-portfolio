---
title: "Workstream 02: Multi-Environment Platform — CI/CD & Perimeter Hardening"
engagementType: "WIL — Binary Bit Technology"
clientSector: "B2B Software Platform"
status: "Discovery / Baseline Audit"
dateUpdated: "2026-11"
stack:
  - "Cloudflare DNS & WAF"
  - "GitLeaks / Checkov"
  - "AWS VPC"
complianceFrameworks:
  - "CIS Foundations Benchmark"
  - "POPIA Condition 7"
keyMetrics:
  - label: "Current Stage"
    value: "Lead Discovery"
  - label: "Primary Focus"
    value: "CI/CD & Edge WAF"
  - label: "Environment"
    value: "Staging / Deployment"
order: 2
---

## 1. Engagement Context & Scope
Scoping deployment workflows and perimeter network controls for a multi-environment software platform to prevent accidental secret leakage and direct origin exposure.

## 2. Baseline Audit Checklist (In Progress)
* **CI/CD Security Gates:** Evaluate repository commit hygiene and introduce automated GitLeaks secret scanning on pull requests.
* **Edge Protection:** Map DNS records and evaluate Cloudflare proxy/WAF rulesets to shield origin infrastructure.
