---
title: "Invoice Shipment Tracker — Odoo x JNE API Integration"
description: "An ERP-integrated shipment tracking workflow connecting invoices, shipment bundles, JNE AWB references, and delivery status."
date: 2026-08-27
category: "API Integration"
technologies:
  - Odoo
  - API Integration
featured: true
---

## 1. The Problem

The physical delivery of invoices was disconnected from the ERP. Billing managed shipment information such as AWB numbers, shipment dates, and delivery status across separate tools, while the relationship between an AWB and its corresponding invoice had to be maintained manually.

As a result:

- Shipment status was not visible directly from the ERP.
- Billing had to manually reconcile AWBs with invoices.
- Collection needed to check external courier systems to verify delivery.
- Shipment records were scattered across multiple sources, making historical tracking and audit difficult.

The process affected a significant operational volume. Based on four months of data, approximately **55–57% of monthly invoices required physical delivery**, with around **345–355 invoice shipments sent to customers each month**.

---

## 2. Why It Mattered

The underlying issue was not simply the number of manual steps. The invoice lifecycle effectively split into two disconnected processes:

```mermaid
graph TD
		subgraph Physical delivery lifecycle
        D[Courier system] --> E[Spreadsheet/manual records]
        E --> F[Billing]
		end
    subgraph Invoice lifecycle
        A[ERP] --> B[Billing]
        B --> C[Collection]
    end

    
```

Because these two lifecycles were not connected, the ERP could not serve as a reliable source of truth for the physical delivery status of an invoice. This made it harder for Billing and Collection to answer a basic operational question:

> **Has this invoice actually been delivered to the customer?**
> 

The lack of traceability also increased the effort required for follow-up, reconciliation, and audit.

---

## 3. The Solution

Instead of treating courier delivery as a separate process, I designed the workflow so that the **shipment lifecycle becomes part of the invoice lifecycle inside the ERP**. The key design decision was introducing a **Shipment Bundle** as the bridge between invoices and physical shipments. This allows multiple eligible invoices to be represented by a single shipment record, while maintaining their relationship with the generated JNE AWB and subsequent delivery status. The objective was to create a single traceable chain:

```mermaid
graph LR
    A[Invoice] --> B[Shipment Bundle]
    B --> C[AWB]
    C --> D[Delivery Status]
    D --> E[POD]
```

---

## 4. How It Works

### 4.1 Shipment Creation

Billing selects invoices that are eligible to be shipped together and creates a Shipment Bundle.

The system validates that the selected invoices belong to the same customer and shipping address before allowing the bundle to be created.

### 4.2 AWB Generation

The Shipment Bundle sends the required shipment information to the JNE API.

Once the request succeeds, the generated AWB is stored in the ERP and associated with the Shipment Bundle and its invoices.

Billing can then generate the corresponding AWB shipping label from the ERP for physical shipment preparation.

### 4.3 Shipment Tracking

The ERP retrieves shipment status information from JNE and updates the corresponding shipment record.

Billing and Collection can therefore monitor delivery progress from the ERP without manually checking the courier's external system.

### 4.4 Proof of Delivery

When available from JNE, Proof of Delivery is surfaced within the ERP so users can verify that the physical invoice has been received.

### 4.5 Shipment History

Shipment information remains linked to the relevant invoices, creating a traceable history of the physical delivery process.

---

## 5. Key Design Considerations

### One Shipment Does Not Always Mean One Invoice

A key business rule was that several invoices may be physically delivered to the same customer in one shipment.

A one-to-one model between invoice and AWB would therefore create unnecessary shipments and duplicate operational work.

The solution instead uses:

```mermaid
graph TD
    A[Invoice A] --> D[Shipment Bundle]
    B[Invoice B] --> D
    C[Invoice C] --> D
    D --> E[One JNE AWB]
```

The system only allows invoices with the same customer and shipping address to be grouped together, balancing shipment efficiency with data integrity.

### External System Dependency

The workflow depends on the availability and reliability of the JNE API. Therefore, shipment information is treated as an integrated external data source rather than something maintained independently by Billing.

### Traceability as a Design Principle

The integration was designed to preserve the relationship between the original invoice and every subsequent shipment event. This makes the shipment record useful not only for operational monitoring, but also for historical lookup and audit purposes.

---

## 6. Outcome & Impact

The implementation moved invoice shipment management from a fragmented, manually reconciled process into an ERP-centered workflow.

### For Billing

- Reduced manual AWB recording and invoice-shipment reconciliation.
- Shipment preparation and AWB labeling could be performed from the ERP.
- Shipment information became accessible from the same system where invoices were managed.

### For Collection

- Delivery progress could be monitored without relying on Billing to provide shipment updates.
- POD became traceable to the relevant invoice shipment.

### For Management

- Shipment history became centralized and easier to trace.
- The ERP gained end-to-end visibility over the physical invoice delivery lifecycle.

The project targeted a **≥90% reduction in manual shipment administration**, with the broader goal of improving shipment traceability and supporting more effective Billing and Collection operations.
