// Safaris Engineering & Trading (safarisengineering.com) — Interactive Behavior

const DIVISIONS = {
  civil: {
    kicker: "Division 01 · Road & Civil Works",
    title: "Highways, Earthworks & Drainage Systems",
    description:
      "We engineer durable urban roads, feeder highways, culverts, and heavy civil foundations built to withstand high traffic loads and demanding terrain.",
    image: "assets/hero_infrastructure.jpg",
    imageAlt: "Newly paved multi-lane highway interchange",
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
    image: "assets/building_construction.jpg",
    imageAlt: "Structural engineers reviewing building blueprints on site",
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
    image: "assets/import_export.jpg",
    imageAlt: "International shipping container terminal and cargo cranes",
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
    image: "assets/advertising_media.jpg",
    imageAlt: "Modern illuminated outdoor urban digital billboard",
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

// Division Tabs
const divisionTabs = document.querySelectorAll(".division-tab");
const divImage = document.getElementById("div-image");
const divKicker = document.getElementById("div-kicker");
const divTitle = document.getElementById("div-title");
const divDesc = document.getElementById("div-desc");
const divScope = document.getElementById("div-scope");
const divStandard = document.getElementById("div-standard");
const divCtaBtn = document.getElementById("div-cta-btn");
const inquirySelect = document.getElementById("inq-division");

function selectDivision(key) {
  const data = DIVISIONS[key];
  if (!data) return;

  divisionTabs.forEach((tab) => {
    const active = tab.dataset.division === key;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  divImage.src = data.image;
  divImage.alt = data.imageAlt;
  divKicker.textContent = data.kicker;
  divTitle.textContent = data.title;
  divDesc.textContent = data.description;
  divScope.innerHTML = data.scope.map((item) => `<li>${item}</li>`).join("");
  divStandard.textContent = data.standard;
  divCtaBtn.dataset.targetDivision = data.selectValue;
}

divisionTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectDivision(tab.dataset.division));
});

function jumpToInquiry(divisionValue) {
  if (inquirySelect && divisionValue) {
    inquirySelect.value = divisionValue;
  }
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
  const nameField = document.getElementById("inq-name");
  if (nameField) {
    nameField.focus({ preventScroll: true });
  }
}

if (divCtaBtn) {
  divCtaBtn.addEventListener("click", () => jumpToInquiry(divCtaBtn.dataset.targetDivision));
}

document.querySelectorAll(".card-inquire-btn").forEach((btn) => {
  btn.addEventListener("click", () => jumpToInquiry(btn.dataset.inquireDivision));
});

// Footer division jump links
document.querySelectorAll("[data-jump-division]").forEach((link) => {
  link.addEventListener("click", () => {
    selectDivision(link.dataset.jumpDivision);
  });
});

// Portfolio Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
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
