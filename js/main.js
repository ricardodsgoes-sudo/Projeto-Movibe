const WHATSAPP_URL =
  "https://wa.me/5562985991900?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Movibe%20Sports%20e%20quero%20saber%20mais%20sobre%20as%20solu%C3%A7%C3%B5es%20para%20o%20meu%20condom%C3%ADnio.";
const EMAIL = "contato@movibesports.com.br";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

function setupNavigation() {
  const toggle = document.querySelector(".mv-nav-toggle");
  const links = document.querySelector(".mv-nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    links.classList.toggle("is-open", !isOpen);
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      links.classList.remove("is-open");
    });
  });
}

function setupContactLinks() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.setAttribute("href", WHATSAPP_URL);
    if (!link.getAttribute("target")) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noreferrer");
    }
  });

  document.querySelectorAll("[data-email]").forEach((link) => {
    link.setAttribute("href", `mailto:${EMAIL}`);
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

function setupStickyHeader() {
  const header = document.querySelector(".mv-header");
  if (!header) return;

  const apply = () => {
    const trigger = 60;
    header.classList.toggle("is-stuck", window.scrollY > trigger);
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(() => {
        apply();
        ticking = false;
      });
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  apply();
}

function setupLenis() {
  if (prefersReducedMotion || !window.Lenis) return;

  const lenis = new window.Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 1.0,
    touchMultiplier: 1.2,
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}

function initMovibeSite() {
  setupNavigation();
  setupContactLinks();
  setupStickyHeader();
  setupLenis();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMovibeSite, { once: true });
} else {
  initMovibeSite();
}
