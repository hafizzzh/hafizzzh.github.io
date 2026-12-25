---
title: "Monday.com Directory Dashboard"
description: "A GRC monitoring dashboard combining Monday.com API data, Python extraction scripts, scheduled data refreshes, and Tableau visualization."
date: 2023-09-28
category: "Data Visualization"
technologies:
  - Python
  - Monday.com API
  - Tableau
  - Pandas
featured: false
---

## Overview

This project supported the Governance, Risk & Compliance (GRC) function at SuperApp by providing visibility into the organization's use of Monday.com.

The solution collected information from the Monday.com API and prepared it for visualization in Tableau Desktop.

## Data pipeline

```mermaid
flowchart LR
  A[Monday.com GraphQL API] --> B[Python extraction scripts]
  B --> C[Data transformation]
  C --> D[CSV datasets]
  D --> E[Tableau Desktop dashboard]
```

The scripts retrieve board activity and user directory information. Activity data includes board identifiers, event identifiers, user identifiers, entities, event types, and timestamps. User data includes names, roles, and account metadata.

## Implementation

- **API retrieval:** Python sends GraphQL requests to the Monday.com API.
- **Transformation:** Pandas structures the responses into tabular datasets.
- **Time handling:** Activity timestamps are converted from UTC to the Asia/Jakarta timezone for local reporting.
- **Incremental collection:** The activity extraction uses the latest stored timestamp as the starting point for subsequent retrieval.
- **Automation:** A local scheduled script runner can refresh the source datasets.
- **Visualization:** Tableau Desktop consumes the resulting CSV files.

Credentials and organization-specific identifiers are excluded from this public case study.

## Outcome

The pipeline provides GRC with a consolidated view of Monday.com directory and usage information, making the underlying operational data available for dashboard-based monitoring.

## Source

- [Monday.com API documentation](https://developer.monday.com/api-reference/docs)
- [Notion project notes](https://www.notion.so/276181422e5c816cab55c1ac7125ffad)
