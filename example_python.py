import os
import json
import requests

API_URL = "https://endibat-record-matcher-api.p.rapidapi.com/v1/match-records"
API_HOST = "endibat-record-matcher-api.p.rapidapi.com"
API_KEY = os.getenv("RAPIDAPI_KEY", "YOUR_RAPIDAPI_KEY_HERE")


def match_records():
    headers = {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": API_HOST,
    }

    payload = {
        "source_records": [
            {
                "id": "src-001",
                "name": "Acme Global Technologies Ltd.",
                "email": "contact@acmeglobal.com",
                "country": "US",
            }
        ],
        "target_records": [
            {
                "id": "tgt-101",
                "name": "Acme Global Technologies Inc",
                "domain": "acmeglobal.com",
                "country": "United States",
            }
        ],
        "options": {
            "match_threshold": 0.85,
            "review_threshold": 0.65,
            "max_candidates": 3,
        },
    }

    response = requests.post(API_URL, json=payload, headers=headers, timeout=30)
    response.raise_for_status()
    return response.json()


if __name__ == "__main__":
    result = match_records()
    print(json.dumps(result, indent=2))
