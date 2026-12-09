# ENDIBAT Record Matcher API — SDK & Integration Examples

Official integration examples and quickstart scripts for the **ENDIBAT Record Matcher API** (`deterministic-matcher-1.0.0`), engineered by **ENDIBAT CO. FOR R&D IN SCIENCE AND ENGINEERING**.

## Overview

The **ENDIBAT Record Matcher API** provides deterministic entity resolution, record matching, and data deduplication for CRM pipelines, Master Data Management (MDM), and automated data engineering workflows. Unlike black-box probabilistic models, every match is evaluated against explicit, configurable thresholds (`match_threshold` and `review_threshold`) with auditable confidence scores.

* **Live API & Interactive Playground:** [ENDIBAT Record Matcher API on RapidAPI](https://rapidapi.com/endibat-rd-endibat-rd-default/api/endibat-record-matcher-api)
* **Endpoint:** `POST https://endibat-record-matcher-api.p.rapidapi.com/v1/match-records`

## Prerequisites

1. Subscribe to the **ENDIBAT Record Matcher API** on RapidAPI (a free `BASIC` tier is available for evaluation and benchmarking).
2. Retrieve your `X-RapidAPI-Key` from the RapidAPI dashboard.
3. Set your key as an environment variable before running the examples:

```bash
export RAPIDAPI_KEY="your_rapidapi_key_here"
