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
