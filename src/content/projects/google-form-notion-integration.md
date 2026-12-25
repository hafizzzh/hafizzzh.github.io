---
title: "Google Form × Notion Integration"
description: "A Google Apps Script integration that transfers form submissions from Google Sheets into a structured Notion database."
date: 2023-11-27
category: "API Integration"
technologies:
  - JavaScript
  - Google Apps Script
  - Google Sheets
  - Notion API
featured: true
---

## Overview

This project automates the transfer of Google Form submissions into a Notion database. It was adapted from an internal Performance Improvement Plan (PIP) request workflow developed in collaboration with the Human Resources function.

The goal was to make submitted requests available in the team's Notion workspace without requiring manual re-entry.

## Workflow

```mermaid
flowchart LR
  A[Google Form submission] --> B[Google Sheets response row]
  B --> C[Google Apps Script]
  C -->|Notion API request| D[Notion database]
  D --> E[Request available for team workflow]
```

## Implementation

1. Google Forms captures a submission and stores the response in its linked Google Spreadsheet.
2. Google Apps Script reads the latest response row and maps its fields into the destination database properties.
3. The script constructs a Notion API page payload, including the relevant properties and structured content.
4. The payload is sent to the Notion API to create a database entry.

The integration uses `SpreadsheetApp` to access form responses and `UrlFetchApp` to call the Notion API.

## Design considerations

- **Field mapping:** Form response fields must align with the destination Notion database schema.
- **Date handling:** Date values are formatted consistently before being sent to Notion.
- **Configuration:** The Notion integration secret and destination database identifier are stored as configuration values and are not included in this public case study.
- **Operational trigger:** The script can be connected to an appropriate Apps Script trigger to process submissions.

## Outcome

The workflow connects form intake with the team's request-management workspace, reducing manual copying and helping the receiving team manage submissions in one place.

## Source

- [Notion API — Create a page](https://developers.notion.com/reference/post-page)
- [Google Apps Script documentation](https://developers.google.com/apps-script)
- [Notion project notes](https://www.notion.so/276181422e5c81b6bbdfc99d70871d40)
