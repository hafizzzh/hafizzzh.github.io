---
title: "Monday.com Board Pipeline — Whistleblowing System"
description: "A Google Apps Script pipeline that retrieves completed Monday.com board items and synchronizes selected fields into Google Sheets."
date: 2023-07-01
category: "Workflow Automation"
technologies:
  - JavaScript
  - Google Apps Script
  - Monday.com GraphQL API
  - Google Sheets
featured: false
---

## Overview

This project was built to help the Governance, Risk & Compliance (GRC) function synchronize selected information from a Monday.com Whistleblowing System board into another reporting destination.

The implementation uses JavaScript in Google Apps Script and the Monday.com GraphQL API.

## Workflow

```mermaid
flowchart LR
  A[Monday.com board] -->|GraphQL query| B[Google Apps Script]
  B --> C[Filter completed items]
  C --> D[Extract selected columns]
  D --> E[Google Sheets]
```

## Implementation

1. The script sends a GraphQL request to Monday.com to retrieve board items and their column values.
2. It filters items based on the completed status.
3. For matching items, it extracts selected attributes such as item name, classification, responsible person, date, and time-tracking information.
4. The extracted arrays are written into designated Google Sheets ranges.

The original workflow also identifies operational considerations such as selecting the appropriate reporting interval and configuring which groups or fields should be included.

## Outcome

The pipeline reduces repeated manual transfer of selected board information into a spreadsheet, creating a structured dataset for downstream reporting.

## Security note

API credentials and organization-specific board identifiers are not reproduced in this portfolio.

## Source

- [Monday.com API documentation](https://developer.monday.com/api-reference/docs)
- [Google Apps Script documentation](https://developers.google.com/apps-script)
- [Notion project notes](https://www.notion.so/276181422e5c81998820d9c7783a4699)
