const FALLBACK_EMAIL = "Dakshitsolution1@gmail.com";

document.querySelector("#year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && typeof value === "string") el.textContent = value;
}

async function loadSiteContent() {
  try {
    const response = await fetch("data/site.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Content file unavailable");
    const site = await response.json();
    setText(".brand strong", (site.businessName || "Daksh IT Solution").split(" ")[0].toUpperCase());
    setText(".hero-lead", site.heroDescription);
    setText(".about-copy .large-copy", site.aboutLead);
    const aboutText = document.querySelector(".about-copy p:nth-of-type(2)");
    if (aboutText && site.aboutText) aboutText.textContent = site.aboutText;
    const location = document.querySelector(".contact-details div span b");
    if (location && site.location) location.textContent = site.location;
    const email = site.email || FALLBACK_EMAIL;
    const emailLink = document.querySelector('a[href^="mailto:"]');
    if (emailLink) { emailLink.href = `mailto:${email}`; emailLink.textContent = email; }
    const phone = String(site.phone || "9012443388").replace(/\D/g, "");
    const phoneLink = document.querySelector("#phoneLink");
    if (phoneLink) { phoneLink.href = `tel:${phone}`; phoneLink.textContent = `+${phone.length > 10 ? "" : "91"}${phone}`; }
    const whatsappLink = document.querySelector("#whatsappLink");
    if (whatsappLink) whatsappLink.href = `https://wa.me/${phone.length === 10 ? "91" : ""}${phone}`;
    const grid = document.querySelector("#serviceGrid");
    if (grid && Array.isArray(site.services)) {
      grid.replaceChildren(...site.services.map(service => {
        const article = document.createElement("article"); article.className = "service-card";
        const icon = document.createElement("div"); icon.className = "service-icon"; icon.textContent = service.icon || "•";
        const title = document.createElement("h3"); title.textContent = service.title || "IT Service";
        const desc = document.createElement("p"); desc.textContent = service.description || "Contact us to know more.";
        const link = document.createElement("a"); link.href = "#contact"; link.textContent = "Enquire →";
        article.append(icon, title, desc, link); return article;
      }));
    }
  } catch (error) {
    console.warn("Using built-in website content:", error);
  }
}
loadSiteContent();

document.querySelector("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Website enquiry - Daksh IT Solution");
  const body = encodeURIComponent(`Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\nRequirement: ${data.get("message")}`);
  window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
});
