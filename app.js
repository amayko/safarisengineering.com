// Safaris Engineering & Trading (safarisengineering.com) — 3-Column Workspace Controller

const QUEUE_ITEMS = [
  {
    id: "overview-3d",
    ref: "#SET-01",
    category: "overview",
    filterMatch: ["all"],
    dotClass: "",
    title: "Safaris All-in-One 3D Showcase",
    time: "Overview",
    summary: "Four integrated divisions: Civil, Buildings, Import/Export & Print Studio",
    pill: "Turnkey Ready",
    pillClass: "",
    avatar: "HQ",
    divisionName: "Safaris Engineering & Trading · Head Office",
    sectorTag: "4 Core Divisions",
    standard: "Standard: Single-Source Turnkey Delivery",
    selectDivision: "Multi-Division Package",
    img3d: "assets/hero_3d.jpg",
    imgPhoto: "assets/hero_infrastructure.jpg",
    caption3d: "Playful 3D Ecosystem · Roads, Tower, Global Cargo & Outdoor Billboard",
    captionPhoto: "Field Execution · Highway Interchange & Infrastructure Delivery",
    description:
      "Based in Adama (Abagada Bedatu), Safaris Engineering & Trading delivers turnkey road & civil works, modern commercial construction, global machinery & materials import/export, and in-house printing & advertising.",
    scope: [
      "Road & Civil Infrastructure",
      "Commercial Building Construction",
      "Global Import & Export Supply",
      "Printing, Signage & Billboards"
    ]
  },
  {
    id: "civil-arterial",
    ref: "#SET-02",
    category: "civil",
    filterMatch: ["all", "civil"],
    dotClass: "",
    title: "Urban Arterial Road & Highway Paving",
    time: "Div 01",
    summary: "Sub-base stabilization, asphalt wearing course, curbs & markings",
    pill: "Active · QA",
    pillClass: "",
    avatar: "RD",
    divisionName: "Division 01 · Road & Civil Works",
    sectorTag: "Infrastructure",
    standard: "Standard: Full PPE & Density Compaction QA",
    selectDivision: "Road & Civil Works",
    img3d: "assets/civil_3d.jpg",
    imgPhoto: "assets/hero_infrastructure.jpg",
    caption3d: "Playful 3D Diorama · Asphalt Paver, Excavator, Drainage Bridge",
    captionPhoto: "Field Project · Multi-Lane Asphalt Highway Corridor",
    description:
      "We engineer durable urban arterial roads, regional feeder highways, concrete curbs, and precision road markings built to sustain heavy commercial freight traffic.",
    scope: [
      "Asphalt & Gravel Road Paving",
      "Sub-Base Stabilization & Grading",
      "Thermoplastic Road Markings",
      "Concrete Curbs & Pedestrian Paths"
    ]
  },
  {
    id: "civil-drainage",
    ref: "#SET-03",
    category: "civil",
    filterMatch: ["all", "civil"],
    dotClass: "teal",
    title: "Earthworks, Culverts & Site Drainage",
    time: "Div 01",
    summary: "Box culverts, retaining walls, trenching & bulk earthmoving",
    pill: "Civil Works",
    pillClass: "",
    avatar: "CW",
    divisionName: "Division 01 · Civil Earthworks",
    sectorTag: "Civil & Grading",
    standard: "Standard: Hydrology & Slope Stability Specs",
    selectDivision: "Road & Civil Works",
    img3d: "assets/civil_3d.jpg",
    imgPhoto: "assets/hero_infrastructure.jpg",
    caption3d: "Playful 3D Diorama · Trench Excavation, Pipes & Stone Arch Bridge",
    captionPhoto: "Field Execution · Regional Bridge & Stormwater Systems",
    description:
      "Complete heavy civil earthworks, reinforced stormwater box culverts, stone masonry retaining walls, and industrial site clearing across Ethiopia.",
    scope: [
      "Bulk Cut-and-Fill Earthworks",
      "Stormwater Drainage & Culverts",
      "Retaining Walls & Slope Protection",
      "Industrial Plot Grading & Compaction"
    ]
  },
  {
    id: "building-tower",
    ref: "#SET-04",
    category: "building",
    filterMatch: ["all", "building"],
    dotClass: "cerulean",
    title: "Multi-Story Commercial & Office Complex",
    time: "Div 02",
    summary: "Reinforced concrete superstructure, curtain glazing & MEP fit-out",
    pill: "Structures",
    pillClass: "blue",
    avatar: "BD",
    divisionName: "Division 02 · Building Construction",
    sectorTag: "Commercial Build",
    standard: "Standard: Structural QA & Code Compliance",
    selectDivision: "Building Construction",
    img3d: "assets/building_3d.jpg",
    imgPhoto: "assets/building_construction.jpg",
    caption3d: "Playful 3D Diorama · Modern Tower, Crane & Rolled Blueprints",
    captionPhoto: "Field Team · Structural Engineers Reviewing Site Blueprints",
    description:
      "End-to-end structural concrete construction, architectural glazing facades, mechanical-electrical-plumbing (MEP) systems, and high-grade interior finishes.",
    scope: [
      "Reinforced Concrete Superstructures",
      "Architectural Curtain-Wall Facades",
      "Complete MEP Coordination",
      "Turnkey Corporate Office Fit-Out"
    ]
  },
  {
    id: "building-industrial",
    ref: "#SET-05",
    category: "building",
    filterMatch: ["all", "building"],
    dotClass: "amber",
    title: "Industrial Warehouses & Facility Build",
    time: "Div 02",
    summary: "High-bay steel warehouses, slabs, perimeter walls & safety zones",
    pill: "Turnkey",
    pillClass: "amber",
    avatar: "IN",
    divisionName: "Division 02 · Industrial Construction",
    sectorTag: "Industrial Build",
    standard: "Standard: Heavy Floor Load & Fire Safety QA",
    selectDivision: "Building Construction",
    img3d: "assets/building_3d.jpg",
    imgPhoto: "assets/building_construction.jpg",
    caption3d: "Playful 3D Diorama · Framed Levels, Scaffolding & Site Cranes",
    captionPhoto: "Site Delivery · Commercial Structure & Safety Supervision",
    description:
      "Durable industrial storage hubs, factory bays, perimeter fencing, heavy-duty reinforced floor slabs, and office annexes built on fixed schedules.",
    scope: [
      "High-Bay Warehouse Structures",
      "Laser-Leveled Heavy Floor Slabs",
      "Perimeter Security Walls & Gates",
      "Mandatory PPE Site Safety Program"
    ]
  },
  {
    id: "trade-equipment",
    ref: "#SET-06",
    category: "trade",
    filterMatch: ["all", "trade"],
    dotClass: "teal",
    title: "Machinery Import & Industrial Supply",
    time: "Div 03",
    summary: "Direct sourcing of heavy earthmoving equipment, steel & spare parts",
    pill: "Global Trade",
    pillClass: "blue",
    avatar: "TR",
    divisionName: "Division 03 · General Import & Export",
    sectorTag: "Import Supply",
    standard: "Standard: Factory-Verified Global Sourcing",
    selectDivision: "General Import & Export",
    img3d: "assets/trade_3d.jpg",
    imgPhoto: "assets/import_export.jpg",
    caption3d: "Playful 3D Diorama · Cargo Vessel, Containers & Global Trade Routes",
    captionPhoto: "Port Operations · International Container Terminal & Cranes",
    description:
      "Direct international procurement of construction excavators, compactors, spare parts, reinforcement steel, and commercial finishing hardware without middleman delays.",
    scope: [
      "Construction Machinery & Spares",
      "Rebar, Cement & Building Materials",
      "Factory Quality Pre-Inspection",
      "Direct Contractor Material Delivery"
    ]
  },
  {
    id: "trade-logistics",
    ref: "#SET-07",
    category: "trade",
    filterMatch: ["all", "trade"],
    dotClass: "",
    title: "Export Consolidation & Port Customs",
    time: "Div 03",
    summary: "Door-to-site sea/inland freight forwarding & export documentation",
    pill: "Cleared",
    pillClass: "",
    avatar: "EX",
    divisionName: "Division 03 · Freight & Export",
    sectorTag: "Customs & Export",
    standard: "Standard: Full Customs & Incoterm Compliance",
    selectDivision: "General Import & Export",
    img3d: "assets/trade_3d.jpg",
    imgPhoto: "assets/import_export.jpg",
    caption3d: "Playful 3D Diorama · Warehouse Hub, Trucks & Global Cargo",
    captionPhoto: "Freight Logistics · Port Handling & Multimodal Dispatch",
    description:
      "Coordinated freight forwarding, Djibouti-corridor customs clearance, and agricultural/industrial commodity export consolidation.",
    scope: [
      "Port Customs Documentation & Clearance",
      "Multimodal Sea & Inland Haulage",
      "Export Commodity Consolidation",
      "Bonded Warehouse Coordination"
    ]
  },
  {
    id: "print-signage",
    ref: "#SET-08",
    category: "advertising",
    filterMatch: ["all", "advertising"],
    dotClass: "amber",
    title: "Outdoor Billboards & Illuminated 3D Signs",
    time: "Div 04",
    summary: "Highway billboards, backlit lightboxes, LED shop fascia & pylons",
    pill: "Signage",
    pillClass: "amber",
    avatar: "AD",
    divisionName: "Division 04 · Outdoor Advertising",
    sectorTag: "Billboards & Signs",
    standard: "Standard: Wind-Load Engineering & UV Ink",
    selectDivision: "Printing & Advertising",
    img3d: "assets/print_3d.jpg",
    imgPhoto: "assets/advertising_media.jpg",
    caption3d: "Playful 3D Diorama · Roadside Billboard, Fascia Signage & Spotlights",
    captionPhoto: "Outdoor Visibility · Illuminated Digital Urban Billboard",
    description:
      "Design, fabrication, and installation of roadside advertising billboards, backlit lightboxes, illuminated 3D channel-letter shop fascia signs, and construction site hoarding boards.",
    scope: [
      "Roadside Steel Billboards & Hoarding",
      "Illuminated 3D Channel Letter Signs",
      "Backlit Shopfronts & Totem Pylons",
      "Full Structural Mounting & Lighting"
    ]
  },
  {
    id: "print-branding",
    ref: "#SET-09",
    category: "advertising",
    filterMatch: ["all", "advertising"],
    dotClass: "cerulean",
    title: "Commercial Printing, Cards & Fleet Wraps",
    time: "Div 04",
    summary: "300 DPI business cards, offset brochures, banners & vehicle livery",
    pill: "Print Studio",
    pillClass: "blue",
    avatar: "PR",
    divisionName: "Division 04 · Safaris Printing & Advertising",
    sectorTag: "Print & Press",
    standard: "Standard: 300 DPI Offset & Wide-Format Press",
    selectDivision: "Printing & Advertising",
    img3d: "assets/branding_3d.jpg",
    imgPhoto: "assets/fleet_branding.jpg",
    caption3d: "Playful 3D Studio · Stacked Business Cards, Swatches, Brochures & Fleet Van",
    captionPhoto: "Branded Identity · Corporate Fleet Vehicle Decal & Packaging Design",
    description:
      "In-house Safaris Printing & Advertising studio producing 90x54mm business cards, A4 letterheads, corporate brochures, wide-format vinyl banners, vehicle fleet livery, and branded PPE/merchandise.",
    scope: [
      "Business Cards, Letterheads & Envelopes",
      "Wide-Format Flex & Vinyl Banners",
      "Commercial Fleet Vehicle Branding",
      "Corporate Catalogs, Folders & Merch"
    ]
  }
];

const PALETTE_NAMES = {
  vibrant: "Safaris Pop",
  sunburst: "Sunburst",
  cmyk: "Print CMYK",
  terracotta: "Terracotta"
};

let activeId = "overview-3d";
let activeFilter = "all";
let searchQuery = "";
let visualMode = "3d";

const queueListEl = document.getElementById("queue-list");
const queueCountLabel = document.getElementById("queue-count-label");
const searchInput = document.getElementById("queue-search");
const filterPills = document.querySelectorAll(".filter-pill");
const sidebarNavBtns = document.querySelectorAll(".nav-item[data-nav-filter]");

const detailMainScroll = document.getElementById("detail-main-scroll");
const detailTitle = document.getElementById("detail-title");
const detailStatusPill = document.getElementById("detail-status-pill");
const detailHeroImg = document.getElementById("detail-hero-img");
const detailImgCaption = document.getElementById("detail-img-caption");
const detailRefBadge = document.getElementById("detail-ref-badge");
const detailAvatar = document.getElementById("detail-avatar");
const detailDivisionName = document.getElementById("detail-division-name");
const detailStandardText = document.getElementById("detail-standard-text");
const detailSectorTag = document.getElementById("detail-sector-tag");
const detailDescription = document.getElementById("detail-description");
const detailScopeGrid = document.getElementById("detail-scope-grid");

const mode3dBtn = document.getElementById("mode-3d-btn");
const modePhotoBtn = document.getElementById("mode-photo-btn");
const navPhotoBtn = document.getElementById("nav-btn-photo-mode");
const jumpQuoteBtn = document.getElementById("jump-quote-btn");
const navQuoteBtn = document.getElementById("nav-btn-focus-quote");

const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileBackQueue = document.getElementById("mobile-back-queue");
const brandHomeBtn = document.getElementById("brand-home-btn");

function closeMobileSidebar() {
  if (sidebar) sidebar.classList.remove("open");
  if (sidebarBackdrop) sidebarBackdrop.classList.remove("open");
  if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
}

if (brandHomeBtn) {
  brandHomeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (searchInput) {
      searchInput.value = "";
      searchQuery = "";
    }
    setFilter("all", "overview-3d");
    closeMobileSidebar();
  });
}

if (mobileMenuBtn && sidebar && sidebarBackdrop) {
  mobileMenuBtn.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    sidebarBackdrop.classList.toggle("open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);
}

if (mobileBackQueue) {
  mobileBackQueue.addEventListener("click", () => {
    document.querySelector(".queue-pane")?.scrollIntoView({ behavior: "smooth" });
  });
}

function getFilteredItems() {
  return QUEUE_ITEMS.filter((item) => {
    const matchesFilter =
      activeFilter === "all" ||
      item.category === activeFilter ||
      (Array.isArray(item.filterMatch) && item.filterMatch.includes(activeFilter));
    if (!matchesFilter) return false;
    if (!searchQuery) return true;
    const hay = `${item.title} ${item.summary} ${item.divisionName} ${item.scope.join(" ")}`.toLowerCase();
    return hay.includes(searchQuery);
  });
}

function renderQueue() {
  const items = getFilteredItems();
  if (queueCountLabel) {
    queueCountLabel.textContent = `${items.length} active`;
  }

  if (!items.length) {
    queueListEl.innerHTML =
      '<div style="padding: 20px; text-align: center; color: var(--muted); font-size: 0.84rem;">No matching services found. Try clearing your search.</div>';
    return;
  }

  queueListEl.innerHTML = items
    .map(
      (item, idx) => `
      <button type="button" class="queue-card ${item.id === activeId ? "active" : ""}" data-item-id="${item.id}" style="animation-delay: ${Math.min(idx * 35, 210)}ms">
        <div class="qc-top">
          <div class="qc-title-wrap">
            <span class="status-dot ${item.dotClass}"></span>
            <span class="qc-title">${item.title}</span>
          </div>
          <span class="qc-time">${item.time}</span>
        </div>
        <p class="qc-summary">${item.summary}</p>
        <div class="qc-bottom">
          <div class="qc-meta-left">
            <span class="pill-tag ${item.pillClass}">&bull; ${item.pill}</span>
            <span class="qc-ref">${item.ref}</span>
          </div>
          <span class="qc-avatar">${item.avatar}</span>
        </div>
      </button>`
    )
    .join("");

  queueListEl.querySelectorAll(".queue-card").forEach((card) => {
    card.addEventListener("click", () => {
      selectItem(card.dataset.itemId);
      if (window.innerWidth <= 900) {
        document.getElementById("detail-pane")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function updateDetailVisual() {
  const item = QUEUE_ITEMS.find((x) => x.id === activeId) || QUEUE_ITEMS[0];
  if (!item) return;

  if (mode3dBtn) mode3dBtn.classList.toggle("active", visualMode === "3d");
  if (modePhotoBtn) modePhotoBtn.classList.toggle("active", visualMode === "photo");
  if (navPhotoBtn) navPhotoBtn.classList.toggle("active", visualMode === "photo");

  detailHeroImg.src = visualMode === "3d" ? item.img3d : item.imgPhoto;
  detailHeroImg.alt = item.title;
  detailImgCaption.textContent = visualMode === "3d" ? item.caption3d : item.captionPhoto;
}

function selectItem(id, syncSelect = true) {
  const item = QUEUE_ITEMS.find((x) => x.id === id);
  if (!item) return;
  activeId = id;

  detailTitle.textContent = item.title;
  detailStatusPill.textContent = `• ${item.pill}`;
  detailStatusPill.className = `pill-tag ${item.pillClass}`;
  detailRefBadge.textContent = `REF ${item.ref}`;
  detailAvatar.textContent = item.avatar;
  detailDivisionName.textContent = item.divisionName;
  detailStandardText.textContent = item.standard;
  detailSectorTag.textContent = item.sectorTag;
  detailDescription.textContent = item.description;
  detailScopeGrid.innerHTML = item.scope.map((s) => `<div class="scope-pill-item">${s}</div>`).join("");

  updateDetailVisual();

  if (syncSelect) {
    const sel = document.getElementById("inq-division");
    if (sel) sel.value = item.selectDivision;
  }

  detailMainScroll.classList.remove("detail-animated");
  void detailMainScroll.offsetWidth;
  detailMainScroll.classList.add("detail-animated");

  renderQueue();
}

function setFilter(filterKey, preferredItemId = null) {
  activeFilter = filterKey;
  filterPills.forEach((p) => p.classList.toggle("active", p.dataset.filter === filterKey));
  sidebarNavBtns.forEach((b) => b.classList.toggle("active", b.dataset.navFilter === filterKey));

  const visible = getFilteredItems();
  if (preferredItemId && visible.some((i) => i.id === preferredItemId)) {
    selectItem(preferredItemId);
  } else if (visible.length && !visible.some((i) => i.id === activeId)) {
    selectItem(visible[0].id);
  } else {
    renderQueue();
  }
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => setFilter(pill.dataset.filter));
});

sidebarNavBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.navFilter, btn.dataset.navItem);
    closeMobileSidebar();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderQueue();
  });
}

if (mode3dBtn) mode3dBtn.addEventListener("click", () => { visualMode = "3d"; updateDetailVisual(); });
if (modePhotoBtn) modePhotoBtn.addEventListener("click", () => { visualMode = "photo"; updateDetailVisual(); });
if (navPhotoBtn) {
  navPhotoBtn.addEventListener("click", () => {
    visualMode = visualMode === "3d" ? "photo" : "3d";
    updateDetailVisual();
    closeMobileSidebar();
  });
}

function focusComposer() {
  const formEl = document.getElementById("inquiry-form");
  if (formEl) formEl.scrollIntoView({ behavior: "smooth", block: "center" });
  const nameEl = document.getElementById("inq-name");
  if (nameEl) nameEl.focus({ preventScroll: true });
}

if (jumpQuoteBtn) jumpQuoteBtn.addEventListener("click", focusComposer);
if (navQuoteBtn) {
  navQuoteBtn.addEventListener("click", () => {
    closeMobileSidebar();
    focusComposer();
  });
}

// Saved Quote Spec Templates (rightmost rail)
document.querySelectorAll(".saved-answer-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const sel = document.getElementById("inq-division");
    const scope = document.getElementById("inq-scope");
    if (sel && btn.dataset.tplDiv) sel.value = btn.dataset.tplDiv;
    if (scope && btn.dataset.tplText) scope.value = btn.dataset.tplText;
    focusComposer();
  });
});

// Vibrant Color Palette Switcher (synced across Sidebar & Saved Rail)
const paletteBtns = document.querySelectorAll("[data-palette-choice]");
const railPaletteName = document.getElementById("rail-palette-name");

function applyPalette(key) {
  if (!PALETTE_NAMES[key]) return;
  document.documentElement.dataset.palette = key;
  try {
    localStorage.setItem("safaris_palette", key);
  } catch (e) {}
  paletteBtns.forEach((b) => b.classList.toggle("active", b.dataset.paletteChoice === key));
  if (railPaletteName) railPaletteName.textContent = PALETTE_NAMES[key];
}

paletteBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyPalette(btn.dataset.paletteChoice));
});
applyPalette(document.documentElement.dataset.palette || "vibrant");

// Proposal Composer Submission
const inquiryForm = document.getElementById("inquiry-form");
const formError = document.getElementById("form-error");
const formSuccess = document.getElementById("form-success");
const successSummary = document.getElementById("success-summary");
const mailtoBriefBtn = document.getElementById("mailto-brief-btn");
const waBriefBtn = document.getElementById("wa-brief-btn");
const copyBriefBtn = document.getElementById("copy-brief-btn");
const resetFormBtn = document.getElementById("reset-form-btn");
let lastBriefText = "";

if (inquiryForm) {
  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inq-name").value.trim();
    const contact = document.getElementById("inq-contact").value.trim();
    const company = document.getElementById("inq-company").value.trim() || "Individual / Private";
    const division = document.getElementById("inq-division").value;
    const scope = document.getElementById("inq-scope").value.trim();

    if (!name || !contact || !scope) {
      formError.textContent = "Please enter your name, phone or email, and project scope.";
      formError.style.display = "block";
      return;
    }

    formError.style.display = "none";
    const refId = `SET-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    lastBriefText = [
      `Portal: https://safarisengineering.com`,
      `Ref: ${refId}`,
      `Name: ${name}`,
      `Organization: ${company}`,
      `Contact: ${contact}`,
      `Division: ${division}`,
      `Scope: ${scope}`
    ].join("\n");

    if (mailtoBriefBtn) {
      const subject = encodeURIComponent(`[safarisengineering.com ${refId}] ${division} — ${company}`);
      const body = encodeURIComponent(lastBriefText);
      mailtoBriefBtn.href = `mailto:safarisering@gmail.com?subject=${subject}&body=${body}`;
    }

    if (waBriefBtn) {
      waBriefBtn.href = `https://wa.me/251954567474?text=${encodeURIComponent(lastBriefText)}`;
    }

    successSummary.textContent = `Prepared ${refId} for ${name} (${division}). Send via Email, WhatsApp, or copy below.`;
    formSuccess.classList.add("visible");
  });
}

if (copyBriefBtn) {
  copyBriefBtn.addEventListener("click", () => {
    if (navigator.clipboard && lastBriefText) navigator.clipboard.writeText(lastBriefText).catch(() => {});
    const prev = copyBriefBtn.textContent;
    copyBriefBtn.textContent = "Copied!";
    setTimeout(() => { copyBriefBtn.textContent = prev; }, 1200);
  });
}

if (resetFormBtn) {
  resetFormBtn.addEventListener("click", () => {
    inquiryForm.reset();
    formSuccess.classList.remove("visible");
  });
}

// Initial Render
selectItem("overview-3d", false);
