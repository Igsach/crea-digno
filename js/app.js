/* =========================================================
   CREA DIAGNOSTICS — Interactive Controllers & State (Demo)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  initDrawer();
  initAccordions();
  initHeroSearch();
  initHome();
  initTestsPage();
  initTestDetailPage();
  initPricingPage();
  initBookingCartPage();
  initHomeCollectionPage();
  initPatientPortal();
  initReportDownloadPage();
  initArticlesPage();
  initAdminDashboard();
  initSimpleForms();
});

function curPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}

function waUrl(msg) {
  return `https://wa.me/${LAB_CONFIG.whatsapp}?text=${encodeURIComponent(msg || "Hello Crea Diagnostics, I would like to book a diagnostic test or home sample collection.")}`;
}

/* ---------- Local Demo State Helpers ---------- */
function getCatalogue() {
  const custom = JSON.parse(localStorage.getItem("cd_custom_tests") || "[]");
  return [...custom, ...DEFAULT_TESTS];
}

function getCart() {
  return JSON.parse(localStorage.getItem("cd_cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cd_cart", JSON.stringify(cart));
  updateCartBadges();
}

function updateCartBadges() {
  const count = getCart().length;
  document.querySelectorAll(".js-cart-count").forEach(el => { el.textContent = count; });
}

function addToCart(testId) {
  const t = getCatalogue().find(x => x.id === testId);
  if (!t) return;
  const cart = getCart();
  if (!cart.some(x => x.id === testId)) {
    cart.push({ id: t.id, name: t.name, category: t.category, price: t.price });
    saveCart(cart);
    showToast(`Added "${t.name}" to your Demo Booking Cart.`);
  } else {
    showToast(`"${t.name}" is already in your Demo Booking Cart.`);
  }
}

function addPackageToCart(pkgId) {
  const p = PACKAGES.find(x => x.id === pkgId);
  if (!p) return;
  const cart = getCart();
  if (!cart.some(x => x.id === pkgId)) {
    cart.push({ id: p.id, name: p.name, category: "Health Package", price: p.price });
    saveCart(cart);
    showToast(`Added "${p.name}" to your Demo Booking Cart.`);
  } else {
    showToast(`"${p.name}" is already in your cart.`);
  }
}

function removeFromCart(id) {
  saveCart(getCart().filter(x => x.id !== id));
  if (typeof renderCartView === "function") renderCartView();
  if (typeof renderHomeCollectionSummary === "function") renderHomeCollectionSummary();
}

function showToast(msg) {
  let toast = document.getElementById("cd-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cd-toast";
    toast.style.cssText = "position:fixed;bottom:84px;left:50%;transform:translateX(-50%);background:#15345B;color:#fff;padding:12px 20px;border-radius:10px;font-size:0.88rem;font-weight:600;z-index:2000;box-shadow:0 12px 28px rgba(0,0,0,0.2);transition:0.25s;";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  clearTimeout(window._cdToastTimer);
  window._cdToastTimer = setTimeout(() => { toast.style.opacity = "0"; }, 2600);
}

function getBookings() {
  const saved = JSON.parse(localStorage.getItem("cd_bookings") || "[]");
  if (saved.length) return saved;
  const defaults = [
    { id: "CD-BK-301", patient: "Aarav Kulkarni (Demo)", phone: "9876543210", mode: "Home Collection", area: "Baner, Pune", date: "2026-12-04", time: "07:00 AM – 08:30 AM", tests: "CBC, Thyroid Profile", total: 900, status: "Pending Collection" },
    { id: "CD-BK-302", patient: "Sneha Deshmukh (Demo)", phone: "9876500112", mode: "Lab Visit", area: "Shivajinagar Lab", date: "2026-12-03", time: "09:00 AM – 10:30 AM", tests: "Full Body Preventive Checkup", total: 2499, status: "Completed" },
    { id: "CD-BK-303", patient: "Rohan Patil (Demo)", phone: "9876500119", mode: "Home Collection", area: "Kothrud, Pune", date: "2026-12-05", time: "06:30 AM – 08:00 AM", tests: "Lipid Profile, Diabetes Screening", total: 1080, status: "Pending Collection" }
  ];
  localStorage.setItem("cd_bookings", JSON.stringify(defaults));
  return defaults;
}

function saveBookings(list) {
  localStorage.setItem("cd_bookings", JSON.stringify(list));
}

const LAB_ICONS = {
  phone: `<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  fileText: `<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>`,
  flask: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>`,
  menu: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  chevronDown: `<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  message: `<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
};

/* ---------- Header & Footer Shell ---------- */
function renderShell() {
  const p = curPage();
  const act = (f) => (p === f ? "active" : "");

  const hm = document.getElementById("header-mount");
  if (hm) {
    const mqGroup = `
      <span class="top-bar-marquee-group">
        <span class="top-bar-marquee-item"><span class="top-badge">Demo Lab Portal</span></span>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <span class="top-bar-marquee-item">${LAB_CONFIG.hours}</span>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <a class="top-bar-marquee-item" href="tel:${LAB_CONFIG.whatsapp}">${LAB_ICONS.phone} ${LAB_CONFIG.phone}</a>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
        <a class="top-bar-marquee-item" href="report-download.html">${LAB_ICONS.fileText} Download Report</a>
        <span class="top-bar-marquee-sep" aria-hidden="true"></span>
      </span>
    `;
    hm.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="top-badge">Demo Lab Portal</span>
            <span>${LAB_CONFIG.hours}</span>
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;">
            <a href="tel:${LAB_CONFIG.whatsapp}" class="icon-inline">${LAB_ICONS.phone} ${LAB_CONFIG.phone}</a>
            <a href="report-download.html" class="icon-inline">${LAB_ICONS.fileText} Download Report</a>
          </div>
        </div>
        <div class="top-bar-marquee" aria-label="Laboratory hours and quick links">
          <div class="top-bar-marquee-track">
            ${mqGroup}
            <span aria-hidden="true">${mqGroup}</span>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container nav-wrap">
          <a href="index.html" class="brand">
            <div class="brand-mark">CD</div>
            <div>
              <div class="brand-title">Crea Diagnostics</div>
              <div class="brand-sub">Pathology &amp; Testing Lab</div>
            </div>
          </a>

          <nav aria-label="Main Navigation">
            <ul class="nav-menu">
              <li><a href="index.html" class="nav-link ${act('index.html')}">Home</a></li>
              <li>
                <a href="tests.html" class="nav-link ${['tests.html','test-detail.html','categories.html','packages.html','pricing.html'].includes(p)?'active':''}">Tests &amp; Packages ${LAB_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="tests.html">All Diagnostic Tests</a>
                  <a href="categories.html">Test Categories</a>
                  <a href="packages.html">Health Packages</a>
                  <a href="pricing.html">Test Pricing Table</a>
                </div>
              </li>
              <li><a href="home-collection.html" class="nav-link ${act('home-collection.html')}">Home Collection</a></li>
              <li>
                <a href="patient-portal.html" class="nav-link ${['patient-portal.html','report-download.html'].includes(p)?'active':''}">Reports &amp; Portal ${LAB_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="patient-portal.html">Patient Portal (Demo)</a>
                  <a href="report-download.html">Quick Report Download</a>
                  <a href="admin.html">Lab Admin Dashboard (Demo)</a>
                </div>
              </li>
              <li>
                <a href="about.html" class="nav-link ${['about.html','locations.html','quality.html','articles.html','faqs.html'].includes(p)?'active':''}">Laboratory ${LAB_ICONS.chevronDown}</a>
                <div class="nav-drop">
                  <a href="about.html">About the Laboratory</a>
                  <a href="quality.html">Quality &amp; Equipment</a>
                  <a href="locations.html">Lab Locations</a>
                  <a href="articles.html">Health Articles</a>
                  <a href="faqs.html">FAQs</a>
                </div>
              </li>
              <li><a href="contact.html" class="nav-link ${act('contact.html')}">Contact</a></li>
            </ul>
          </nav>

          <div class="nav-actions">
            <a href="booking-cart.html" class="cart-pill-btn" aria-label="Test Booking Cart">
              ${LAB_ICONS.flask} Cart <span class="cart-count js-cart-count">0</span>
            </a>
            <a href="home-collection.html" class="btn btn-primary btn-sm hide-md">Book Test</a>
            <button type="button" class="hamburger" id="open-drawer" aria-label="Open menu">${LAB_ICONS.menu}</button>
          </div>
        </div>
      </header>

      <div class="drawer" id="mobile-drawer" aria-hidden="true">
        <div class="drawer-bg" data-close-drawer></div>
        <div class="drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="color:var(--navy);font-size:1.08rem;">Crea Diagnostics</strong>
            <button type="button" data-close-drawer style="border:none;background:none;font-size:1.6rem;cursor:pointer;">&times;</button>
          </div>
          <div class="drawer-links">
            <a href="index.html" class="${act('index.html')}">Home</a>
            <a href="about.html" class="${act('about.html')}">About the Laboratory</a>
            <a href="tests.html" class="${act('tests.html')}">Diagnostic Tests</a>
            <a href="categories.html" class="${act('categories.html')}">Test Categories</a>
            <a href="packages.html" class="${act('packages.html')}">Health Packages</a>
            <a href="pricing.html" class="${act('pricing.html')}">Test Pricing</a>
            <a href="home-collection.html" class="${act('home-collection.html')}">Home Sample Collection</a>
            <a href="booking-cart.html" class="${act('booking-cart.html')}">Booking Cart (<span class="js-cart-count">0</span>)</a>
            <a href="patient-portal.html" class="${act('patient-portal.html')}">Patient Portal (Demo)</a>
            <a href="report-download.html" class="${act('report-download.html')}">Report Download</a>
            <a href="locations.html" class="${act('locations.html')}">Lab Locations</a>
            <a href="quality.html" class="${act('quality.html')}">Quality &amp; Equipment</a>
            <a href="articles.html" class="${act('articles.html')}">Health Articles</a>
            <a href="faqs.html" class="${act('faqs.html')}">FAQs</a>
            <a href="admin.html" class="${act('admin.html')}">Admin Dashboard (Demo)</a>
            <a href="contact.html" class="${act('contact.html')}">Contact Us</a>
          </div>
        </div>
      </div>
    `;
  }

  const fm = document.getElementById("footer-mount");
  if (fm) {
    fm.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <div class="brand" style="margin-bottom:14px;">
                <div class="brand-mark">CD</div>
                <div>
                  <div class="brand-title" style="color:#fff;">Crea Diagnostics</div>
                  <div class="brand-sub" style="color:#67E8F9;">Pathology &amp; Testing Lab</div>
                </div>
              </div>
              <p style="font-size:0.88rem;margin-bottom:12px;">
                Fictional modern pathology and diagnostic laboratory demonstration platform built for clear test discovery, home collection scheduling, and digital report access.
              </p>
              <p style="font-size:0.83rem;color:#94A3B8;">${LAB_CONFIG.hqAddress}</p>
            </div>

            <div class="footer-col">
              <h4>Diagnostic Services</h4>
              <ul class="footer-links">
                <li><a href="tests.html">Diagnostic Test Catalogue</a></li>
                <li><a href="categories.html">Test Categories</a></li>
                <li><a href="packages.html">Health Packages</a></li>
                <li><a href="pricing.html">Sample Test Pricing</a></li>
                <li><a href="home-collection.html">Home Sample Collection</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Patient &amp; Lab Links</h4>
              <ul class="footer-links">
                <li><a href="patient-portal.html">Patient Portal (Demo)</a></li>
                <li><a href="report-download.html">Report Download UI</a></li>
                <li><a href="locations.html">Lab Locations</a></li>
                <li><a href="quality.html">Quality &amp; Equipment</a></li>
                <li><a href="admin.html">Admin Dashboard (Demo)</a></li>
                <li><a href="disclaimer.html">Demo &amp; Privacy Disclaimer</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Support &amp; Helpline</h4>
              <div style="font-size:0.88rem;display:flex;flex-direction:column;gap:8px;">
                <div><strong>Helpline:</strong> <a href="tel:${LAB_CONFIG.whatsapp}">${LAB_CONFIG.phone}</a></div>
                <div><strong>Email:</strong> ${LAB_CONFIG.email}</div>
                <div><strong>Hours:</strong> ${LAB_CONFIG.hours}</div>
                <div style="margin-top:8px;">
                  <a href="${waUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-cyan btn-sm">WhatsApp Lab Support</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 Crea Diagnostics — Fictional Portfolio Demo. Simulated bookings, prices &amp; mock reports only.</span>
            <div style="display:flex;gap:16px;">
              <a href="disclaimer.html">Disclaimer</a>
              <a href="admin.html">Admin Demo</a>
              <a href="contact.html">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      <a href="${waUrl()}" target="_blank" rel="noopener noreferrer" class="wa-float" aria-label="WhatsApp Support">${LAB_ICONS.message} WhatsApp</a>

      <div class="mobile-sticky">
        <a href="booking-cart.html" class="btn btn-outline btn-sm" style="flex:1;">${LAB_ICONS.flask} Cart (<span class="js-cart-count">0</span>)</a>
        <a href="home-collection.html" class="btn btn-primary btn-sm" style="flex:1.4;">Home Collection</a>
      </div>
    `;
  }
  updateCartBadges();
}

function initDrawer() {
  const d = document.getElementById("mobile-drawer");
  const btn = document.getElementById("open-drawer");
  if (!d || !btn) return;
  btn.addEventListener("click", () => d.classList.add("open"));
  d.querySelectorAll("[data-close-drawer]").forEach(el => el.addEventListener("click", () => d.classList.remove("open")));
}

function initAccordions(root = document) {
  root.querySelectorAll(".acc-btn").forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => btn.closest(".acc-item").classList.toggle("open"));
  });
}

function initHeroSearch() {
  const form = document.getElementById("hero-search-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("hero-search-input").value.trim();
    location.href = `tests.html${q ? "?q=" + encodeURIComponent(q) : ""}`;
  });
}

/* ---------- Card Templates ---------- */
function testCardHTML(t) {
  return `
    <article class="card">
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="pill pill-cyan">${t.category}</span>
          <strong style="color:var(--royal);font-size:1.1rem;">₹${t.price} <small style="font-size:0.7rem;color:var(--muted);font-weight:500;">(Demo)</small></strong>
        </div>
        <h3 style="font-size:1.06rem;margin-bottom:8px;"><a href="test-detail.html?id=${t.id}">${t.name}</a></h3>
        <p style="font-size:0.88rem;color:var(--muted);flex:1;margin-bottom:12px;">${t.desc}</p>
        <div style="font-size:0.79rem;color:var(--navy);background:var(--light-blue);padding:8px 10px;border-radius:8px;margin-bottom:14px;">
          <div><strong>Sample:</strong> ${t.sampleType}</div>
          <div><strong>Report Time:</strong> ${t.tat}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="addToCart('${t.id}')">+ Add to Cart</button>
          <a href="test-detail.html?id=${t.id}" class="btn btn-outline btn-sm">Details</a>
        </div>
      </div>
    </article>
  `;
}

/* ---------- 1. Home Page ---------- */
function initHome() {
  const catGrid = document.getElementById("home-categories");
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(c => `
      <article class="card"><div class="card-body">
        <span class="pill pill-blue" style="align-self:flex-start;margin-bottom:10px;">Category</span>
        <h3 style="font-size:1.05rem;margin-bottom:6px;">${c.name}</h3>
        <p style="font-size:0.86rem;color:var(--muted);flex:1;margin-bottom:14px;">${c.desc}</p>
        <a href="tests.html?cat=${encodeURIComponent(c.name)}" style="font-weight:700;color:var(--royal);font-size:0.85rem;">Browse Tests &rarr;</a>
      </div></article>
    `).join("");
  }

  const popGrid = document.getElementById("home-popular-tests");
  if (popGrid) {
    popGrid.innerHTML = getCatalogue().filter(t => t.popular).slice(0, 6).map(testCardHTML).join("");
  }

  const pkgGrid = document.getElementById("home-packages");
  if (pkgGrid) {
    pkgGrid.innerHTML = PACKAGES.slice(0, 3).map(p => `
      <article class="card"><div class="card-body">
        <span class="pill pill-cyan" style="align-self:flex-start;margin-bottom:8px;">${p.testsCount}</span>
        <h3 style="font-size:1.12rem;margin-bottom:6px;">${p.name}</h3>
        <div style="font-size:1.45rem;font-weight:800;color:var(--royal);margin:8px 0;">₹${p.price} <small style="font-size:0.75rem;color:var(--muted);font-weight:500;">(Sample Demo)</small></div>
        <p style="font-size:0.88rem;color:var(--muted);flex:1;margin-bottom:16px;">${p.includes}</p>
        <button type="button" class="btn btn-navy btn-sm" onclick="addPackageToCart('${p.id}')">+ Add Package to Cart</button>
      </div></article>
    `).join("");
  }

  const eqGrid = document.getElementById("home-equipment");
  if (eqGrid) {
    eqGrid.innerHTML = EQUIPMENT.slice(0, 3).map(e => `
      <article class="card"><div class="card-body">
        <span class="pill pill-blue" style="align-self:flex-start;margin-bottom:8px;">Lab Systems</span>
        <h3 style="font-size:1.06rem;margin-bottom:6px;">${e.name}</h3>
        <p style="font-size:0.88rem;color:var(--muted);">${e.desc}</p>
      </div></article>
    `).join("");
  }

  const locGrid = document.getElementById("home-locations");
  if (locGrid) {
    locGrid.innerHTML = LOCATIONS.map(l => `
      <article class="card"><div class="card-body">
        <span class="pill pill-cyan" style="align-self:flex-start;margin-bottom:8px;">${l.area}</span>
        <h3 style="font-size:1.02rem;margin-bottom:6px;">${l.name}</h3>
        <p style="font-size:0.84rem;color:var(--muted);margin-bottom:8px;">${l.address}</p>
        <div style="font-size:0.82rem;font-weight:600;color:var(--navy);">${l.hours}</div>
      </div></article>
    `).join("");
  }

  const faqEl = document.getElementById("home-faqs");
  if (faqEl) {
    faqEl.innerHTML = FAQS.map(f => `<div class="acc-item"><button type="button" class="acc-btn"><span>${f.q}</span><span>+</span></button><div class="acc-body">${f.a}</div></div>`).join("");
    initAccordions(faqEl);
  }
}

/* ---------- 2. Diagnostic Tests Catalogue Page ---------- */
function initTestsPage() {
  const grid = document.getElementById("tests-catalogue-grid");
  if (!grid) return;

  const search = document.getElementById("test-search-input");
  const tabsWrap = document.getElementById("test-category-tabs");
  const params = new URLSearchParams(location.search);
  let activeCat = params.get("cat") || "All";
  if (params.get("q") && search) search.value = params.get("q");

  const catNames = ["All", ...CATEGORIES.map(c => c.name)];
  if (tabsWrap) {
    tabsWrap.innerHTML = catNames.map(c => `<button type="button" class="tab-btn ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>`).join("");
    tabsWrap.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        tabsWrap.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.cat;
        render();
      });
    });
  }

  const render = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = getCatalogue().filter(t =>
      (activeCat === "All" || t.category === activeCat) &&
      (!q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q))
    );
    grid.innerHTML = list.length ? list.map(testCardHTML).join("") : `<div style="grid-column:1/-1;text-align:center;padding:42px;background:var(--light-blue);border-radius:12px;"><h3>No matching diagnostic tests found</h3><p style="color:var(--muted);margin-top:6px;">Try another keyword or reset category filter to "All".</p></div>`;
  };

  if (search) search.addEventListener("input", render);
  render();
}

/* ---------- 3. Individual Test Detail Page ---------- */
function initTestDetailPage() {
  const mount = document.getElementById("test-detail-mount");
  if (!mount) return;
  const id = new URLSearchParams(location.search).get("id");
  const t = getCatalogue().find(x => x.id === id) || getCatalogue()[0];
  document.title = `${t.name} | Crea Diagnostics`;

  mount.innerHTML = `
    <div class="demo-banner"><strong>Clinical &amp; Pricing Notice:</strong> Sample types, preparation notes, and pricing are illustrative demonstration details. Reference ranges and clinical interpretations are intentionally omitted and must always be reviewed by a qualified physician.</div>
    <div class="grid-2" style="gap:34px;align-items:start;">
      <div class="card" style="padding:30px;">
        <span class="pill pill-cyan" style="align-self:flex-start;margin-bottom:12px;">${t.category}</span>
        <h2 class="section-title">${t.name}</h2>
        <p style="color:var(--muted);margin-bottom:20px;">${t.desc}</p>
        <div class="grid-2" style="gap:14px;margin-bottom:20px;">
          <div style="background:var(--light-blue);padding:14px;border-radius:10px;">
            <div style="font-size:0.78rem;color:var(--muted);">Sample Type (Illustrative)</div>
            <strong style="color:var(--navy);">${t.sampleType}</strong>
          </div>
          <div style="background:var(--light-blue);padding:14px;border-radius:10px;">
            <div style="font-size:0.78rem;color:var(--muted);">Estimated Turnaround</div>
            <strong style="color:var(--navy);">${t.tat}</strong>
          </div>
        </div>
        <div style="padding:16px;border:1px solid var(--border);border-radius:10px;font-size:0.9rem;">
          <strong>Preparation Information:</strong> ${t.prep}
        </div>
      </div>

      <div class="card" style="padding:30px;border-top:4px solid var(--royal);">
        <span class="eyebrow">Sample Demo Tariff</span>
        <div style="font-size:2rem;font-weight:800;color:var(--navy);margin-bottom:6px;">₹${t.price} <small style="font-size:0.85rem;color:var(--muted);font-weight:500;">(Demo Price)</small></div>
        <p style="font-size:0.88rem;color:var(--muted);margin-bottom:20px;">Available for both Home Sample Collection and Walk-In Lab Visit.</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button type="button" class="btn btn-primary" onclick="addToCart('${t.id}')">+ Add Test to Booking Cart</button>
          <a href="booking-cart.html" class="btn btn-navy">View Booking Cart &amp; Schedule</a>
          <a href="home-collection.html" class="btn btn-outline">Request Home Collection</a>
        </div>
      </div>
    </div>
  `;
}

/* ---------- 4. Test Pricing Table Page ---------- */
function initPricingPage() {
  const tbody = document.getElementById("pricing-tbody");
  if (!tbody) return;
  const search = document.getElementById("pricing-search");
  const render = () => {
    const q = (search ? search.value : "").trim().toLowerCase();
    const list = getCatalogue().filter(t => !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    tbody.innerHTML = list.map(t => `
      <tr>
        <td><strong><a href="test-detail.html?id=${t.id}">${t.name}</a></strong></td>
        <td>${t.category}</td>
        <td>${t.sampleType}</td>
        <td><strong>₹${t.price}</strong> <small style="color:var(--muted);">(Demo)</small></td>
        <td><button type="button" class="btn btn-primary btn-sm" onclick="addToCart('${t.id}')">+ Add</button></td>
      </tr>
    `).join("");
  };
  if (search) search.addEventListener("input", render);
  render();
}

/* ---------- 5. Booking Cart & Request Submission Page ---------- */
function renderCartView() {
  const mount = document.getElementById("cart-items-mount");
  if (!mount) return;
  const cart = getCart();
  if (!cart.length) {
    mount.innerHTML = `<div class="card" style="padding:32px;text-align:center;"><h3>Your Demo Booking Cart is Empty</h3><p style="color:var(--muted);margin:8px 0 18px;">Select diagnostic tests or preventive health packages from our catalogue.</p><a href="tests.html" class="btn btn-primary btn-sm">Browse Diagnostic Tests</a></div>`;
    return;
  }
  const total = cart.reduce((s, x) => s + Number(x.price), 0);
  mount.innerHTML = `
    <div class="table-wrap" style="margin-bottom:18px;"><table>
      <thead><tr><th>Selected Test / Package</th><th>Category</th><th>Sample Rate</th><th>Remove</th></tr></thead>
      <tbody>${cart.map(x => `<tr><td><strong>${x.name}</strong></td><td>${x.category}</td><td>₹${x.price}</td><td><button type="button" class="btn btn-outline btn-sm" onclick="removeFromCart('${x.id}')">Remove</button></td></tr>`).join("")}</tbody>
    </table></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;background:var(--light-blue);border-radius:10px;font-size:1.05rem;">
      <span>Estimated Demo Total (${cart.length} item${cart.length>1?'s':''}) — <em>No online payment collected</em></span>
      <strong style="color:var(--royal);font-size:1.3rem;">₹${total}</strong>
    </div>
  `;
}

function initBookingCartPage() {
  const form = document.getElementById("cart-booking-form");
  if (!form) return;
  renderCartView();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateFormFields(form)) return;
    const cart = getCart();
    const testsList = cart.length ? cart.map(x => x.name).join(", ") : "General Diagnostic Enquiry";
    const total = cart.reduce((s, x) => s + Number(x.price), 0);

    const fd = new FormData(form);
    const bookings = getBookings();
    const newId = "CD-BK-" + Math.floor(400 + Math.random() * 599);
    bookings.unshift({
      id: newId,
      patient: fd.get("name"),
      phone: fd.get("phone"),
      mode: fd.get("mode"),
      area: fd.get("location"),
      date: fd.get("date"),
      time: fd.get("time"),
      tests: testsList,
      total: total,
      status: "Pending Collection"
    });
    saveBookings(bookings);
    saveCart([]);
    renderCartView();

    const alertBox = form.querySelector(".alert");
    alertBox.className = "alert ok";
    alertBox.textContent = `Demo Booking Request ${newId} submitted for ${fd.get("name")} (${fd.get("mode")}). You can view it in the Admin Dashboard Demo. No real lab order or payment was processed.`;
    form.reset();
  });
}

/* ---------- 6. Home Sample Collection Page ---------- */
function renderHomeCollectionSummary() {
  const box = document.getElementById("hc-summary-box");
  if (!box) return;
  const cart = getCart();
  const total = cart.reduce((s, x) => s + Number(x.price), 0);
  box.innerHTML = cart.length ? `
    <h4 style="margin-bottom:10px;">Selected Tests in Cart (${cart.length})</h4>
    <ul style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:0.88rem;">
      ${cart.map(x => `<li style="display:flex;justify-content:space-between;gap:8px;"><span>${x.name}</span><strong>₹${x.price}</strong></li>`).join("")}
    </ul>
    <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);font-size:1rem;">
      <strong>Sample Total (Demo)</strong><strong style="color:var(--royal);">₹${total}</strong>
    </div>
  ` : `<p style="font-size:0.88rem;color:var(--muted);">No specific tests added to cart yet. You can still submit a home collection request and specify your tests below, or <a href="tests.html" style="color:var(--royal);font-weight:600;">browse tests first</a>.</p>`;
}

function initHomeCollectionPage() {
  const form = document.getElementById("hc-booking-form");
  if (!form) return;
  renderHomeCollectionSummary();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateFormFields(form)) return;
    const fd = new FormData(form);
    const cart = getCart();
    const testsStr = cart.length ? cart.map(x => x.name).join(", ") : (fd.get("notes") || "Home Collection Request");
    const total = cart.reduce((s, x) => s + Number(x.price), 0);

    const bookings = getBookings();
    const newId = "CD-HC-" + Math.floor(400 + Math.random() * 599);
    bookings.unshift({
      id: newId,
      patient: fd.get("name"),
      phone: fd.get("phone"),
      mode: "Home Collection",
      area: fd.get("area"),
      date: fd.get("date"),
      time: fd.get("time"),
      tests: testsStr,
      total: total,
      status: "Pending Collection"
    });
    saveBookings(bookings);
    saveCart([]);
    renderHomeCollectionSummary();

    const alertBox = form.querySelector(".alert");
    alertBox.className = "alert ok";
    alertBox.textContent = `Home Collection Request ${newId} logged for ${fd.get("name")} on ${fd.get("date")} (${fd.get("time")}). This is a simulated booking demo.`;
    form.reset();
  });
}

/* ---------- 7. Patient Portal (Synthetic Demo) ---------- */
function initPatientPortal() {
  const loginBox = document.getElementById("portal-login-card");
  const dashBox = document.getElementById("portal-dashboard");
  const loginForm = document.getElementById("portal-login-form");
  if (!loginBox || !dashBox || !loginForm) return;

  const openPortal = () => {
    loginBox.style.display = "none";
    dashBox.style.display = "block";
    document.getElementById("pt-profile").innerHTML = `
      <div><strong>Patient Name:</strong> ${SYNTHETIC_PATIENT.name}</div>
      <div><strong>Demo Patient ID:</strong> ${SYNTHETIC_PATIENT.id}</div>
      <div><strong>Age / Gender:</strong> ${SYNTHETIC_PATIENT.ageGender}</div>
      <div><strong>Contact:</strong> ${SYNTHETIC_PATIENT.phone} • ${SYNTHETIC_PATIENT.email}</div>
    `;
    document.getElementById("pt-reports-tbody").innerHTML = SYNTHETIC_PATIENT.reports.map(r => `
      <tr>
        <td><strong>${r.ref}</strong></td>
        <td>${r.test}</td>
        <td>${r.date}</td>
        <td><span class="pill ${r.status.includes('Ready')?'pill-green':'pill-amber'}">${r.tracking}</span></td>
        <td>${r.status.includes('Ready') ? `<button type="button" class="btn btn-primary btn-sm" onclick="downloadMockReport('${r.ref}','${r.test}')">Download Mock Report</button>` : `<span style="font-size:0.82rem;color:var(--muted);">In Progress</span>`}</td>
      </tr>
    `).join("");
  };

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    openPortal();
  });

  const logoutBtn = document.getElementById("portal-logout");
  if (logoutBtn) logoutBtn.addEventListener("click", () => { dashBox.style.display = "none"; loginBox.style.display = "block"; });
}

function downloadMockReport(refId, testName) {
  const content = [
    "============================================================",
    "CREA DIAGNOSTICS — SYNTHETIC MOCK REPORT (DEMO ONLY)",
    "============================================================",
    `Report Reference : ${refId}`,
    `Patient Name     : ${SYNTHETIC_PATIENT.name}`,
    `Patient ID       : ${SYNTHETIC_PATIENT.id}`,
    `Test Requested   : ${testName}`,
    `Status           : Released (Synthetic Demonstration Output)`,
    "",
    "IMPORTANT DISCLAIMER:",
    "This file is a synthetic demonstration placeholder generated",
    "by the Crea Diagnostics portfolio website. It intentionally",
    "contains NO real laboratory measurements, diagnostic",
    "reference ranges, or clinical interpretations.",
    "============================================================"
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${refId}-Mock-Report-Demo.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ---------- 8. Standalone Report Download Page ---------- */
function initReportDownloadPage() {
  const form = document.getElementById("quick-report-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const pid = document.getElementById("qr-id").value.trim().toUpperCase();
    const out = document.getElementById("qr-output");
    if (!pid) {
      out.innerHTML = `<div class="alert err">Please enter the synthetic Demo ID <strong>CD-DEMO-101</strong>.</div>`;
      return;
    }
    out.innerHTML = `
      <div class="card" style="padding:24px;margin-top:18px;border-left:4px solid var(--cyan);">
        <span class="pill pill-green" style="align-self:flex-start;margin-bottom:8px;">Mock Reports Found for ${pid}</span>
        <h3 style="margin-bottom:6px;">${SYNTHETIC_PATIENT.name}</h3>
        <p style="font-size:0.86rem;color:var(--muted);margin-bottom:14px;">Synthetic demonstration records only — no real clinical data.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="downloadMockReport('RPT-2026-101','Complete Blood Count (CBC)')">Download Mock CBC Report</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="downloadMockReport('RPT-2026-102','Thyroid Profile (T3, T4, TSH)')">Download Mock Thyroid Report</button>
        </div>
      </div>
    `;
  });
}

/* ---------- 9. Health Articles Page ---------- */
function initArticlesPage() {
  const grid = document.getElementById("articles-grid");
  if (!grid) return;
  grid.innerHTML = ARTICLES.map(a => `
    <article class="card"><div class="card-body">
      <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--muted);margin-bottom:8px;">
        <span style="color:var(--royal);font-weight:700;">${a.cat}</span><span>${a.date} • ${a.read}</span>
      </div>
      <h3 style="font-size:1.1rem;margin-bottom:8px;">${a.title}</h3>
      <p style="font-size:0.89rem;color:var(--muted);flex:1;margin-bottom:16px;">${a.excerpt}</p>
      <button type="button" class="btn btn-outline btn-sm" data-art="${a.id}">Read Article</button>
    </div></article>
  `).join("");

  const modal = document.getElementById("art-modal");
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-art]");
    if (!btn || !modal) return;
    const a = ARTICLES.find(x => x.id === btn.dataset.art);
    if (!a) return;
    document.getElementById("am-cat").textContent = `${a.cat} • ${a.date}`;
    document.getElementById("am-title").textContent = a.title;
    document.getElementById("am-body").textContent = a.content;
    modal.classList.add("open");
  });
  if (modal) modal.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => modal.classList.remove("open")));
}

/* ---------- 10. Admin Dashboard (Demo) ---------- */
function renderAdminViews() {
  const bBody = document.getElementById("admin-bookings-tbody");
  if (!bBody) return;
  const bookings = getBookings();
  const total = bookings.length;
  const pending = bookings.filter(b => b.status.includes("Pending")).length;
  const completed = bookings.filter(b => b.status === "Completed").length;

  document.getElementById("kpi-total").textContent = total;
  document.getElementById("kpi-pending").textContent = pending;
  document.getElementById("kpi-completed").textContent = completed;
  document.getElementById("kpi-tests").textContent = getCatalogue().length;

  bBody.innerHTML = bookings.map((b, i) => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.patient}<br><small style="color:var(--muted);">${b.phone}</small></td>
      <td>${b.tests}</td>
      <td>${b.mode} (${b.area})<br><small style="color:var(--muted);">${b.date} • ${b.time}</small></td>
      <td><span class="pill ${b.status==='Completed'?'pill-green':'pill-amber'}">${b.status}</span></td>
      <td><button type="button" class="btn btn-outline btn-sm" onclick="toggleBookingStatus(${i})">${b.status==='Completed'?'Mark Pending':'Mark Completed'}</button></td>
    </tr>
  `).join("");

  const catBody = document.getElementById("admin-catalogue-tbody");
  if (catBody) {
    catBody.innerHTML = getCatalogue().slice(0, 10).map(t => `
      <tr><td><strong>${t.name}</strong></td><td>${t.category}</td><td>${t.sampleType}</td><td>₹${t.price} (Demo)</td></tr>
    `).join("");
  }
}

function toggleBookingStatus(idx) {
  const bookings = getBookings();
  if (!bookings[idx]) return;
  bookings[idx].status = bookings[idx].status === "Completed" ? "Pending Collection" : "Completed";
  saveBookings(bookings);
  renderAdminViews();
}

function initAdminDashboard() {
  if (!document.getElementById("admin-bookings-tbody")) return;
  renderAdminViews();

  const addForm = document.getElementById("admin-add-test-form");
  if (addForm) {
    addForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateFormFields(addForm)) return;
      const fd = new FormData(addForm);
      const custom = JSON.parse(localStorage.getItem("cd_custom_tests") || "[]");
      custom.unshift({
        id: "custom-" + Date.now(),
        name: fd.get("name"),
        category: fd.get("category"),
        sampleType: "Venous Blood (Illustrative)",
        prep: "Confirm instructions with your ordering doctor.",
        price: Number(fd.get("price")) || 500,
        tat: "12 Hours (Illustrative)",
        popular: false,
        desc: fd.get("desc")
      });
      localStorage.setItem("cd_custom_tests", JSON.stringify(custom));
      addForm.reset();
      renderAdminViews();
      showToast("Added new sample test to local demo catalogue.");
    });
  }
}

/* ---------- Form Validation Helpers ---------- */
function validateFormFields(form) {
  let ok = true;
  const alertBox = form.querySelector(".alert");
  form.querySelectorAll("[required]").forEach(el => {
    const err = el.parentElement.querySelector(".err-msg");
    const val = el.value.trim();
    let valid = !!val;
    if (valid && el.type === "email") valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (valid && el.type === "tel") valid = /^[6-9][0-9]{9}$/.test(val.replace(/[\s-]/g, ""));
    el.classList.toggle("invalid", !valid);
    if (err) err.classList.toggle("show", !valid);
    if (!valid) ok = false;
  });
  if (!ok && alertBox) {
    alertBox.className = "alert err";
    alertBox.textContent = "Please complete all required fields with valid details.";
  }
  return ok;
}

function initSimpleForms() {
  document.querySelectorAll("form.simple-v-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateFormFields(form)) return;
      const name = (form.querySelector("[name='name']") || {}).value || "Guest";
      const alertBox = form.querySelector(".alert");
      if (alertBox) {
        alertBox.className = "alert ok";
        alertBox.textContent = `Thank you, ${name}! Your message has been received by the Crea Diagnostics demo helpdesk.`;
      }
      form.reset();
    });
  });
}
