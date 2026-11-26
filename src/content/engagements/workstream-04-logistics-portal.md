---
title: "Workstream 04: Logistics & Operations Portal — Zero-Trust Access & Telemetry"
engagementType: "WIL — Binary Bit Technology"
clientSector: "Aviation & Logistics Operations"
status: "Discovery / Baseline Audit"
dateUpdated: "2026-11"
stack:
  - "RBAC / Least Privilege"
  - "AWS CloudTrail"
  - "TLS 1.3"
complianceFrameworks:
  - "POPIA Condition 7"
  - "NIST Zero Trust"
keyMetrics:
  - label: "Current Stage"
    value: "Lead Discovery"
  - label: "Primary Focus"
    value: "RBAC & Audit Logging"
  - label: "Environment"
    value: "Active Development"
order: 4
---

## 1. Engagement Context & Scope
Mapping operational user roles, administrative privileges, and audit logging requirements for a specialized logistics and scheduling portal.

## 2. Baseline Audit Checklist (In Progress)
* **Role-Based Access Control (RBAC):** Separate standard operator permissions from administrative functions using strict least-privilege policies.
* **Immutable Audit Trails:** Design centralized event logging for sensitive state changes and administrative sign-ins.
