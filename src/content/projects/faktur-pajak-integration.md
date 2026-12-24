---
title: "Automated Tax Invoice (eFaktur) — Odoo x Pajak.io API Integration"
description: "Automated DJP-compliant eFaktur creation from Odoo invoices via Pajak.io API, replacing manual re-entry for ~1,100 invoices/month."
date: 2025-01-13
category: "API Integration"
technologies:
  - Odoo
  - API Integration
featured: true
---

## 1. The Problem

Before this integration, electronic tax invoice (eFaktur) creation was handled separately from the ERP invoice process. After an invoice was created in Odoo, Finance had to manually enter the required invoice details into DJP's Coretax platform. This could be done individually or through a bulk XML import. Once the tax invoice was generated, Finance then had to download the resulting PDF, organize the document, and attach it back to the corresponding invoice in Odoo.

The process created a disconnected workflow:

```mermaid
graph LR
    A[Odoo Invoice] --> B[Coretax]
    B --> C[Tax Invoice PDF]
    C --> D[File Management]
    D --> A
```

With approximately **1,100 invoices processed each month**, repeating this workflow manually created significant administrative overhead and increased the risk of data or document mismatches.

---

## 2. Why It Mattered

The main problem was not simply that Finance had to perform several manual steps. The deeper issue was that the **tax invoice lifecycle was disconnected from the invoice lifecycle**.

The source transaction existed in Odoo, while tax invoice creation and the resulting document were handled in another system. Finance therefore had to manually transfer information between systems and ensure that the generated tax document was matched to the correct ERP invoice.

As invoice volume grew, this created three operational concerns:

- **Repetitive work:** the same invoice information had to be transferred into another system.
- **Reconciliation effort:** Finance had to ensure that the generated tax invoice corresponded to the correct ERP invoice.
- **Document management:** generated tax invoice PDFs had to be manually downloaded, organized, and attached back to ERP records.

The opportunity was therefore broader than simply "automating tax invoice creation": **the tax invoice needed to become part of the same digital workflow as the transaction that generated it.**

---

## 3. The Solution

I implemented an integration between **Odoo and Pajak.io**, using Pajak.io's API as the integration layer for electronic tax invoice generation. The core design was to make Odoo the starting point for the process. Instead of Finance leaving the ERP to recreate invoice information and manage the resulting document separately, the tax invoice could be requested directly from the relevant Odoo invoice.

The resulting workflow connects the two previously separate lifecycles:

```mermaid
graph LR
    A[Odoo Invoice] --> B[Tax Invoice Request]
    B --> C[Pajak.io]
    C --> D[Tax Invoice PDF]
    D --> A
```

This keeps the tax document associated with its source transaction rather than treating it as a separate document that Finance has to reconcile manually.

---

## 4. How It Works

```mermaid
flowchart LR
    A[Odoo: account.move<br>state -> posted] -->|hook| B[Odoo → Pajak.io connector]
    B -->|POST /vat-output/create| C[Pajak.io OpenAPI v3]
    C -->|validates payload| D[(DJP / CTAS)]
    D -->|approval + NSFP| C
    C -->|response: efaktur_id, status, NSFP| B
    B -->|store ref on account.move| A
    C -.->|on error| B
    B -.->|surface to finance UI| F[Finance retry / fix]
```

### 1. Request Tax Invoice from Odoo

Finance opens the relevant invoice in Odoo and requests the creation of its electronic tax invoice. The integration uses information already available on the ERP invoice to construct the request sent to Pajak.io.

### 2. Send Invoice Data through API

Odoo sends the required tax invoice information to Pajak.io through its API. This removes the need for Finance to manually re-enter the invoice information into a separate tax platform.

### 3. Tax Invoice Generation

Pajak.io processes the request and generates the electronic tax invoice. The response from the API provides the resulting tax invoice information required by the ERP workflow.

### 4. Retrieve the Tax Invoice Document

The generated tax invoice PDF is retrieved through the integration so that Finance does not need to manually download the document from the external platform.

### 5. Attach the PDF to the Original Invoice

The generated PDF is attached to the corresponding invoice record in Odoo. As a result, the original transaction and its tax document remain accessible from the same ERP record.

---

## 5. Key Technical Implementation

### API Integration & Data Mapping

The integration maps information from the Odoo invoice into the data structure required by Pajak.io's tax invoice API. This allows information that already exists in the ERP to be reused rather than manually re-entered by Finance. The integration therefore acts as a translation layer between the ERP's invoice data structure and the external tax platform's API requirements.

### API Request & Response Handling

Odoo sends the tax invoice request to Pajak.io and processes the API response to determine the result of the request. The integration handles the returned tax invoice information so that the resulting document can be associated with the original ERP invoice.

### PDF Document Handling

Once the tax invoice PDF is available, the integration retrieves the document and stores it as an attachment on the corresponding Odoo invoice. This removes the manual download → file organization → upload cycle from the standard workflow.

### ERP Workflow Integration

The integration was incorporated into the existing invoice workflow rather than requiring Finance to operate a separate technical process. From the Finance user's perspective, the tax invoice request is initiated directly from the invoice record in Odoo, while the integration handles communication with the external platform in the background.

### Error Handling

API failures or unsuccessful tax invoice requests need to be surfaced back to the ERP workflow so that Finance can identify which invoice requires attention rather than having to manually verify every transaction in the external platform.

---

## 6. Key Design Considerations

### Using a Third-Party API Layer

A direct integration with DJP's Coretax platform was not available as a freely accessible public API for the company's use case. Pajak.io was therefore used as the external API layer that allowed the ERP to communicate programmatically with the tax invoice generation service. This decision shifted the workflow from manual interaction with the tax platform toward a system-to-system integration.

### Keeping the Tax Document Tied to Its Source Transaction

Generating the tax invoice was only part of the problem. The resulting PDF also needed to remain associated with the correct ERP invoice. Otherwise, Finance would simply replace one manual process with another document reconciliation task. For this reason, the integration was designed to return the generated document to the same Odoo invoice from which the request originated.

### Designing for Repetitive, High-Volume Transactions

With approximately **1,100 invoices per month**, the process could not rely on Finance manually repeating multiple system interactions for every invoice. The integration therefore focused on eliminating repetitive data transfer and document handling from the standard process while allowing Finance to initiate the operation from the ERP.

### Maintaining the ERP as the Operational Reference

The integration keeps the original invoice and its resulting tax document together in Odoo. This gives Finance a single operational location to access the transaction and its related tax documentation instead of having to move between the ERP and external systems during routine invoice processing.

---

## 7. Outcome & Impact

The integration was released in **February 2025** and changed the standard tax invoice workflow from a multi-system manual process into an integrated ERP workflow.

### For Finance

The manual sequence of:
```mermaid
graph LR
    A["Re-enter Invoice Data"] --> B["Generate Tax Invoice"]
    B --> C["Download PDF"]
    C --> D["Organize Document"]
    D --> E["Upload PDF to ERP"]
```
was replaced by:
```mermaid
graph LR
    A["Request Tax Invoice from Odoo"] --> B["Generate Tax Invoice via API"]
    B --> C["Automatically Attach PDF to Invoice"]
```

This removed repetitive data entry and manual document handling from the routine process.

### For the ERP

The tax invoice is no longer treated as a separate external document that needs to be manually reconciled with an ERP invoice. The generated PDF is attached directly to its source invoice, keeping the transaction and its supporting tax document together.

### For Process Scalability

The integration was designed to support a recurring volume of approximately **1,100 invoices per month** without requiring Finance to repeat the full manual workflow for every transaction. The key improvement was therefore not simply faster tax invoice creation, but **removing a disconnected manual process from the invoice lifecycle.**
