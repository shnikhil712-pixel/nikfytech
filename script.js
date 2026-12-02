document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");
const CONTACT_EMAIL = "capcut712nik@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const soundToggle = document.querySelector(".sound-toggle");
const soundLabel = document.querySelector(".sound-label");
const toast = document.querySelector("#toast");
let toastTimer;
let audioContext;
let soundEnabled = localStorage.getItem("nikfytech-sound") !== "off";

function updateSoundControl() {
  soundToggle.setAttribute("aria-pressed", String(soundEnabled));
  soundToggle.setAttribute("aria-label", soundEnabled ? "Sound on — turn click sounds off" : "Sound off — turn click sounds on");
  soundLabel.textContent = soundEnabled ? "Sound on" : "Sound off";
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playSound(type = "click") {
  if (!soundEnabled) return;
  const context = getAudioContext();
  if (!context) return;

  const sounds = {
    click: [520, 680, 0.055],
    nav: [420, 590, 0.045],
    primary: [660, 880, 0.065],
    success: [660, 990, 0.075],
    close: [390, 280, 0.045],
    on: [540, 810, 0.06],
    off: [420, 260, 0.045]
  };
  const [startFrequency, endFrequency, volume] = sounds[type] || sounds.click;
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(startFrequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + 0.075);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.12);
}

function showToast(message) {
  toast.querySelector("span").textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2400);
}

updateSoundControl();

soundToggle.addEventListener("click", () => {
  if (soundEnabled) playSound("off");
  soundEnabled = !soundEnabled;
  localStorage.setItem("nikfytech-sound", soundEnabled ? "on" : "off");
  updateSoundControl();
  if (soundEnabled) playSound("on");
  showToast(soundEnabled ? "Click sounds are on" : "Click sounds are off");
});

document.addEventListener("click", (event) => {
  const control = event.target.closest("button, a[href], summary");
  if (!control || control === soundToggle || control.disabled) return;
  const type = control.dataset.sound || (control.classList.contains("button-primary") ? "primary" : control.tagName === "A" ? "nav" : "click");
  playSound(type);
});

function closeMenu() {
  mobileMenu.classList.remove("open");
  mobileMenu.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeMenu();
    playSound("close");
  } else {
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
    playSound("click");
  }
});

mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (mobileMenu.classList.contains("open") && !event.target.closest(".site-header")) closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 940) closeMenu();
});

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 20);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const navLinks = [...document.querySelectorAll(".desktop-nav a")];
const trackedSections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    });
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
  trackedSections.forEach((section) => sectionObserver.observe(section));
}

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    document.querySelectorAll(".faq-item").forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const projects = {
  forma: {
    category: "Architecture · Web design concept",
    title: "Forma Studio",
    description: "A quiet, editorial website direction for an architecture practice. Large typography, warm neutrals, and structured imagery put the studio's work at the center while keeping the experience effortless on every screen.",
    tags: ["Art direction", "UI/UX design", "Responsive website"]
  },
  bloom: {
    category: "E-commerce · Development concept",
    title: "Bloom & Co.",
    description: "A warm and characterful online store concept for a plant and lifestyle brand. The direction pairs expressive typography with clear product discovery and a streamlined path from browsing to checkout.",
    tags: ["E-commerce", "Visual design", "Conversion focus"]
  },
  northstar: {
    category: "SaaS · Product website concept",
    title: "Northstar",
    description: "A focused product website direction for a modern workspace platform. A dark visual system, clear messaging, and detailed interface previews help communicate a complex product without overwhelming the visitor.",
    tags: ["SaaS website", "Product storytelling", "Development"]
  }
};

const projectDialog = document.querySelector("#project-dialog");
const dialogCategory = document.querySelector("#dialog-category");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTags = document.querySelector("#dialog-tags");
const dialogCta = document.querySelector("#dialog-cta");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogTags.replaceChildren(...project.tags.map((tag) => {
      const element = document.createElement("span");
      element.textContent = tag;
      return element;
    }));
    projectDialog.showModal();
    document.body.classList.add("dialog-open");
    playSound("click");
  });
});

function closeProjectDialog() {
  projectDialog.close();
  playSound("close");
}

projectDialog.querySelector(".dialog-close").addEventListener("click", closeProjectDialog);
dialogCta.addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
projectDialog.addEventListener("click", (event) => {
  if (event.target !== projectDialog) return;
  const bounds = projectDialog.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) closeProjectDialog();
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const inquiryResult = document.querySelector("#inquiry-result");
const inquiryTitle = document.querySelector("#inquiry-title");
const inquiryDescription = document.querySelector("#inquiry-description");
const sendInquiry = document.querySelector("#send-inquiry");
const copyInquiry = document.querySelector("#copy-inquiry");
const submitButton = contactForm.querySelector('button[type="submit"]');
const submitLabel = submitButton.querySelector("span");
let currentBrief = "";
let isSending = false;

function setFormStatus(message, isError = false) {
  formStatus.textContent = message;
  formStatus.classList.toggle("error", isError);
  formStatus.classList.add("visible");
}

function showGmailFallback(title = "Your brief is ready to send.", description = "Automatic delivery is unavailable right now. Open Gmail to send your inquiry directly, or copy the brief for later.") {
  inquiryTitle.textContent = title;
  inquiryDescription.textContent = description;
  inquiryResult.hidden = false;
  inquiryResult.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "nearest" });
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSending) return;

  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const business = String(data.get("business") || "").trim();
  const service = String(data.get("service") || "").trim();
  const budget = String(data.get("budget") || "Not specified").trim();
  const message = String(data.get("message") || "").trim();
  const subject = `Website inquiry${business ? ` — ${business}` : ` — ${name}`}`;

  currentBrief = [
    "Hello Nikhil,",
    "",
    "I'd like to discuss a website project with NikfyTech.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${business || "Not specified"}`,
    `Service: ${service}`,
    `Budget: ${budget}`,
    "",
    "Project details:",
    message,
    "",
    "Thank you!"
  ].join("\n");

  const gmailParams = new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL, su: subject, body: currentBrief });
  sendInquiry.href = `https://mail.google.com/mail/?${gmailParams.toString()}`;
  inquiryResult.hidden = true;
  isSending = true;
  submitButton.disabled = true;
  submitButton.classList.add("is-loading");
  submitLabel.textContent = "Sending…";
  setFormStatus("Sending your project inquiry to NikfyTech…");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const payload = Object.fromEntries(data.entries());
    payload._replyto = email;
    payload._subject = subject;
    payload._template = "table";

    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    let result = {};
    try {
      result = await response.json();
    } catch {
      result = {};
    }

    if (!response.ok || result.success === false || result.success === "false") {
      throw new Error("Email delivery failed");
    }

    if (/confirm|activat/i.test(result.message || "")) {
      showGmailFallback(
        "One-time Gmail activation needed.",
        `Check ${CONTACT_EMAIL} for the FormSubmit activation email. You can also use Open Gmail to send this inquiry now.`
      );
      setFormStatus(`Please activate the form from the email sent to ${CONTACT_EMAIL}.`, true);
      playSound("close");
      return;
    }

    contactForm.reset();
    setFormStatus(`Thank you — your inquiry has been sent to ${CONTACT_EMAIL}. Nikhil will get back to you personally.`);
    showToast("Your inquiry has been sent");
    playSound("success");
  } catch {
    showGmailFallback();
    setFormStatus("Automatic email delivery is unavailable. Use Open Gmail below to send your inquiry directly.", true);
    playSound("close");
  } finally {
    clearTimeout(timeout);
    isSending = false;
    submitButton.disabled = false;
    submitButton.classList.remove("is-loading");
    submitLabel.textContent = "Send inquiry";
  }
});

contactForm.addEventListener("input", () => {
  if (isSending) return;
  inquiryResult.hidden = true;
  formStatus.textContent = "";
  formStatus.classList.remove("visible", "error");
});

copyInquiry.addEventListener("click", async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(currentBrief);
    } else {
      const helper = document.createElement("textarea");
      helper.value = currentBrief;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    showToast("Project brief copied to clipboard");
    playSound("success");
  } catch {
    showToast("Select and copy the brief from your email app");
  }
});

if (finePointer.matches && !reducedMotion.matches) {
  document.querySelectorAll(".button").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
      const y = (event.clientY - bounds.top - bounds.height / 2) * 0.16;
      button.style.transform = `translate(${x}px, ${y - 2}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

const hero = document.querySelector(".hero");
const heroGlow = document.querySelector(".hero-glow");
if (finePointer.matches && !reducedMotion.matches) {
  hero.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 24;
    const y = (event.clientY / window.innerHeight - 0.5) * 24;
    heroGlow.style.transform = `translate(${x}px, ${y}px)`;
  });
  hero.addEventListener("pointerleave", () => {
    heroGlow.style.transform = "";
  });
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
