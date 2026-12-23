# SS International — Forms, destinations and verification

## What each form actually does

| Page | Submission endpoint | Intended destination | Saved copy |
| --- | --- | --- | --- |
| Homepage — Request a Quote | `POST /api/enquiries` | Resend email to `ENQUIRY_TO_EMAIL` (default `info@ssinternationalpolymers.com`) | Recipient's email inbox; **no website database or spreadsheet is configured** |
| /contact — Send Message | `POST /api/enquiries` | Same email inbox | Same, no separate database |
| /customer-registration | `POST /api/customer-registration` | Existing Google Apps Script web app | Backend spreadsheet cannot be determined from this GitHub repository; verify with Apps Script owner |
| Customer registration certificates | `POST /api/customer-registration/upload` | Existing Apps Script, Google Drive folder `1KfblW_z5y86yK1sKuFmMGpLm0LNeSM-B` | Google Drive folder specified in existing client code; actual upload must be confirmed in Drive |

**Important:** Resend is not automatically active because the package is installed. Configure the live Vercel project's production environment before claiming enquiry delivery works.

## Email delivery setup (needs access to production Vercel project)

1. Verify `ssinternationalpolymers.com` as a sender domain at Resend.
2. Set `RESEND_API_KEY` to a secret API key and `ENQUIRY_FROM_EMAIL` to a verified sender address (for example, `website@ssinternationalpolymers.com`). Do **not** expose any API key to the client.
3. Set `ENQUIRY_TO_EMAIL=info@ssinternationalpolymers.com` (or change only after the business owner confirms the inbox).
4. Redeploy production. Submit a real test from both homepage and /contact. Verify the exact subject, destination inbox, Reply-To, spam folder, and Resend delivery status.
5. Verify mailbox retention and account access with the email administrator. Email receipt isn't a website database.

When email credentials are missing or delivery fails, the API returns an error and the form displays an email-link fallback instead of claiming success. The automated test intentionally verifies this fail-closed behaviour.

## Customer registration backend: what is and is not proven

- The GitHub source identifies the Apps Script endpoint: `https://script.google.com/macros/s/AKfycbwhtyuEm0feVEcdFCTGDoC-XWK4bvV0eQd6PXrKKARHYDhnDOeP75bD8CEVZrFY6Xi0/exec`.
- The source identifies the configured Google Drive uploads folder ID: `1KfblW_z5y86yK1sKuFmMGpLm0LNeSM-B`.
- It **does not** identify the sheet ID, sheet tab, email notifications, ownership, folder permissions or the Apps Script implementation. Do not say registrations are saved until the owner confirms them.
- The registration form now uses same-origin server proxies and displays its thank-you page only after an explicit success acknowledgment from the Apps Script. Missing/failed uploads and unconfirmed writes show an error.
- **An end-to-end registration test needs the script owner to check a test record and its uploaded document.** Avoid submitting fake personal/business data to the real production registration sheet without coordinating deletion.

## Links and other checks

- Product and industry footer links point to site routes. Quality Assurance is removed from navigation and returns HTTP 404.
- The former placeholder Instagram and X/Twitter links are hidden rather than inventing accounts. The LinkedIn URL comes from the site's pre-existing customer-registration page, but external ownership/reachability remains unverified.
- The site's customer-registration page asks for Privacy Policy / Terms consent, but no corresponding policy pages are in this repository. The business must supply approved legal text before claiming users can read those documents.
- Do not display unverified certification logos or performance guarantees.

## Technical verification

GitHub Actions runs `npm run build` and `node scripts/smoke.mjs` against a local Next.js production server. These checks cover routes, invalid form responses, and no-false-success behaviour. They **do not** prove live email receipt, Apps Script storage or social profile ownership.
