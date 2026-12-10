<div align="center">

# YOURSPACE REALTY

### *Property Consultant — Pune & Mumbai, Maharashtra*

**Premium Homes &nbsp;|&nbsp; Investment Advisory &nbsp;|&nbsp; Property Sales & Leasing**

[![MahaRERA Registered](https://img.shields.io/badge/MahaRERA-A031362605100-C59B27?style=for-the-badge&logoColor=white)](https://maharera.maharashtra.gov.in/)
[![Regions](https://img.shields.io/badge/Locations-Pune%20%7C%20Mumbai-2C1E12?style=for-the-badge)]()
[![Architecture](https://img.shields.io/badge/Architecture-Website%20%2B%20Vercel%20Lead%20API-1F6FEB?style=for-the-badge)]()
[![Instagram](https://img.shields.io/badge/Instagram-%40yourspacerealty-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/yourspacereality/)

---

[Enquire on WhatsApp](https://wa.me/917249454413?text=Hello%20YourSpace%20Realty%2C%20I%20would%20like%20to%20enquire%20about%20a%20property.) &nbsp;•&nbsp;
[Call +91 72494 54413](tel:+917249454413) &nbsp;•&nbsp;
[Email Us](mailto:yourspacerealty1819@gmail.com) &nbsp;•&nbsp;
[Instagram @yourspacerealty](https://www.instagram.com/yourspacerealty/)

[Live Website](https://yourspacerealty.vercel.app/) &nbsp;•&nbsp;
[GitHub Repository](https://github.com/manishrai99-afk/YourSpace-Realty) &nbsp;•&nbsp;
[GitHub Profile](https://github.com/manishrai99-afk)

</div>

---

## Overview

**YourSpace Realty** is a MahaRERA-registered real estate consultancy (`A031362605100`) serving homebuyers, investors, and commercial clients across **Pune and Mumbai, Maharashtra**.

This repository powers the **YourSpace Realty** website: a fast static frontend with a small Vercel serverless endpoint for consent-based property enquiries. Property summaries remain curated in the website code. When Zoho CRM credentials are configured in Vercel, the endpoint creates a lead record; otherwise, the form clearly offers WhatsApp as a fallback and does not claim that the enquiry was saved.

---

## Core Services

| Service Pillar | Description | Target Markets |
| :--- | :--- | :--- |
| **Premium Homes** | Curated residential apartments, luxury residences, and ready-to-move / under-construction homes. | Pune & Mumbai |
| **Investment Advisory** | Data-backed guidance on high-appreciation corridors, rental yields, and portfolio diversification. | Pune & Mumbai |
| **Property Sales & Leasing** | End-to-end transaction support for residential & commercial buying, selling, and leasing. | Pune & Mumbai |

---

## Lead Capture Architecture

The website combines a static property showcase with a small serverless lead endpoint:

```text
Visitor Lands on Site
       │
       ├──► Shortlist Form (Name, Phone, Consent, Intent, Area, Home Type, Budget, Timeline)
       │          └──► Vercel /api/leads ──► Zoho CRM Leads (when configured)
       │                              └──► WhatsApp fallback if the CRM save fails
       │
       ├──► Property cards ──► WhatsApp enquiry draft
       └──► Direct call, WhatsApp, email and Instagram contact options
```

### Website Features

- **Broker-Style Lead Qualification:** The form collects name, Indian phone number, contact consent, intent, preferred area, home type, budget band and timing. `/api/leads` validates the request and stores it in Zoho CRM only when the private credentials are configured in Vercel. A failed or unconfigured save is reported clearly and offers a WhatsApp draft; it never reports an unsaved enquiry as received.
- **Campaign Attribution:** UTM source, medium, campaign, content and term are sent with a submitted lead to Zoho when configured. The site pushes non-personal interaction events to `dataLayer`, but has no analytics or advertising pixel installed by default.
- **Hardcoded Property & Advisory Showcase:** Easily maintainable static configuration for featured residential/commercial categories without database dependencies.
- **Market Listings:** Twenty-two summaries across Hinjawadi, Mahalunge and other Pune neighbourhoods: four resale homes, one under-construction home from a public listing, and seventeen new-project opportunities. Each card has a sourced project visual where available or a clearly labelled representative image. Prices, taxes, phases, availability and possession timelines are marked as indicative and must be reconfirmed.
- **Luxury Brand Identity:** Styled around the official YourSpace Realty palette—warm ivory (`#FDF6E3`), metallic gold (`#C59B27` / `#D4AF37`), and deep espresso (`#2C1E12`) with Pune & Mumbai skyline accents.
- **Mobile-First Conversion UX:** Sticky one-tap **Call** and **WhatsApp** action bar tailored for mobile property seekers.
- **Ad Landing Metadata:** Clear property-consultant messaging, canonical URL and Open Graph tags for campaign links and social previews.
- **Compliance & Trust:** Prominent display of **MahaRERA Registration `A031362605100`** across header/footer trust sections.
- **Vercel Production:** Static HTML, CSS and JavaScript plus the Node.js serverless function in `api/leads.js`. Vercel deploys from the GitHub `main` branch without a frontend build step.

---

## Brand & Design Tokens

| Element | Specification |
| :--- | :--- |
| **Primary Background** | Warm Ivory / Cream (`#FDF6E3`) |
| **Accent Metallic Gold** | `#C59B27` / `#D4AF37` |
| **Primary Text / Ink** | Deep Espresso (`#2C1E12`) |
| **Compliance ID** | `MAHARERA | A031362605100` |

---

## Repository Structure

```text
YourSpace-Realty/
├── index.html          # Main landing page & hardcoded lead-enquiry funnel
├── privacy.html        # Lead handling and contact privacy notice
├── css/
│   └── styles.css      # Luxury ivory & gold theme, responsive layout
├── js/
│   └── main.js         # Form submission, status, attribution and contact routing
├── api/
│   └── leads.js        # Validated Vercel endpoint; sends consented leads to Zoho CRM
├── .env.example        # Names of local/Vercel settings; contains no secrets
├── .gitignore          # Keeps credentials and deployment files out of Git
├── assets/             # Brand logo, skyline graphics & visual media
└── README.md           # Project documentation
```

---

## Deployment (Vercel)

Vercel is connected to this GitHub repository and publishes the static site from `main`. A push to `main` triggers a production deployment. Share the live site at [yourspacerealty.vercel.app](https://yourspacerealty.vercel.app/).

To activate CRM lead saving, set the Zoho OAuth environment variables in Vercel and redeploy. Follow [LEAD_SETUP.md](LEAD_SETUP.md); never commit credentials or paste them into chat. Until configured, the form will offer WhatsApp and will state that the enquiry was not saved.

---

## Contact & Property Enquiries

<div align="center">

| Channel | Details |
| :--- | :--- |
| **Phone / WhatsApp** | [+91 72494 54413](tel:+917249454413) |
| **Email** | [yourspacerealty1819@gmail.com](mailto:yourspacerealty1819@gmail.com) |
| **Locations** | Pune / Mumbai, Maharashtra |
| **Instagram** | [@yourspacerealty](https://www.instagram.com/yourspacereality/) |
| **GitHub Repository** | [manishrai99-afk/YourSpace-Realty](https://github.com/manishrai99-afk/YourSpace-Realty) |
| **Live Website** | [yourspacerealty.vercel.app](https://yourspacerealty.vercel.app/) |
| **MahaRERA No.** | `A031362605100` |

</div>

---

<div align="center">
<sub>© YourSpace Realty — Property Consultant | Pune & Mumbai, Maharashtra | MahaRERA: A031362605100</sub>
</div>
