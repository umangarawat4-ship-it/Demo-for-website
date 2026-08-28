/* ============================================================
   CUSTOMIZE CONTACT LINKS HERE
   Replace [BRACKETS] with real details before publishing.
   The same values also appear in index.html so the page
   still reads correctly if JavaScript is turned off.
   ============================================================ */

const SITE = {
  name: "Buddha Driving Center",
  location: "Latikoili, Surkhet, Nepal",
  phone: "[PHONE NUMBER]",
  whatsapp: "[NUMBER IF AVAILABLE]",
  email: "[EMAIL IF AVAILABLE]",
  // Replace with the Google Maps share URL for the exact place.
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Latikoili%2C%20Surkhet%2C%20Nepal",
};

function isPlaceholder(value) {
  return !value || /\[[^\]]+\]/.test(value);
}

function digits(value) {
  return String(value).replace(/[^\d+]/g, "");
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function callNow() {
  if (isPlaceholder(SITE.phone)) {
    scrollToId("contact");
    showNotice("Add a real phone number in script.js and index.html first.");
    return;
  }
  window.location.href = "tel:" + SITE.phone;
}

function getDirections() {
  window.open(SITE.mapsUrl, "_blank", "noopener,noreferrer");
}

function enquire(courseValue) {
  const select = document.getElementById("course");
  if (select && courseValue) {
    select.value = courseValue;
  }
  scrollToId("enquire");
}

function messageWhatsApp(prefill) {
  if (isPlaceholder(SITE.whatsapp)) {
    showNotice("Add a real WhatsApp number in script.js first.");
    return;
  }
  const number = digits(SITE.whatsapp).replace(/^\+/, "");
  const url = prefill
    ? "https://wa.me/" + number + "?text=" + encodeURIComponent(prefill)
    : "https://wa.me/" + number;
  window.open(url, "_blank", "noopener,noreferrer");
}

function emailNow() {
  if (isPlaceholder(SITE.email)) {
    showNotice("Add a real email address in script.js and index.html first.");
    return;
  }
  window.location.href = "mailto:" + SITE.email;
}

function showNotice(text) {
  const el = document.getElementById("form-notice");
  if (!el) return;
  el.textContent = text;
  el.classList.remove("hidden");
}

function setupMenu() {
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("mobile-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function setupForm() {
  const form = document.getElementById("enquiry-form");
  const success = document.getElementById("enquiry-success");
  if (!form || !success) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    // FORM BACKEND: later, send these fields to Formspree, Google Forms,
    // email, or WhatsApp instead of only showing them on the page.
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const course = String(data.get("course") || "").trim();
    const message = String(data.get("message") || "").trim();

    document.getElementById("out-name").textContent = name;
    document.getElementById("out-phone").textContent = phone;
    document.getElementById("out-course").textContent = course;
    document.getElementById("out-message").textContent = message || "—";

    form.classList.add("hidden");
    success.classList.remove("hidden");
    showNotice(
      "This demo does not send messages yet. Connect the form to Formspree, Google Forms, email, or WhatsApp.",
    );

    const waBtn = document.getElementById("send-whatsapp");
    waBtn.onclick = function () {
      const text =
        "Enquiry for " +
        SITE.name +
        "\nName: " +
        name +
        "\nPhone: " +
        phone +
        "\nCourse: " +
        course +
        "\nMessage: " +
        message;
      messageWhatsApp(text);
    };
  });

  document.getElementById("edit-enquiry")?.addEventListener("click", function () {
    success.classList.add("hidden");
    form.classList.remove("hidden");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setupMenu();
  setupForm();

  document.querySelectorAll("[data-action='call']").forEach(function (el) {
    el.addEventListener("click", callNow);
  });
  document.querySelectorAll("[data-action='directions']").forEach(function (el) {
    el.addEventListener("click", getDirections);
  });
  document.querySelectorAll("[data-action='enquire']").forEach(function (el) {
    el.addEventListener("click", function () {
      enquire(el.getAttribute("data-course") || "");
    });
  });
  document.querySelectorAll("[data-action='whatsapp']").forEach(function (el) {
    el.addEventListener("click", function () {
      messageWhatsApp();
    });
  });
  document.querySelectorAll("[data-action='email']").forEach(function (el) {
    el.addEventListener("click", emailNow);
  });
});
