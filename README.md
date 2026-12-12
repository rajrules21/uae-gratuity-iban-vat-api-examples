# UAE FinTech, HR & Tax Compliance API Examples (MOHRE Gratuity, IBAN, FTA TRN, 5% VAT & Hijri)

Official client examples (**Python**, **Node.js**, **cURL**, and **Postman Collection**) for the **UAE FinTech & Compliance API Suite**, running on global edge infrastructure with bilingual **English (`en`)** and **Arabic (`ar`)** responses.

- **Try Free Online Calculators (No Login):**
  - [UAE Gratuity Calculator (Decree-Law 33/2021)](https://finops-tools.pages.dev/uae-gratuity-calculator/)
  - [UAE IBAN Validator, FTA TRN & 5% VAT Calculator](https://finops-tools.pages.dev/uae-iban-vat-validator/)
  - [UAE Public Holidays & Hijri Working Day Checker](https://finops-tools.pages.dev/uae-holidays-checker/)
- **Managed API Plans & Keys:** [RapidAPI Hub (`@rajrules21`)](https://rapidapi.com/hub)
- **Public Edge Base URL:** `https://uae-api.rajrules21.workers.dev`

---

## Included APIs & Endpoints

| Service | Endpoint | What It Solves |
| :--- | :--- | :--- |
| **UAE Gratuity (MOHRE)** | `POST /gratuity/v1/calculate` | Federal Decree-Law No. 33 of 2021 (Article 51) End-of-Service Gratuity: 21/30-day tiers, pro-rata days, unpaid leave deduction, 2-year cap, leave encashment (`en`/`ar`). |
| **UAE IBAN Validator** | `GET /vat-iban/v1/verify-iban` | Validates 23-character UAE IBANs using ISO 13616 Mod-97 and decodes the issuing CBUAE bank name (Emirates NBD, ADCB, FAB, Mashreq, DIB, etc.). |
| **UAE FTA TRN Checker** | `GET /vat-iban/v1/verify-trn` | Validates 15-digit UAE Federal Tax Authority Tax Registration Numbers (`100...`). |
| **UAE 5% VAT Calculator** | `POST /vat-iban/v1/vat/calculate` | Computes 5% UAE VAT (`EXCLUSIVE` or `INCLUSIVE`) in AED with Arabic/English labels. |
| **UAE Working Day Status** | `GET /holidays/v1/day-status` | Checks UAE Saturday–Sunday weekend policy, Federal/Islamic holidays (2025–2027), and next UAE banking settlement date. |
| **UAE Holidays List** | `GET /holidays/v1/holidays` | Lists all UAE official public holidays for `2025`, `2026`, or `2027`. |
| **Gregorian ↔ Hijri** | `GET /holidays/v1/hijri-convert` | Converts between Gregorian (`YYYY-MM-DD`) and Umm al-Qura Hijri dates. |

---

## Quick Start

### Node.js (18+, zero dependencies)
```bash
node examples/node/uae_examples.mjs
```

### Python 3 (zero dependencies)
```bash
python examples/python/uae_examples.py
```

### cURL
```bash
bash examples/curl/examples.sh
```

### Postman Collection
Import [`postman/UAE-FinTech-Compliance-APIs.postman_collection.json`](postman/UAE-FinTech-Compliance-APIs.postman_collection.json) directly into Postman (Desktop or Web) — all 7 endpoints are pre-configured with sample payloads.

---

## Example Response (`POST /gratuity/v1/calculate`)

```json
{
  "legal_basis": "UAE Federal Decree-Law No. 33 of 2021 (Article 51)",
  "final_settlement": {
    "total_final_settlement_aed": 66745.6
  }
}
```

## License

MIT — see [LICENSE](LICENSE).
