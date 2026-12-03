# Lisam API

Small PHP API for the Lisam Biomedicals website: contact messages, bookings, and (next) orders, Paystack payments and shipment tracking.

- PHP 8.1 or newer, no framework
- MySQL on cPanel, SQLite locally
- Emails through PHPMailer (SMTP), or written to `storage/mail/` when testing

## Run locally

```bash
cd api
composer install
cp config/config.example.php config/config.php   # first time only
php database/migrate.php                          # creates the tables
php -S localhost:8000 -t public public/index.php
```

Then set `NEXT_PUBLIC_API_URL=http://localhost:8000` in `web/.env.local` and restart `npm run dev`.

With `mail.driver` set to `log`, every email is saved as an HTML file in `storage/mail/` instead of being sent.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Check the API is running |
| POST | `/contact` | Save a contact message and email Lisam and the sender |
| POST | `/bookings` | Save a booking request, return a reference and email both sides |

## Production layout (cPanel)

```
/home/CPANELUSER/
  lisam-config.php        <- real config with passwords and keys (outside the web root)
  lisam-api/              <- everything in this folder except public/
  public_html/
    api/                  <- contents of public/ (index.php and .htaccess)
```

`public/index.php` finds the rest of the API in `~/lisam-api` automatically. A full deployment guide comes in the deployment phase.

## Accounts, checkout and orders

Customers sign in with an HttpOnly cookie session. Checkout, orders, tracking and appointments need an account.

| Method | Path | Purpose |
|---|---|---|
| POST | /auth/register, /auth/login, /auth/logout | Account sessions |
| GET | /auth/me | Current customer |
| POST | /auth/forgot, /auth/reset | Password reset by email |
| GET | /shipping | Delivery fees and states |
| POST | /checkout | Create an order and start a Paystack payment |
| GET | /orders, /order?reference= | The customer's orders |
| POST | /orders/pay | Retry payment on an unpaid order |
| POST | /payments/verify | Confirm a payment after returning from Paystack |
| POST | /paystack/webhook | Signed notification from Paystack |
| GET | /appointments | Bookings made while signed in |

* Prices come from `data/catalog.json`. After changing the website catalogue run `npm run catalog` in `web/` (a build does this automatically) and upload the file with the API.
* Delivery fees are placeholders in `src/Shipping.php`.
* On the live site set the Paystack webhook URL to `https://lisambiomedicals.com/api/paystack/webhook`, and set `env` to `production` and `site_url` to the live address in the config.
* Run `php database/migrate.php` after updating the API.
* Local test account: `php database/seed.php` (sign-in details are in that file).
* Update an order and email the customer: `php bin/order-status.php LB-OR-XXXXXXXX dispatched "note" "carrier" "tracking number"`

Production folders also needed in `~/lisam-api/`: `bin/` and `data/`.

## Admin panel

The staff panel is at `/admin/` on the website. It manages orders, bookings and messages.

1. The staff member registers on the website like any customer.
2. Give access from the server: `php bin/make-admin.php person@example.com` (add `--remove` to take it away).

Confirm the account belongs to that person first. Cancelling a paid order does not refund it: refund in the Paystack dashboard. Run `php database/migrate.php` once after this update.
