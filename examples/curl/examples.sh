#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${UAE_API_BASE_URL:-https://uae-api.rajrules21.workers.dev}"

echo "=== 1. UAE Gratuity Calculation (Decree-Law 33/2021) ==="
curl -sS -X POST "$BASE_URL/gratuity/v1/calculate" \
  -H "Content-Type: application/json" \
  -d '{"monthly_basic_salary_aed":12000,"start_date":"2020-03-01","end_date":"2026-11-25","unpaid_leave_days":5,"pending_leave_encashment_days":10,"lang":"en"}'
echo ""

echo "=== 2. UAE IBAN Verification + CBUAE Bank Lookup ==="
curl -sS "$BASE_URL/vat-iban/v1/verify-iban?iban=AE070331234567890123456&lang=en"
echo ""

echo "=== 3. UAE 15-Digit FTA TRN Validation ==="
curl -sS "$BASE_URL/vat-iban/v1/verify-trn?trn=100123456789012&lang=en"
echo ""

echo "=== 4. UAE 5% VAT Calculator ==="
curl -sS -X POST "$BASE_URL/vat-iban/v1/vat/calculate" \
  -H "Content-Type: application/json" \
  -d '{"amount_aed":1000,"mode":"EXCLUSIVE","vat_rate_pct":5,"lang":"en"}'
echo ""

echo "=== 5. UAE Working Day & Holiday Status ==="
curl -sS "$BASE_URL/holidays/v1/day-status?target_date=2026-12-02&lang=en"
echo ""

echo "=== 6. UAE Official Holidays (2026) ==="
curl -sS "$BASE_URL/holidays/v1/holidays?year=2026&lang=en"
echo ""

echo "=== 7. Gregorian to Hijri Conversion ==="
curl -sS "$BASE_URL/holidays/v1/hijri-convert?gregorian_date=2026-12-02"
echo ""
