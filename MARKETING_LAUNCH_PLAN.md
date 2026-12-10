# YourSpace Realty: SEO, CRM and Ads Readiness

This is the operating checklist for turning the site into a lead-generation system. It keeps the current public website on Vercel, routes enquiries through the server-side `/api/leads` endpoint, and keeps ad tracking off until the business has its own verified accounts and privacy settings in place.

## Current site foundation

- Homepage and privacy notice are live on the Vercel domain.
- The homepage has a canonical URL, social preview tags, `RealEstateAgent` JSON-LD, a crawlable `robots.txt`, and `sitemap.xml`.
- The shortlist form requires contact consent and carries UTM source, medium, campaign, content and term values to the server. It does not send names or phone numbers to analytics.
- Zoho lead storage is not active until a separate **YourSpace Realty** CRM organization is available and its credentials are configured privately in Vercel.
- No Google Analytics, Meta Pixel, or ad campaign is active by default.

## Zoho CRM design for YourSpace Realty

Create this in the separate YourSpace Realty CRM organization, not in a different brokerage's organization.

### Lead fields

Use the website's existing fields and map them consistently:

| Lead field | Website source | Use |
| --- | --- | --- |
| Standard lead fields | Name and phone from the form | Create the Zoho lead |
| Description | Intent, preferred area, property type, budget, timeline, consent timestamp and UTM attribution | Preserve the complete enquiry today |
| Optional CRM custom fields | Intent, preferred area, property type, budget range, timeline and consent status | Add after creating the new CRM org if the team needs filtering and reports |
| Lead Source | Website or a verified channel value | Add once its allowed picklist values are confirmed in the new org |

Keep the original message/enquiry summary and consent timestamp with the lead. Restrict exports and access to staff who need the information to follow up.

### Suggested follow-up stages

`New` → `Attempted Contact` → `Connected` → `Qualified` → `Shortlist Shared` → `Site Visit Planned` → `Site Visit Completed` → `Negotiation` → `Won` / `Lost` / `Nurture`

For each active lead, record the next action and due date. Do not promise a same-day response SLA until the team can consistently meet it.

## Search setup before launch

1. Buy and configure the preferred domain. Then replace the Vercel hostname in the canonical URL, Open Graph URL, JSON-LD, `robots.txt`, and `sitemap.xml` in one commit.
2. Add the domain to Google Search Console, verify ownership, submit `/sitemap.xml`, and inspect the homepage and privacy URL.
3. Confirm the public phone, email, Instagram profile, and MahaRERA registration details are correct and consistent across the website and business profiles.
4. Publish genuinely useful, original Hinjawadi and Mahalunge area pages only when there is specific local guidance to offer. Keep current prices, possession dates, tower inventory, project registration details and source links updated; mark price and inventory as indicative where applicable.
5. Use genuine property/project photography with permission. Do not imply that illustrative images are the exact unit or an official builder image.
6. Check mobile form completion, page speed, keyboard use, image descriptions, broken links and enquiry fallback before paying to send traffic.

## Measurement and privacy

1. Create business-owned Google Analytics 4 and Meta Business assets, then decide which events and consent choices to support.
2. Add measurement IDs only through a reviewed, version-controlled implementation. Keep personal details out of analytics, URLs, pixels and ad-platform event payloads.
3. Record only useful funnel events such as `property_enquiry_start`, `property_enquiry_submit`, `whatsapp_click`, `phone_click` and `site_visit_request`; avoid sending names, phone numbers, budget or other lead form contents to analytics.
4. Verify event deduplication and consent behavior before campaigns go live. For CRM conversion reporting, use a privacy-reviewed and access-controlled process.

## Paid campaign structure (draft; campaigns are not active)

### Meta

- Create separate campaigns by intent or inventory family, with one clear destination and one conversion goal per campaign.
- Listings and services that promote homes for sale/rent are housing ads. Select Meta's Housing Special Ad Category for applicable campaigns, follow the targeting restrictions available to the account and avoid discriminatory copy or exclusions.
- Start with broad, policy-compliant geography around the serviced market and let the enquiry form qualify intent, area, budget and timing.
- Use real, permissioned project assets and clear price/availability disclaimers. Avoid unverified investment-return claims, urgency claims, or guaranteed outcomes.

### Google

- Separate high-intent Search campaigns for the service/area from project-specific campaigns. Use location and keyword intent, relevant landing-page content, negative keywords and call/enquiry conversion goals.
- Review the current Google Ads policy and account eligibility for the target country before creating housing audiences or personalized campaigns. Google documents specific housing-personalization restrictions for ads targeting the United States and Canada; confirm applicable India rules inside the account at launch.
- Keep claims, rates, possession information and price qualifiers aligned with the builder/source details shown on the landing page.

### Launch gate

Do not switch campaigns on until each item is true:

- YourSpace Realty CRM org exists and website lead creation has been verified with a business-owned test enquiry.
- Every lead has an owner, next action and follow-up process.
- The custom domain, privacy page, form fallback and campaign landing page work on mobile.
- Business-owned analytics/ad accounts and measurement IDs are configured with the agreed consent behavior.
- Creative, listing availability, pricing, compliance category and destination URL have been reviewed.
- The owner has approved the daily budget, campaign duration, geographic coverage and pause threshold.

## Official references

- [Zoho CRM: Managing multiple organizations](https://help.zoho.com/portal/en/kb/crm/organization-settings/multiple-organizations/articles/managing-multiple-crm-organizations)
- [Google Search Central: LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Meta for Business: Advertising standards and housing ads](https://www.facebook.com/business/learn/lessons/advertising-standards-best-practices)
- [Google Ads: Housing in personalized advertising](https://support.google.com/adspolicy/answer/16701755)
