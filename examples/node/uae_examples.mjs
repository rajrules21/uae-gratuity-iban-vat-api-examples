/**
 * UAE FinTech & HR Compliance API Examples (Node.js 18+, zero dependencies)
 * Usage: node examples/node/uae_examples.mjs
 */

const BASE_URL = process.env.UAE_API_BASE_URL || "https://uae-api.rajrules21.workers.dev";
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || "";

async function callApi(path, { method = "GET", query = null, body = null } = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    }
  }
  const headers = { Accept: "application/json" };
  if (RAPIDAPI_KEY) headers["X-RapidAPI-Key"] = RAPIDAPI_KEY;
  if (body) headers["Content-Type"] = "application/json";

  const resp = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(`${method} ${path} failed (${resp.status}): ${JSON.stringify(data)}`);
  }
  return data;
}

async function main() {
  const gratuity = await callApi("/gratuity/v1/calculate", {
    method: "POST",
    body: {
      monthly_basic_salary_aed: 12000,
      start_date: "2020-03-01",
      end_date: "2026-11-25",
      unpaid_leave_days: 5,
      separation_type: "RESIGNATION",
      pending_leave_encashment_days: 10,
      lang: "en",
    },
  });
  console.log("1. UAE Gratuity Total AED:", gratuity.final_settlement?.total_final_settlement_aed);

  const iban = await callApi("/vat-iban/v1/verify-iban", {
    query: { iban: "AE070331234567890123456", lang: "en" },
  });
  console.log("2. UAE IBAN Bank:", iban.valid, "|", iban.cbuae_bank?.bank_name || iban.bank_name);

  const trn = await callApi("/vat-iban/v1/verify-trn", {
    query: { trn: "100123456789012", lang: "en" },
  });
  console.log("3. UAE FTA TRN Valid:", trn.valid);

  const vat = await callApi("/vat-iban/v1/vat/calculate", {
    method: "POST",
    body: { amount_aed: 1000, mode: "EXCLUSIVE", vat_rate_pct: 5, lang: "en" },
  });
  console.log("4. UAE 5% VAT Breakdown:", JSON.stringify(vat));

  const day = await callApi("/holidays/v1/day-status", {
    query: { target_date: "2026-12-02", lang: "en" },
  });
  console.log("5. UAE National Day Status:", day.is_working_day, "|", day.holiday_name);

  const hijri = await callApi("/holidays/v1/hijri-convert", {
    query: { gregorian_date: "2026-12-02" },
  });
  console.log("6. Hijri Conversion:", JSON.stringify(hijri));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
