# Activate website lead capture

The shortlist form sends an enquiry to the same-origin Vercel function at `/api/leads`. The function validates the form, keeps Zoho credentials on the server, and creates a record in the Zoho CRM Leads module. The visitor must check the contact-consent box. If Zoho is not configured or is unavailable, the site says the enquiry was not saved and offers a prefilled WhatsApp draft instead.

## 1. Create Zoho OAuth credentials

In the Zoho API Console, create a Self Client for this website. Generate an authorization code with the scope `ZohoCRM.modules.leads.CREATE`, then exchange it for a refresh token. Keep the client secret and refresh token private. Use the Zoho Accounts domain for the CRM account's data center; the default here is India (`https://accounts.zoho.in`).

The API function sends the token to Zoho's regional CRM API domain. It uses the `api_domain` returned by Zoho when exchanging the refresh token. If needed, set `ZOHO_API_DOMAIN` to the account's official Zoho API origin.

## 2. Add credentials in Vercel

Open the Vercel project connected to this GitHub repository, then go to **Settings → Environment Variables**. Add these variables for Production (and Preview too if you want CRM capture enabled on preview deployments):

| Variable | Required | Value |
| --- | --- | --- |
| `ZOHO_CLIENT_ID` | Yes | Zoho Self Client ID |
| `ZOHO_CLIENT_SECRET` | Yes | Zoho Self Client secret |
| `ZOHO_REFRESH_TOKEN` | Yes | Refresh token from the Zoho OAuth flow |
| `ZOHO_ACCOUNTS_URL` | No | Regional Accounts URL; India default is `https://accounts.zoho.in` |
| `ZOHO_API_DOMAIN` | No | Optional official Zoho CRM API origin override |

Save the variables, then redeploy the latest `main` deployment (or push a new commit). The site does not need credentials in its HTML or JavaScript.

## 3. Verify before advertising

Submit one controlled enquiry using your own business contact details and confirm it appears in Zoho CRM → Leads. The record includes the contact details, requested property preferences, consent timestamp, and any UTM campaign values. Do not use a customer's details for a test. Remove the test record through Zoho when finished.

The website sends no name or phone number to analytics. It currently has no analytics or advertising pixel installed. `dataLayer` events contain interaction source, contact channel and UTM values only.

## Security notes

- Store secrets only in Vercel's encrypted Environment Variables settings. Never commit them or paste them into chat.
- The endpoint accepts same-origin JSON POST requests, validates field values and phone format, caps the request at 8 KB, and ignores submissions that fill its hidden honeypot field.
- Zoho API errors are not returned to visitors and personal data is not written to function logs.
- The form's privacy notice is at `/privacy.html`.
