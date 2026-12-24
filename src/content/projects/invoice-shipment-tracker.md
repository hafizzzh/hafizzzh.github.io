---
title: "Invoice Shipment Tracker — Odoo x JNE API Integration"
description: "An ERP-integrated shipment tracking workflow connecting invoices, shipment bundles, JNE AWB references, and delivery status."
date: 2026-08-27
category: "API Integration"
technologies:
  - Odoo
  - Python
  - JNE API
  - REST API
featured: true
---

## 1. The Problem

Physical invoice delivery was disconnected from the ERP workflow.

Shipment information, airway bill (AWB) references, and delivery
statuses were managed manually. This created operational overhead
and limited visibility into invoice delivery.

## 2. Why It Mattered

Approximately 55–57% of monthly invoices required physical delivery,
representing around 345–355 shipments per month.

Manual administration made it difficult to maintain reliable
shipment records and monitor delivery progress.

## 3. The Solution

Introduce a Shipment Bundle as the connection between invoices
and their corresponding courier shipment.

The integration connects Odoo with the JNE API to support shipment
creation and delivery status tracking.

## 4. How It Works

```mermaid
flowchart TD
    A[Invoice in Odoo] --> B[Create Shipment Bundle]
    B --> C[Send Shipment Request]
    C --> D[JNE API]
    D --> E[Receive AWB]
    E --> F[Update Odoo]
    F --> G[Track Delivery Status]
    G --> H[Record Proof of Delivery]
```

## 5. Key Design Considerations

- Keep invoice and shipment records linked.
- Prevent duplicate shipment creation.
- Preserve AWB references for tracking.
- Keep shipment status synchronized.
- Maintain a traceable operational history.

## 6. Outcome & Impact

The solution was designed to target at least a 90% reduction
in manual shipment administration.

It also creates a more consistent relationship between invoice
records, shipment information, and delivery status.
