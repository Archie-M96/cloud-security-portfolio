---
title: "Workstream 05: Hospitality & Ordering Platform — Checkout & Edge Hardening"
engagementType: "WIL — Binary Bit Technology"
clientSector: "Hospitality & Food Service"
status: "Discovery / Baseline Audit"
dateUpdated: "2026-11"
stack:
  - "Cloudflare Bot Management"
  - "CSP / HSTS Headers"
  - "Input Sanitization"
complianceFrameworks:
  - "POPIA Condition 7"
  - "OWASP Top 10"
keyMetrics:
  - label: "Current Stage"
    value: "Lead Discovery"
  - label: "Primary Focus"
    value: "Edge & Form Security"
  - label: "Environment"
    value: "Active Development"
order: 5
---

## 1. Engagement Context & Scope
Assessing public-facing customer ordering forms, third-party payment redirect integrations, and bot/spam resilience for a hospitality web application.

## 2. Baseline Audit Checklist (In Progress)
* **Form & Checkout Integrity:** Verify strict server-side input sanitization, CSRF protections, and secure third-party payment gateway handoffs.
* **Bot & Abuse Mitigation:** Configure edge rate-limiting and automated bot filtering on order submission routes.
