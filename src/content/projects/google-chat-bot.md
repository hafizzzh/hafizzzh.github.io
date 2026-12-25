---
title: "Google Chat Bot — Automated Agent Reporting"
description: "Scheduled Google Chat summaries generated from Google Sheets using Google Apps Script and incoming webhooks."
date: 2023-11-14
category: "Workflow Automation"
technologies:
  - JavaScript
  - Google Apps Script
  - Google Sheets
  - Google Chat API
featured: false
---

## Overview

This automation project turns spreadsheet data into scheduled, readable notifications in Google Chat. It was adapted from an operational reporting workflow at SuperApp, in collaboration with Governance, Risk & Compliance (GRC) and Accounting.

The objective was to reduce the need to open a spreadsheet and manually compile recurring status updates.

## Workflow

```mermaid
flowchart LR
  A[Time-driven trigger] --> B[Google Apps Script]
  C[Google Sheets] -->|Read rows| B
  B --> D[Aggregate and format summary]
  D -->|Cards v2 JSON| E[Google Chat incoming webhook]
  E --> F[Chat space]
```

1. A time-driven Apps Script trigger starts the reporting function.
2. The script reads the configured range from Google Sheets.
3. It aggregates key counts, such as total, completed, and pending items.
4. The summary is formatted as a Google Chat Cards v2 message.
5. The payload is posted to a Chat space through an incoming webhook.

## Implementation

The implementation uses `SpreadsheetApp` to read source data and `UrlFetchApp` to send an HTTP POST request to the Google Chat webhook. A scheduled trigger supports daily, weekly, or other recurring reporting intervals.

The webhook URL and spreadsheet identifier are configuration secrets and are intentionally not included here.

## Outcome

The workflow provides a repeatable way to distribute summarized operational data to a team communication space, reducing manual report compilation and making routine updates easier to consume.

## Source

- [Implementation repository — super-google-chat-bot](https://github.com/hafizzzh/super-google-chat-bot)
- [Google Chat incoming webhooks](https://developers.google.com/chat/api/guides/quickstart/webhook)
- [Google Apps Script triggers](https://developers.google.com/apps-script/guides/triggers)
- [Notion project notes](https://www.notion.so/341181422e5c80369f16e8fc44516b5a)
