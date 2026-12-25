---
title: "Sociolla — All Brands Product Catalog Retrieval"
description: "A Python data-collection project that retrieves skincare product catalog information and publishes a structured CSV dataset."
date: 2023-12-01
category: "Data Retrieval"
technologies:
  - Python
  - REST API
  - CSV
featured: false
---

## Overview

The goal of this project was to collect skincare product listings across brands available on Sociolla and organize the retrieved information into a reusable dataset.

This is an independent personal project and is not affiliated with or endorsed by Sociolla.

## Data collection

The Python script queries the catalog search endpoint:

`https://catalog-api2.sociolla.com/search`

The retrieved product information is organized into a CSV dataset for further exploration and analysis.

## Dataset

The published dataset includes product and catalog attributes such as:

- Brand, product name, and product identifier.
- Price range and variation-level pricing.
- Product URL, activation date, and category information.
- Average rating, review counts, and rating dimensions.
- Recommendation, repurchase, and wishlist indicators.

The dataset contains 19 documented fields.

## Outcome

The project demonstrates API-based data retrieval and the transformation of catalog responses into a structured dataset that can be analyzed independently.

## Resources

- [Dataset on Kaggle](https://www.kaggle.com/datasets/ibrahimhafizhan/sociolla-all-brands-products-catalog)
- [Notion project notes](https://www.notion.so/276181422e5c81358efacd9d4f4dd4f7)
