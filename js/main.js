const phone = "917249454413";

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

function getCampaignAttribution() {
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(campaignKeys
    .map((key) => [key, (params.get(key) || "").replace(/[\r\n]+/g, " ").trim().slice(0, 80)])
    .filter(([, value]) => value));
}

function campaignReference(attribution = getCampaignAttribution()) {
  const values = Object.entries(attribution);
  return values.length
    ? `\n\nCampaign reference: ${values.map(([key, value]) => `${key.replace("utm_", "")}=${value}`).join(" | ")}`
    : "";
}

function trackCampaignEvent(eventName, source, channel = "whatsapp") {
  window.dataLayer = window.dataLayer || [];
  const eventData = {
    event: eventName,
    interaction_source: source,
    ...getCampaignAttribution(),
  };
  if (channel) eventData.contact_channel = channel;
  window.dataLayer.push(eventData);
}

function openWhatsApp(message, source = "website") {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message + campaignReference())}`;
  trackCampaignEvent("whatsapp_enquiry_opened", source);
  window.open(url, "_blank", "noopener,noreferrer");
}

const discoveryForm = document.querySelector("#discovery-form");
const emailEnquiry = document.querySelector("#email-enquiry");

function buildLeadMessage(data) {
  const name = String(data.get("name") || "").trim();
  const intent = String(data.get("intent") || "buy").toLowerCase();
  const area = String(data.get("area") || "");
  const homeType = String(data.get("homeType") || "property").toLowerCase();
  const budget = String(data.get("budget") || "");
  const timeline = String(data.get("timeline") || "");
  return `Hello YourSpace Realty, my name is ${name}. I’m looking to ${intent} a ${homeType} in ${area}. My budget range is ${budget}, and my preferred timeline is ${timeline}. Please suggest suitable options and the next steps.`;
}

function updateEmailFallback() {
  if (!discoveryForm || !emailEnquiry) return;
  const data = new FormData(discoveryForm);
  const subject = "Property enquiry for YourSpace Realty";
  const body = `${buildLeadMessage(data)}${campaignReference()}\n\nThank you.`;
  emailEnquiry.href = `mailto:yourspacerealty1819@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

discoveryForm?.addEventListener("change", updateEmailFallback);
discoveryForm?.addEventListener("input", updateEmailFallback);
updateEmailFallback();

discoveryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(discoveryForm);
  openWhatsApp(buildLeadMessage(data), "hero_form");
});

document.querySelectorAll("[data-enquiry]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const location = card.dataset.enquiry;
    openWhatsApp(`Hello YourSpace Realty, I’d like to explore ${location}. Please get in touch about available options.`, "area_card");
  });
});

const listingFilters = document.querySelectorAll("[data-filter]");
const propertyCards = document.querySelectorAll(".property-card[data-locality]");
listingFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selected = filter.dataset.filter;
    listingFilters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    propertyCards.forEach((card) => {
      const matches = selected === "all"
        || (selected === "new" ? card.dataset.category === "new" : card.dataset.locality === selected);
      card.hidden = !matches;
    });
  });
});

document.querySelectorAll("[data-property-enquiry]").forEach((button) => {
  button.addEventListener("click", () => {
    openWhatsApp(`Hello YourSpace Realty, I’m interested in this listing: ${button.dataset.propertyEnquiry}. Please confirm current availability and details.`, "property_card");
  });
});

document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
  const attribution = getCampaignAttribution();
  const url = new URL(link.href);
  const draft = url.searchParams.get("text") || "Hello YourSpace Realty, I’d like to talk about a property.";
  if (Object.keys(attribution).length && !draft.includes("Campaign reference:")) {
    url.searchParams.set("text", `${draft}${campaignReference(attribution)}`);
    link.href = url.toString();
  }
  link.addEventListener("click", () => trackCampaignEvent("whatsapp_enquiry_opened", "direct_contact"));
});

trackCampaignEvent("property_page_view", "site_visit", null);

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
    siteNav.classList.remove("is-open");
  });
});

document.querySelector("#year")?.replaceChildren(String(new Date().getFullYear()));
