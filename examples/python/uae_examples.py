"""
UAE FinTech & HR Compliance API Examples (Python 3 stdlib, zero dependencies)
Usage: python examples/python/uae_examples.py
"""

import json
import os
import urllib.parse
import urllib.request

BASE_URL = os.getenv("UAE_API_BASE_URL", "https://uae-api.rajrules21.workers.dev").rstrip("/")
RAPIDAPI_KEY = os.getenv("RAPIDAPI_KEY", "")


def call_api(path: str, method: str = "GET", query: dict | None = None, body: dict | None = None) -> dict:
    """Sends a JSON HTTP request to the UAE Compliance API."""
    url = f"{BASE_URL}{path}"
    if query:
        url = f"{url}?{urllib.parse.urlencode({k: v for k, v in query.items() if v is not None})}"

    headers = {"Accept": "application/json"}
    if RAPIDAPI_KEY:
        headers["X-RapidAPI-Key"] = RAPIDAPI_KEY
    data = None
    if body is not None:
        headers["Content-Type"] = "application/json"
        data = json.dumps(body).encode("utf-8")

    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main():
    gratuity = call_api(
        "/gratuity/v1/calculate",
        method="POST",
        body={
            "monthly_basic_salary_aed": 12000,
            "start_date": "2020-03-01",
            "end_date": "2026-11-25",
            "unpaid_leave_days": 5,
            "separation_type": "RESIGNATION",
            "pending_leave_encashment_days": 10,
            "lang": "en",
        },
    )
    print("1. UAE Gratuity Settlement AED:", gratuity.get("final_settlement", {}).get("total_final_settlement_aed"))

    iban = call_api("/vat-iban/v1/verify-iban", query={"iban": "AE070331234567890123456", "lang": "en"})
    print("2. UAE IBAN Valid:", iban.get("valid"), "| Bank:", iban.get("cbuae_bank", {}).get("bank_name"))

    trn = call_api("/vat-iban/v1/verify-trn", query={"trn": "100123456789012", "lang": "en"})
    print("3. UAE FTA TRN Valid:", trn.get("valid"))

    vat = call_api(
        "/vat-iban/v1/vat/calculate",
        method="POST",
        body={"amount_aed": 1000, "mode": "EXCLUSIVE", "vat_rate_pct": 5, "lang": "en"},
    )
    print("4. UAE 5% VAT:", vat)

    day = call_api("/holidays/v1/day-status", query={"target_date": "2026-12-02", "lang": "en"})
    print("5. UAE Day Status:", day.get("is_working_day"), "| Holiday:", day.get("holiday_name"))

    hijri = call_api("/holidays/v1/hijri-convert", query={"gregorian_date": "2026-12-02"})
    print("6. Hijri Conversion:", hijri)


if __name__ == "__main__":
    main()
