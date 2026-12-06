const phone = "917249454413";

function openWhatsApp(message) {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

const discoveryForm = document.querySelector("#discovery-form");
const emailEnquiry = document.querySelector("#email-enquiry");

function updateEmailFallback() {
  if (!discoveryForm || !emailEnquiry) return;
  const data = new FormData(discoveryForm);
  const subject = "Property enquiry for YourSpace Realty";
  const body = `Hello YourSpace Realty,\n\nI’m looking to ${String(data.get("intent")).toLowerCase()} a ${String(data.get("homeType")).toLowerCase()} in ${data.get("city")}. Please get in touch about my options.\n\nThank you.`;
  emailEnquiry.href = `mailto:yourspacerealty1819@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

discoveryForm?.addEventListener("change", updateEmailFallback);
updateEmailFallback();

discoveryForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(discoveryForm);
  const message = `Hello YourSpace Realty, I’m looking to ${String(data.get("intent")).toLowerCase()} a ${String(data.get("homeType")).toLowerCase()} in ${data.get("city")}. I’d like to know more about my options.`;
  openWhatsApp(message);
});

document.querySelectorAll("[data-enquiry]").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const location = card.dataset.enquiry;
    openWhatsApp(`Hello YourSpace Realty, I’d like to explore ${location}. Please get in touch about available options.`);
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
    openWhatsApp(`Hello YourSpace Realty, I’m interested in this listing: ${button.dataset.propertyEnquiry}. Please confirm current availability and details.`);
  });
});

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
