// Add your real business email below before publishing.
const BUSINESS_EMAIL = "Dakshitsolution1@gmail.com";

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

document.querySelector("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (BUSINESS_EMAIL === "YOUR_EMAIL@example.com") {
    alert("Please add your business email in script.js before using the enquiry form.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Website enquiry - Daksh IT Solution");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\nRequirement: ${data.get("message")}`
  );
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
});
