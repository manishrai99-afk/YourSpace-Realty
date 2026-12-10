const INTENTS = new Set(["Buy", "Rent", "Invest"]);
const AREAS = new Set([
  "Hinjawadi",
  "Mahalunge",
  "Another Pune neighbourhood",
  "Mumbai",
  "Open to suggestions",
]);
const HOME_TYPES = new Set([
  "1 BHK apartment",
  "2 BHK apartment",
  "3 BHK apartment",
  "4 BHK or larger",
  "Villa or row house",
  "Commercial property",
  "Still exploring",
]);
const BUDGETS = new Set([
  "Up to ₹75 lakh",
  "₹75 lakh–₹1.25 crore",
  "₹1.25–2 crore",
  "₹2 crore+",
  "Still exploring",
]);
const TIMELINES = new Set([
  "As soon as possible",
  "Within 3 months",
  "3–6 months",
  "6+ months",
  "Just researching",
]);
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

let cachedAccessToken = "";
let cachedApiDomain = "";
let accessTokenExpiresAt = 0;

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function normalizeIndianPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91") && /^91[6-9]/.test(digits)) return `+${digits}`;
  return "";
}

function isZohoHost(hostname, suffix) {
  return hostname === suffix || hostname.endsWith(`.${suffix}`);
}

function safeHttpsUrl(value, fallback, allowedSuffixes) {
  const url = new URL(value || fallback);
  if (url.protocol !== "https:" || !allowedSuffixes.some((suffix) => isZohoHost(url.hostname, suffix))) {
    throw new Error("Invalid Zoho service URL.");
  }
  return url.origin;
}

async function getZohoAccessToken() {
  if (cachedAccessToken && Date.now() < accessTokenExpiresAt) {
    return { accessToken: cachedAccessToken, apiDomain: cachedApiDomain };
  }

  const { ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN } = process.env;
  if (!ZOHO_CLIENT_ID || !ZOHO_CLIENT_SECRET || !ZOHO_REFRESH_TOKEN) return null;

  const accountsUrl = safeHttpsUrl(
    process.env.ZOHO_ACCOUNTS_URL,
    "https://accounts.zoho.in",
    ["zoho.com", "zoho.in", "zoho.eu", "zoho.com.au", "zoho.com.cn", "zoho.jp", "zohocloud.ca"],
  );
  const body = new URLSearchParams({
    refresh_token: ZOHO_REFRESH_TOKEN,
    client_id: ZOHO_CLIENT_ID,
    client_secret: ZOHO_CLIENT_SECRET,
    grant_type: "refresh_token",
  });

  const response = await fetch(`${accountsUrl}/oauth/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.access_token) throw new Error("Zoho token request failed.");

  cachedAccessToken = result.access_token;
  cachedApiDomain = safeHttpsUrl(
    process.env.ZOHO_API_DOMAIN || result.api_domain,
    "https://www.zohoapis.in",
    ["zohoapis.com", "zohoapis.in", "zohoapis.eu", "zohoapis.com.au", "zohoapis.com.cn", "zohoapis.jp", "zohocloud.ca"],
  );
  const lifetimeSeconds = Math.min(Number(result.expires_in) || 3600, 3500);
  accessTokenExpiresAt = Date.now() + lifetimeSeconds * 1000;
  return { accessToken: cachedAccessToken, apiDomain: cachedApiDomain };
}

function buildLeadDescription(lead, utm) {
  const lines = [
    "Website property enquiry",
    `Intent: ${lead.intent}`,
    `Preferred area: ${lead.area}`,
    `Property type: ${lead.homeType}`,
    `Budget: ${lead.budget}`,
    `Timeline: ${lead.timeline}`,
    `Contact consent: yes (${new Date().toISOString()})`,
  ];
  const campaign = UTM_KEYS
    .filter((key) => utm[key])
    .map((key) => `${key.slice(4)}=${utm[key]}`);
  if (campaign.length) lines.push(`Campaign attribution: ${campaign.join(" | ")}`);
  return lines.join("\n").slice(0, 2000);
}

async function createZohoLead(lead, utm) {
  const token = await getZohoAccessToken();
  if (!token) return "not-configured";

  const nameParts = lead.name.split(" ").filter(Boolean);
  const firstName = nameParts.length > 1 ? nameParts.shift().slice(0, 40) : "";
  const lastName = (nameParts.join(" ") || lead.name).slice(0, 80);
  const record = {
    Last_Name: lastName,
    First_Name: firstName,
    Company: "Individual enquiry",
    Mobile: lead.phone,
    Description: buildLeadDescription(lead, utm),
  };

  const response = await fetch(`${token.apiDomain}/crm/v8/Leads`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [record] }),
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  const result = await response.json().catch(() => ({}));
  const firstResult = Array.isArray(result.data) ? result.data[0] : null;
  const created = firstResult?.code === "SUCCESS" || firstResult?.status === "success";
  if (!response.ok || !created) throw new Error("Zoho lead creation failed.");
  return "created";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return respond(res, 405, { success: false, code: "METHOD_NOT_ALLOWED" });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || !host) return respond(res, 403, { success: false, code: "INVALID_ORIGIN" });
  try {
    if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
      return respond(res, 403, { success: false, code: "INVALID_ORIGIN" });
    }
  } catch {
    return respond(res, 403, { success: false, code: "INVALID_ORIGIN" });
  }

  const contentType = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return respond(res, 415, { success: false, code: "JSON_REQUIRED" });
  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > 8192) return respond(res, 413, { success: false, code: "REQUEST_TOO_LARGE" });

  let body = req.body;
  if (Buffer.isBuffer(body)) body = body.toString("utf8");
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return respond(res, 400, { success: false, code: "INVALID_JSON" });
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return respond(res, 400, { success: false, code: "INVALID_BODY" });
  }

  if (cleanText(body.website, 120)) return respond(res, 202, { success: true });

  const lead = {
    name: cleanText(body.name, 80),
    phone: normalizeIndianPhone(body.phone),
    intent: cleanText(body.intent, 20),
    area: cleanText(body.area, 80),
    homeType: cleanText(body.homeType, 80),
    budget: cleanText(body.budget, 80),
    timeline: cleanText(body.timeline, 80),
  };
  if (lead.name.length < 2 || !lead.phone || !INTENTS.has(lead.intent)
      || !AREAS.has(lead.area) || !HOME_TYPES.has(lead.homeType)
      || !BUDGETS.has(lead.budget) || !TIMELINES.has(lead.timeline)
      || body.consent !== true) {
    return respond(res, 400, { success: false, code: "VALIDATION_FAILED" });
  }

  const utm = {};
  for (const key of UTM_KEYS) utm[key] = cleanText(body.utm?.[key], 80);

  try {
    const status = await createZohoLead(lead, utm);
    if (status === "not-configured") {
      return respond(res, 503, { success: false, code: "CRM_NOT_CONFIGURED" });
    }
    return respond(res, 201, { success: true });
  } catch {
    console.error("Lead capture could not save the enquiry to Zoho CRM.");
    return respond(res, 502, { success: false, code: "CRM_UNAVAILABLE" });
  }
};

module.exports.config = { api: { bodyParser: { sizeLimit: "8kb" } } };
