# Wise Clone — Backend Contracts

## Auth
- `POST /api/admin/login` — body `{ username, password }` → `{ access_token, token_type }`
- `GET /api/admin/me` (Bearer) → `{ username }`

Default admin (seeded once): `admin` / `admin123` (override via `ADMIN_USERNAME` / `ADMIN_PASSWORD` env).

## Public (used by Wise UI)
- `GET /api/settings` → `{ company_name, initials, total_balance, total_currency, total_currencies_count, earn_amount, earn_currency, banner_text, banner_link_text, banner_visible }`
- `GET /api/currencies` → `[ { id, code, amount, order } ]`
- `GET /api/transactions` → `[ { id, date, date_group, type, party, detail, amount, currency, sign } ]`

## Admin (Bearer required)
- `PUT /api/admin/settings` → update settings
- `POST /api/admin/currencies` / `PUT /api/admin/currencies/{id}` / `DELETE /api/admin/currencies/{id}`
- `POST /api/admin/transactions` / `PUT /api/admin/transactions/{id}` / `DELETE /api/admin/transactions/{id}`

## Mock → Real
The current `mock.js` (`userData`, `currencies`, `transactions`) is replaced by the three public endpoints above. Mock file kept only as fallback if the API fails.

## Seeded defaults
On first boot, seed:
- Settings matching current UI ("Rnock Digital LLC", balance 25.53 USD, 7 currencies, Earn £75, banner "We've updated how Wise looks and works." visible).
- Currencies: EUR €20.04, GBP £0.47, AUD A$0.83, USD $0.56.
- 10 transactions matching the 29 Apr 2026 dataset.
- Admin user.

## Frontend integration
- `HomePage` and `TransactionsPage` fetch via `axios` from `${REACT_APP_BACKEND_URL}/api/...`.
- Admin sub-app at `/admin/login` and `/admin/*` (no Wise sidebar). Stores token in `localStorage`.
- Admin tabs: Settings • Currencies • Transactions • Banner.
