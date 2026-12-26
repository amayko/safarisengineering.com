// Safaris Engineering & Trading (safarisengineering.com) — 3D Motion, UI/UX Screen & Palette Logic

const DIVISIONS = {
  civil: {
    kicker: "Division 01 · Road & Civil Works",
    title: "Highways, Earthworks & Drainage Systems",
    description:
      "We engineer durable urban roads, feeder highways, culverts, and heavy civil foundations built to withstand high traffic loads and demanding terrain.",
    image: "assets/civil_3d.jpg",
    imageAlt: "Playful 3D miniature diorama of curved asphalt road, road roller, excavator, and bridge",
    scope: [
      "Asphalt & Gravel Road Paving",
      "Earthmoving, Grading & Sub-Base",
      "Stormwater Drainage & Culverts",
      "Retaining Walls & Site Prep"
    ],
    standard: "Standard: Full PPE & Compaction QA",
    selectValue: "Road & Civil Works"
  },
  building: {
    kicker: "Division 02 · Building Construction",
    title: "Commercial, Residential & Industrial Structures",
    description:
      "From structural concrete frames to turnkey architectural finishing, our engineers deliver safe, code-compliant buildings on schedule and within budget.",
    image: "assets/building_3d.jpg",
    imageAlt: "Playful 3D miniature diorama of modern glass office tower, tower crane, and blueprints",
    scope: [
      "Reinforced Concrete Superstructures",
      "Commercial & Office Complexes",
      "MEP & Architectural Finishing",
      "Site Supervision & Structural QA"
    ],
    standard: "Standard: Structural Safety & Timely Handover",
    selectValue: "Building Construction"
  },
  trade: {
    kicker: "Division 03 · General Import & Export",
    title: "Global Procurement, Machinery & Freight Logistics",
    description:
      "Connecting international suppliers with local industry through dependable sourcing, customs coordination, industrial equipment import, and export trade.",
    image: "assets/trade_3d.jpg",
    imageAlt: "Playful 3D miniature diorama of cargo ship, shipping containers, trucks, and global Earth globe",
    scope: [
      "Construction Machinery & Spare Parts",
      "Industrial & Building Raw Materials",
      "Export Commodity Consolidation",
      "Customs & Door-to-Site Logistics"
    ],
    standard: "Standard: Verified Suppliers & Customs Compliance",
    selectValue: "General Import & Export"
  },
  advertising: {
    kicker: "Division 04 · Printing & Advertising",
    title: "Digital Printing, Billboards, 3D Signs & Branding",
    description:
      "Helping businesses stand out with commercial digital/offset printing, illuminated 3D signage, roadside billboards, vehicle wraps, and corporate stationery.",
    image: "assets/print_3d.jpg",
    imageAlt: "Playful 3D miniature diorama of large-format printing machine, billboard, and colorful brand swatches",
    scope: [
      "Digital, Offset & Large-Format Print",
      "Outdoor Billboards & 3D Lightboxes",
      "Vehicle Fleet Branding & Safety Signs",
      "Brochures, Stationery & Promo Gifts"
    ],
    standard: "Standard: High-Contrast Weatherproof Fabrication",
    selectValue: "Printing & Advertising"
  }
};

const PALETTES = {
  vibrant: { label: "Safaris Pop", themeColor: "#007A43" },
  sunburst: { label: "Adama Sunburst", themeColor: "#0F766E" },
  cmyk: { label: "Print & Media CMYK", themeColor: "#0284C7" },
  terracotta: { label: "Terracotta Horizon", themeColor: "#C2410C" }
};

const UIUX_SIDEBAR_MEDIA = {
  "print-studio": { img: "assets/print_3d.jpg", caption: "3D Print & Signage Diorama" },
  "project-tracker": { img: "assets/civil_3d.jpg", caption: "3D Civil & Construction View" },
  "color-palettes": { img: "assets/hero_3d.jpg", caption: "3D All-Division Color World" }
};

const prefersReducedMotion =
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Scroll Progress, Sticky Header & Hero Parallax
const siteHeader = document.getElementById("site-header");
const scrollProgress = document.getElementById("scroll-progress");
const heroParallaxImg = document.getElementById("hero-parallax-img");
let scrollTicking = false;

function updateScrollVisuals() {
  const y = window.scrollY || window.pageYOffset || 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, y / maxScroll));

  if (scrollProgress) {
    scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
  }
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", y > 24);
  }
  if (heroParallaxImg && !prefersReducedMotion && window.innerWidth >= 960) {
    const shift = Math.min(14, Math.max(0, y * 0.035));
    heroParallaxImg.style.setProperty("--hero-parallax", `${shift.toFixed(1)}px`);
  } else if (heroParallaxImg) {
    heroParallaxImg.style.setProperty("--hero-parallax", "0px");
  }
  scrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollVisuals);
      scrollTicking = true;
    }
  },
  { passive: true }
);
updateScrollVisuals();

// Subtle 3D Pointer Tilt on Hero Frame (Desktop pointer devices)
const heroTiltCard = document.getElementById("hero-tilt-card");
if (heroTiltCard && !prefersReducedMotion) {
  heroTiltCard.addEventListener("mousemove", (e) => {
    if (window.innerWidth < 960) return;
    const rect = heroTiltCard.getBoundingClientRect();
    const xRel = (e.clientX - rect.left) / rect.width - 0.5;
    const yRel = (e.clientY - rect.top) / rect.height - 0.5;
    heroTiltCard.style.transform = `perspective(1000px) rotateX(${(-yRel * 4.5).toFixed(2)}deg) rotateY(${(xRel * 5.5).toFixed(2)}deg)`;
  });
  heroTiltCard.addEventListener("mouseleave", () => {
    heroTiltCard.style.transform = "";
  });
}

// Active Nav Scroll-Spy
const navLinks = document.querySelectorAll(".nav-link[data-section]");
const spySections = Array.from(document.querySelectorAll("main section[id]"));

if ("IntersectionObserver" in window && navLinks.length && spySections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.section === id);
        });
      });
    },
    { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
  );
  spySections.forEach((sec) => {
    if (sec.id !== "top") sectionObserver.observe(sec);
  });
}

// Scroll Reveal Choreography
const revealEls = document.querySelectorAll("[data-reveal]");

function showElement(el) {
  const delay = el.dataset.delay ? `${el.dataset.delay}ms` : "0ms";
  el.style.setProperty("--reveal-delay", delay);
  el.classList.add("is-visible");
}

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach(showElement);
} else {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          showElement(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
  );

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      showElement(el);
    } else {
      revealObserver.observe(el);
    }
  });
}

// Mobile Navigation Drawer
const menuBtn = document.getElementById("mobile-menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

if (menuBtn && mobileDrawer) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".mobile-nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Vibrant Color Palette Switcher (synced across Hero Bar & UI/UX Screen)
const paletteButtons = document.querySelectorAll("[data-palette-choice]");
const activePaletteLabel = document.getElementById("uiux-active-palette-label");
const metaThemeColor = document.getElementById("meta-theme-color");

function applyPalette(key) {
  const info = PALETTES[key];
  if (!info) return;
  document.documentElement.dataset.palette = key;
  try {
    localStorage.setItem("safaris_palette", key);
  } catch (e) {}

  paletteButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.paletteChoice === key);
  });
  if (activePaletteLabel) {
    activePaletteLabel.textContent = `Palette: ${info.label}`;
  }
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", info.themeColor);
  }
}

paletteButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyPalette(btn.dataset.paletteChoice));
});
applyPalette(document.documentElement.dataset.palette || "vibrant");

// Interactive UI/UX Screen Controls
const uiuxNavBtns = document.querySelectorAll(".uiux-nav-btn");
const uiuxViews = document.querySelectorAll(".uiux-view");
const uiuxSidebarImg = document.getElementById("uiux-sidebar-img");
const uiuxSidebarCaption = document.getElementById("uiux-sidebar-caption");

uiuxNavBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const screen = btn.dataset.screen;
    uiuxNavBtns.forEach((b) => b.classList.toggle("active", b === btn));
    uiuxViews.forEach((v) => v.classList.toggle("active", v.id === `view-${screen}`));

    const media = UIUX_SIDEBAR_MEDIA[screen];
    if (media && uiuxSidebarImg && uiuxSidebarCaption) {
      uiuxSidebarImg.src = media.img;
      uiuxSidebarCaption.textContent = media.caption;
    }
  });
});

// Print & Ad Studio Spec Configurator inside UI/UX Screen
const specProductChips = document.querySelectorAll("#spec-product-chips .ui-chip");
const specFinishChips = document.querySelectorAll("#spec-finish-chips .ui-chip");
const specPreviewProduct = document.getElementById("spec-preview-product");
const specPreviewSize = document.getElementById("spec-preview-size");
const specPreviewFinish = document.getElementById("spec-preview-finish");
const applySpecBtn = document.getElementById("apply-spec-to-form");

let selectedSpecProduct = "Outdoor Billboard";
let selectedSpecSize = "6 × 3 m Galvanized Frame";
let selectedSpecFinish = "Weatherproof UV Ink";

specProductChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    specProductChips.forEach((c) => c.classList.toggle("active", c === chip));
    selectedSpecProduct = chip.dataset.product;
    selectedSpecSize = chip.dataset.size;
    if (specPreviewProduct) specPreviewProduct.textContent = selectedSpecProduct;
    if (specPreviewSize) specPreviewSize.textContent = `Format: ${selectedSpecSize}`;
  });
});

specFinishChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    specFinishChips.forEach((c) => c.classList.toggle("active", c === chip));
    selectedSpecFinish = chip.dataset.finish;
    if (specPreviewFinish) specPreviewFinish.textContent = selectedSpecFinish;
  });
});

// Project Tracker Chips inside UI/UX Screen
const trackerChips = document.querySelectorAll("#tracker-filter-chips .ui-chip");
const milestoneCards = document.querySelectorAll(".milestone-card");
trackerChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const f = chip.dataset.track;
    trackerChips.forEach((c) => c.classList.toggle("active", c === chip));
    milestoneCards.forEach((card) => {
      card.style.display = f === "all" || card.dataset.trackCat === f ? "flex" : "none";
    });
  });
});

// Division Tabs with Sliding Indicator & Cross-Fade
const tabsContainer = document.getElementById("division-tabs");
const tabIndicator = document.getElementById("division-tab-indicator");
const divisionTabs = Array.from(document.querySelectorAll(".division-tab"));
const divisionPanel = document.getElementById("division-panel");
const divImage = document.getElementById("div-image");
const divKicker = document.getElementById("div-kicker");
const divTitle = document.getElementById("div-title");
const divDesc = document.getElementById("div-desc");
const divScope = document.getElementById("div-scope");
const divStandard = document.getElementById("div-standard");
const divCtaBtn = document.getElementById("div-cta-btn");
const inquirySelect = document.getElementById("inq-division");
const divisionFieldWrap = document.getElementById("division-field-wrap");
const scopeTextarea = document.getElementById("inq-scope");

let activeDivisionKey = "civil";

function syncTabIndicator(targetTab) {
  if (!tabsContainer || !tabIndicator || !targetTab) return;
  tabsContainer.classList.add("has-indicator");
  tabIndicator.style.width = `${targetTab.offsetWidth}px`;
  tabIndicator.style.height = `${targetTab.offsetHeight}px`;
  tabIndicator.style.transform = `translate3d(${targetTab.offsetLeft}px, ${targetTab.offsetTop}px, 0)`;
}

function selectDivision(key, animate = true) {
  const data = DIVISIONS[key];
  if (!data) return;

  const changed = key !== activeDivisionKey;
  activeDivisionKey = key;

  let activeTabEl = null;
  divisionTabs.forEach((tab) => {
    const active = tab.dataset.division === key;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
    if (active) activeTabEl = tab;
  });

  if (activeTabEl) syncTabIndicator(activeTabEl);

  divImage.src = data.image;
  divImage.alt = data.imageAlt;
  divKicker.textContent = data.kicker;
  divTitle.textContent = data.title;
  divDesc.textContent = data.description;
  divScope.innerHTML = data.scope.map((item) => `<li>${item}</li>`).join("");
  divStandard.textContent = data.standard;
  divCtaBtn.dataset.targetDivision = data.selectValue;

  if (animate && changed && divisionPanel && !prefersReducedMotion) {
    divisionPanel.classList.remove("is-switching");
    void divisionPanel.offsetWidth;
    divisionPanel.classList.add("is-switching");
  }
}

divisionTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectDivision(tab.dataset.division, true));
  tab.addEventListener("keydown", (e) => {
    let nextIdx = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (index + 1) % divisionTabs.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (index - 1 + divisionTabs.length) % divisionTabs.length;
    if (e.key === "Home") nextIdx = 0;
    if (e.key === "End") nextIdx = divisionTabs.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      divisionTabs[nextIdx].focus();
      selectDivision(divisionTabs[nextIdx].dataset.division, true);
    }
  });
});

window.requestAnimationFrame(() => {
  const currentActive = divisionTabs.find((t) => t.classList.contains("active"));
  if (currentActive) syncTabIndicator(currentActive);
});

if ("ResizeObserver" in window && tabsContainer) {
  new ResizeObserver(() => {
    const currentActive = divisionTabs.find((t) => t.classList.contains("active"));
    if (currentActive) syncTabIndicator(currentActive);
  }).observe(tabsContainer);
} else {
  window.addEventListener("resize", () => {
    const currentActive = divisionTabs.find((t) => t.classList.contains("active"));
    if (currentActive) syncTabIndicator(currentActive);
  });
}

function jumpToInquiry(divisionValue, prefillScopeText = "") {
  if (inquirySelect && divisionValue) {
    inquirySelect.value = divisionValue;
    if (divisionFieldWrap && !prefersReducedMotion) {
      divisionFieldWrap.classList.remove("field-highlighted");
      void divisionFieldWrap.offsetWidth;
      divisionFieldWrap.classList.add("field-highlighted");
    }
  }
  if (scopeTextarea && prefillScopeText) {
    scopeTextarea.value = prefillScopeText;
  }
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }
  const nameField = document.getElementById("inq-name");
  if (nameField) nameField.focus({ preventScroll: true });
}

if (applySpecBtn) {
  applySpecBtn.addEventListener("click", () => {
    const specSummary = `Print & Advertising Quote Request: ${selectedSpecProduct} (${selectedSpecSize}), Finish: ${selectedSpecFinish}.`;
    jumpToInquiry("Printing & Advertising", specSummary);
  });
}

if (divCtaBtn) {
  divCtaBtn.addEventListener("click", () => jumpToInquiry(divCtaBtn.dataset.targetDivision));
}

document.querySelectorAll(".card-inquire-btn").forEach((btn) => {
  btn.addEventListener("click", () => jumpToInquiry(btn.dataset.inquireDivision));
});

document.querySelectorAll("[data-jump-division]").forEach((link) => {
  link.addEventListener("click", () => selectDivision(link.dataset.jumpDivision, true));
});

// Portfolio Filter with Kinetic Re-Entry
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    let staggerIndex = 0;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
      card.classList.remove("card-entering");
      if (show && !prefersReducedMotion) {
        void card.offsetWidth;
        card.style.animationDelay = `${staggerIndex * 65}ms`;
        card.classList.add("card-entering");
        staggerIndex += 1;
      }
    });
  });
});

// Inquiry Form Validation, Direct Email Draft & Summary Brief
const inquiryForm = document.getElementById("inquiry-form");
const formError = document.getElementById("form-error");
const formSuccess = document.getElementById("form-success");
const successSummary = document.getElementById("success-summary");
const mailtoBriefBtn = document.getElementById("mailto-brief-btn");
const copyBriefBtn = document.getElementById("copy-brief-btn");
const resetFormBtn = document.getElementById("reset-form-btn");

let lastBriefText = "";

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inq-name").value.trim();
    const company = document.getElementById("inq-company").value.trim() || "Individual / Private";
    const contact = document.getElementById("inq-contact").value.trim();
    const division = document.getElementById("inq-division").value;
    const scope = document.getElementById("inq-scope").value.trim();

    if (!name || !contact || !scope) {
      formError.textContent = "Please fill in your name, contact detail, and project scope before submitting.";
      formError.classList.remove("visible");
      void formError.offsetWidth;
      formError.classList.add("visible");
      return;
    }

    formError.classList.remove("visible");
    const refId = `SET-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    lastBriefText = [
      `Portal: https://safarisengineering.com`,
      `Inquiry Ref: ${refId}`,
      `Name: ${name}`,
      `Organization: ${company}`,
      `Contact: ${contact}`,
      `Division: ${division}`,
      `Scope: ${scope}`
    ].join("\n");

    if (mailtoBriefBtn) {
      const subject = encodeURIComponent(`[safarisengineering.com RFQ ${refId}] ${division} — ${company}`);
      const body = encodeURIComponent(lastBriefText);
      mailtoBriefBtn.href = `mailto:safarisering@gmail.com?subject=${subject}&body=${body}`;
    }

    successSummary.textContent = `Reference ${refId} prepared for ${name} (${division}). Send directly to safarisering@gmail.com below or copy the brief text for WhatsApp/phone follow-up.`;
    inquiryForm.style.display = "none";
    formSuccess.classList.add("visible");
  });
}

if (copyBriefBtn) {
  copyBriefBtn.addEventListener("click", () => {
    if (navigator.clipboard && lastBriefText) {
      navigator.clipboard.writeText(lastBriefText).catch(() => {});
    }
    const prev = copyBriefBtn.textContent;
    copyBriefBtn.textContent = "Brief Copied!";
    setTimeout(() => {
      copyBriefBtn.textContent = prev;
    }, 1200);
  });
}

if (resetFormBtn) {
  resetFormBtn.addEventListener("click", () => {
    inquiryForm.reset();
    inquiryForm.style.display = "";
    formSuccess.classList.remove("visible");
  });
}
