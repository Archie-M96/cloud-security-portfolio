---
title: "Workstream 01: Enterprise Web Application — IAM & Cloud Baseline"
engagementType: "WIL — Binary Bit Technology"
clientSector: "Enterprise Web Software"
status: "Discovery / Baseline Audit"
dateUpdated: "2026-11"
stack:
  - "AWS IAM / S3"
  - "HTTPS / CSP Headers"
  - "GitHub Actions"
complianceFrameworks:
  - "POPIA Condition 7"
  - "OWASP Top 10"
keyMetrics:
  - label: "Current Stage"
    value: "Lead Discovery"
  - label: "Primary Focus"
    value: "Auth & Cloud Hygiene"
  - label: "Environment"
    value: "Pre-Production Review"
order: 1
---

## 1. Engagement Context & Scope
Initial architecture discovery and security baseline mapping for an active full-stack web build. Currently coordinating with the project lead to document authentication flows, hosting topology, and data storage boundaries prior to provisioning hardened AWS Free Tier infrastructure.

## 2. Baseline Audit Checklist (In Progress)
* **Authentication & Session Security:** Verify password hashing, token expiration, and role-based access boundaries.
* **Cloud Storage & Secrets:** Ensure zero hardcoded API keys in repository history and enforce private-by-default object storage.
* **Transport & Browser Hardening:** Baseline check for HSTS, Content-Security-Policy (CSP), and `X-Frame-Options` headers.
