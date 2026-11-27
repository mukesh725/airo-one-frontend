/**
 * AIRO Pharmacy & Compounding — Sticky-Department Storefront
 * Uses the same Foodtown sticky sidebar + Blinkit card/stepper UI as AIRO Essentials.
 * Integrates with AppState.cart in js/app.js.
 */

const PHARMACY_DEPARTMENTS = [
  {
    id: 'bioidenticals',
    name: 'Bioidentical Hormones',
    subtitle: 'Custom-compounded micronized BHRT creams & adrenal capsules',
    products: [
      { id: 'ph-1', name: 'Bioidentical Progesterone & Estriol Cream', weight: '50ml Metered Pump', price: 1450, mrp: 1650, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/compounded_cream_pump.jpg' },
      { id: 'ph-2', name: 'Custom Bioidentical DHEA & Pregnenolone', weight: '60 Veg Capsules', price: 1850, mrp: 2100, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/compounded_capsules_bottle.jpg' }
    ]
  },
  {
    id: 'compounded-capsules',
    name: 'Compounded Capsules & Drops',
    subtitle: 'Allergen-free, dye-free custom formulations & pediatric suspensions',
    products: [
      { id: 'ph-12', name: 'Allergen-Free Pediatric Oral Suspension', weight: '100ml Glass Bottle', price: 920, mrp: 1050, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/compounded_amber_dropper.jpg' },
      { id: 'ph-13', name: 'Low-Dose Naltrexone (LDN) Capsules', weight: '30 Veg Capsules', price: 1180, mrp: 1320, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/compounded_capsules_bottle.jpg' },
      { id: 'ph-14', name: 'Methylated B12 Sublingual Drops', weight: '30ml Amber Dropper', price: 780, mrp: 890, eta: '12 MINS', img: 'public/images/pharmacy/compounded_amber_dropper.jpg' }
    ]
  },
  {
    id: 'hair-health',
    name: 'Hair Growth & Trichology',
    subtitle: 'Propylene-glycol-free topical foams & follicle nutrition',
    products: [
      { id: 'ph-4', name: 'Minoxidil & Finasteride Trichology Foam', weight: '60ml Precision Foam', price: 1299, mrp: 1499, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/care_hairloss.png' },
      { id: 'ph-15', name: 'Biotin & Saw Palmetto Follicle Complex', weight: '60 Veg Capsules', price: 950, mrp: 1100, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_nutrients.png' }
    ]
  },
  {
    id: 'dermatology',
    name: 'Clinical Dermatology',
    subtitle: 'Compounded retinoids, azelaic acid & barrier repair topicals',
    products: [
      { id: 'ph-10', name: 'Custom Tretinoin & Azelaic Acid Derm Cream', weight: '30g Airless Pump', price: 1750, mrp: 1950, eta: 'RX • 15 MINS', img: 'public/images/pharmacy/compounded_cream_pump.jpg' },
      { id: 'ph-16', name: 'Niacinamide 5% & Tranexamic Serum', weight: '30ml Airless Pump', price: 1240, mrp: 1400, eta: '12 MINS', img: 'public/images/pharmacy/compounded_cream_pump.jpg' }
    ]
  },
  {
    id: 'metabolic-weight',
    name: 'Metabolic & Weight',
    subtitle: 'Glycemic stability, GLP-1 support & mitochondrial health',
    products: [
      { id: 'ph-9', name: 'Metabolic Berberine Phytosome Complex', weight: '60 Delayed Capsules', price: 1580, mrp: 1780, eta: '12 MINS', img: 'public/images/pharmacy/care_weightmanagement.png' },
      { id: 'ph-17', name: 'Alpha-Lipoic Acid & Chromium Complex', weight: '60 Capsules', price: 1190, mrp: 1350, eta: '12 MINS', img: 'public/images/pharmacy/wellbeing_nutrients.png' }
    ]
  },
  {
    id: 'clinical-supplements',
    name: 'Clinical Vitamins & Omega-3',
    subtitle: 'Bioavailable methylated vitamins, IFOS fish oil & chelated minerals',
    products: [
      { id: 'ph-5', name: 'Clinical Methylated Multivitamin & CoQ10', weight: '90 Active Capsules', price: 1650, mrp: 1850, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_nutrients.png' },
      { id: 'ph-6', name: 'Pure Triglyceride Omega-3 EPA/DHA', weight: '120 Softgels', price: 1420, mrp: 1600, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_omega3.png' },
      { id: 'ph-7', name: 'Chelated Magnesium Bisglycinate & Malate', weight: '90 TRAACS Capsules', price: 980, mrp: 1120, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_magnesium.png' },
      { id: 'ph-8', name: 'Liposomal Vitamin D3 + K2 (MK-7) Drops', weight: '30ml Coconut MCT', price: 1150, mrp: 1290, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_vitamind3.png' }
    ]
  },
  {
    id: 'sleep-calm',
    name: 'Sleep & Restoration',
    subtitle: 'Circadian rhythm reset & non-habit-forming calm formulas',
    products: [
      { id: 'ph-3', name: 'Sublingual Melatonin & L-Theanine Dropper', weight: '30ml Amber Bottle', price: 890, mrp: 990, eta: '10 MINS', img: 'public/images/pharmacy/compounded_amber_dropper.jpg' },
      { id: 'ph-18', name: 'Ashwagandha KSM-66 & Phosphatidylserine', weight: '60 Veg Capsules', price: 1090, mrp: 1250, eta: '10 MINS', img: 'public/images/pharmacy/wellbeing_magnesium.png' }
    ]
  },
  {
    id: 'vitality',
    name: 'Vitality & Longevity',
    subtitle: 'Endothelial flow, cellular energy & athletic resilience',
    products: [
      { id: 'ph-11', name: 'Clinical Nitric Oxide Precursor Complex', weight: '300g Micronized Powder', price: 1690, mrp: 1890, eta: '12 MINS', img: 'public/images/pharmacy/care_sexualhealth.png' },
      { id: 'ph-19', name: 'NAD+ Precursor NR & Resveratrol', weight: '60 Veg Capsules', price: 2450, mrp: 2800, eta: '12 MINS', img: 'public/images/biotech/biotech_capsules_glow.jpg' },
      { id: 'ph-20', name: 'Athletic Resilience Electrolytes + Amino', weight: '300g Tub', price: 1350, mrp: 1520, eta: '10 MINS', img: 'public/images/biotech/athletic_resilience_glow.jpg' }
    ]
  },
  {
    id: 'otc-essentials',
    name: 'Everyday OTC & Pain Relief',
    subtitle: 'Fever & pain relief tablets, pediatric suspension & pain sprays',
    products: [
      {
            "id": "ph-21",
            "name": "Dolo 650mg Tablets",
            "weight": "15 tabs",
            "price": 31,
            "mrp": 32,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f461918c-e2fa-4287-b546-98647fe67175.png"
      },
      {
            "id": "ph-22",
            "name": "Disprin Regular 325mg Strip of 10 Effervescent Tablets",
            "weight": "10 tabs",
            "price": 7,
            "mrp": 7,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/effb7949-109d-474c-ba78-1484bccdfe0f.png"
      },
      {
            "id": "ph-23",
            "name": "New Saridon Strip Of 10 Tablets",
            "weight": "10 tabs",
            "price": 55,
            "mrp": 55,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/41e7c0ff-dcf2-4ce9-a6db-3ca6b1967b64.png"
      },
      {
            "id": "ph-24",
            "name": "Crocin Advance 500mg Tablets",
            "weight": "20 tabs",
            "price": 18,
            "mrp": 19,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/84c37dcb-4245-47c9-9139-1bb373352a29.png"
      },
      {
            "id": "ph-25",
            "name": "Dolo 500mg Tablets",
            "weight": "15 tabs",
            "price": 14,
            "mrp": 14,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/4bba213a-62b5-4a9c-a792-7427c06e5685.png"
      },
      {
            "id": "ph-26",
            "name": "Combiflam Tablets",
            "weight": "20 tabs",
            "price": 57,
            "mrp": 57,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/d1dd01e7-2287-471e-9a11-a41c72142dad.png"
      },
      {
            "id": "ph-27",
            "name": "Crocin 240mg DS Mixed Fruit Flavour Suspension Paracetamol",
            "weight": "60 ml",
            "price": 64,
            "mrp": 71,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/50dd85e9-c594-4de8-8ee2-f418955aa839.png"
      },
      {
            "id": "ph-28",
            "name": "Volini Maxx Pain Relief Spray",
            "weight": "25 g",
            "price": 108,
            "mrp": 120,
            "eta": "8 MINS",
            "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f0700287-4f59-4b32-9165-85b1c03d58a6.png"
      }
]
  }
];

(function initPharmacyStorefront() {
  const sidebarList = document.getElementById('pharmacySidebarList');
  const sidebarAside = document.getElementById('pharmacyDeptSidebar');
  const mobileToggleBtn = document.getElementById('pharmacyMobileToggleBtn');
  const mobileActiveLabel = document.getElementById('pharmacyMobileActiveLabel');
  const mainContainer = document.getElementById('pharmacyDepartmentsMain');
  const searchInput = document.getElementById('pharmacyHeroSearch');
  const searchClear = document.getElementById('pharmacySearchClear');
  const emptyState = document.getElementById('pharmacyEmptyState');
  const emptyResetBtn = document.getElementById('pharmacyEmptyResetBtn');
  const filterBanner = document.getElementById('pharmacyFilterBanner');
  const filterBannerText = document.getElementById('pharmacyFilterBannerText');
  const backToAllDeptsBtn = document.getElementById('pharmacyBackToAllBtn');

  if (!mainContainer) return;

  let activeDepartmentId = 'all';
  let highlightedSidebarId = PHARMACY_DEPARTMENTS[0].id;
  let searchQuery = '';
  let scrollObserver = null;

  function getCartQuantity(productId) {
    if (typeof AppState === 'undefined' || !Array.isArray(AppState.cart)) return 0;
    const found = AppState.cart.find(item => item.id === productId);
    return found ? found.quantity : 0;
  }

  function closeMobileDropdown() {
    if (sidebarAside) sidebarAside.classList.remove('is-open');
    if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileToggleBtn && sidebarAside) {
    mobileToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !sidebarAside.classList.contains('is-open');
      sidebarAside.classList.toggle('is-open', willOpen);
      mobileToggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!sidebarAside.contains(e.target)) {
        closeMobileDropdown();
      }
    });
  }

  function updateSidebarActiveState(deptId) {
    highlightedSidebarId = deptId;
    if (mobileActiveLabel) {
      if (deptId === 'all') {
        mobileActiveLabel.textContent = 'All Specialties';
      } else {
        const d = PHARMACY_DEPARTMENTS.find(item => item.id === deptId);
        if (d) mobileActiveLabel.textContent = d.name;
      }
    }
    if (!sidebarList) return;
    sidebarList.querySelectorAll('.dept-sidebar-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-dept') === deptId);
    });
  }

  function renderSidebar() {
    if (!sidebarList) return;
    let html = `
      <li>
        <button type="button" class="dept-sidebar-btn ${activeDepartmentId === 'all' && highlightedSidebarId === 'all' ? 'active' : ''}" data-dept="all">
          <span>All Specialties</span>
        </button>
      </li>`;

    PHARMACY_DEPARTMENTS.forEach(dept => {
      const isActive = (activeDepartmentId === dept.id) || (activeDepartmentId === 'all' && highlightedSidebarId === dept.id);
      html += `
        <li>
          <button type="button" class="dept-sidebar-btn ${isActive ? 'active' : ''}" data-dept="${dept.id}">
            <span>${dept.name}</span>
            <span class="dept-sidebar-count">${dept.products.length}</span>
          </button>
        </li>`;
    });

    sidebarList.innerHTML = html;

    sidebarList.querySelectorAll('.dept-sidebar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const deptId = btn.getAttribute('data-dept');
        closeMobileDropdown();
        if (deptId === 'all') {
          selectDepartment('all');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        if (activeDepartmentId === 'all' && !searchQuery.trim()) {
          updateSidebarActiveState(deptId);
          const targetEl = document.getElementById(`ph-dept-${deptId}`);
          if (targetEl) {
            const yOffset = -92;
            const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        } else {
          selectDepartment(deptId);
        }
      });
    });
  }

  function setupScrollSpy() {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }
    if (activeDepartmentId !== 'all' || !('IntersectionObserver' in window)) return;

    const sections = mainContainer.querySelectorAll('.department-section');
    if (!sections.length) return;

    scrollObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        const id = visible[0].target.id.replace('ph-dept-', '');
        updateSidebarActiveState(id);
      }
    }, {
      rootMargin: '-110px 0px -55% 0px',
      threshold: 0.05
    });

    sections.forEach(sec => scrollObserver.observe(sec));
  }

  function buildProductCardHTML(product) {
    const qty = getCartQuantity(product.id);
    const hasDiscount = product.mrp && product.mrp > product.price;
    const discountPct = hasDiscount ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

    const actionControl = qty > 0
      ? `<div class="blinkit-qty-stepper" data-product-id="${product.id}">
           <button type="button" class="blinkit-qty-btn" data-action="dec" data-id="${product.id}" aria-label="Decrease quantity">−</button>
           <span class="blinkit-qty-val">${qty}</span>
           <button type="button" class="blinkit-qty-btn" data-action="inc" data-id="${product.id}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="blinkit-add-btn" data-action="add" data-id="${product.id}">ADD</button>`;

    return `
      <article class="blinkit-card" data-product-id="${product.id}">
        <div class="blinkit-img-box">
          ${discountPct >= 5 ? `<span class="blinkit-discount-badge">${discountPct}% OFF</span>` : ''}
          <img src="${product.img}" alt="${product.name}" loading="lazy">
        </div>
        <div class="blinkit-eta-pill">⚡ ${product.eta}</div>
        <h3 class="blinkit-title">${product.name}</h3>
        <div class="blinkit-weight">${product.weight}</div>
        <div class="blinkit-footer">
          <div class="blinkit-price-col">
            <span class="blinkit-price">₹${product.price.toLocaleString('en-IN')}</span>
            ${hasDiscount ? `<span class="blinkit-mrp">₹${product.mrp.toLocaleString('en-IN')}</span>` : ''}
          </div>
          ${actionControl}
        </div>
      </article>
    `;
  }

  function renderDepartments() {
    const query = searchQuery.trim().toLowerCase();
    const departmentsToRender = activeDepartmentId === 'all'
      ? PHARMACY_DEPARTMENTS
      : PHARMACY_DEPARTMENTS.filter(d => d.id === activeDepartmentId);

    mainContainer.querySelectorAll('.department-section').forEach(el => el.remove());

    if (filterBanner) {
      if (activeDepartmentId !== 'all') {
        const activeDept = PHARMACY_DEPARTMENTS.find(d => d.id === activeDepartmentId);
        if (filterBannerText && activeDept) {
          filterBannerText.textContent = `Viewing Specialty: ${activeDept.name}`;
        }
        filterBanner.classList.add('visible');
      } else {
        filterBanner.classList.remove('visible');
      }
    }

    let totalMatches = 0;

    departmentsToRender.forEach(dept => {
      const filteredProducts = query
        ? dept.products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            dept.name.toLowerCase().includes(query) ||
            p.weight.toLowerCase().includes(query)
          )
        : dept.products;

      if (filteredProducts.length === 0) return;
      totalMatches += filteredProducts.length;

      const isSingleDept = activeDepartmentId !== 'all' || query.length > 0;

      const section = document.createElement('section');
      section.className = 'department-section';
      section.id = `ph-dept-${dept.id}`;
      section.innerHTML = `
        <div class="department-header">
          <div class="department-title-group">
            <div class="department-title-row">
              <h2 class="department-title">${dept.name}</h2>
              <span class="department-count-badge">${filteredProducts.length} items</span>
            </div>
            <p class="department-subtitle">${dept.subtitle}</p>
          </div>
          <div class="department-actions">
            ${!isSingleDept ? `
              <button type="button" class="dept-arrow-btn" data-scroll="prev" aria-label="Scroll ${dept.name} left">‹</button>
              <button type="button" class="dept-arrow-btn" data-scroll="next" aria-label="Scroll ${dept.name} right">›</button>
            ` : ''}
            <button type="button" class="dept-see-all-btn" data-dept="${dept.id}">
              ${activeDepartmentId === dept.id ? 'Show All Specialties' : 'See All →'}
            </button>
          </div>
        </div>
        <div class="dept-carousel-track ${isSingleDept ? 'is-expanded' : ''}">
          ${filteredProducts.map(buildProductCardHTML).join('')}
        </div>
      `;

      const track = section.querySelector('.dept-carousel-track');
      const prevBtn = section.querySelector('[data-scroll="prev"]');
      const nextBtn = section.querySelector('[data-scroll="next"]');
      const seeAllBtn = section.querySelector('.dept-see-all-btn');

      if (prevBtn && track) {
        prevBtn.addEventListener('click', () => track.scrollBy({ left: -420, behavior: 'smooth' }));
      }
      if (nextBtn && track) {
        nextBtn.addEventListener('click', () => track.scrollBy({ left: 420, behavior: 'smooth' }));
      }
      if (seeAllBtn) {
        seeAllBtn.addEventListener('click', () => {
          const targetDept = activeDepartmentId === dept.id ? 'all' : dept.id;
          selectDepartment(targetDept);
        });
      }

      if (emptyState) {
        mainContainer.insertBefore(section, emptyState);
      } else {
        mainContainer.appendChild(section);
      }
    });

    if (emptyState) {
      emptyState.classList.toggle('visible', totalMatches === 0);
    }

    setupScrollSpy();
  }

  function findProductById(productId) {
    for (const dept of PHARMACY_DEPARTMENTS) {
      const found = dept.products.find(p => p.id === productId);
      if (found) return found;
    }
    return null;
  }

  function selectDepartment(deptId) {
    activeDepartmentId = deptId || 'all';
    highlightedSidebarId = activeDepartmentId === 'all' ? PHARMACY_DEPARTMENTS[0].id : activeDepartmentId;
    renderSidebar();
    renderDepartments();
  }

  mainContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    const product = findProductById(id);
    if (!product) return;

    if (action === 'add' && typeof addToCart === 'function') {
      addToCart({ id: product.id, name: product.name, weight: product.weight, price: product.price });
      renderDepartments();
    } else if (action === 'inc' && typeof incrementItemQuantity === 'function') {
      incrementItemQuantity(id);
      renderDepartments();
    } else if (action === 'dec' && typeof decrementItemQuantity === 'function') {
      decrementItemQuantity(id);
      renderDepartments();
    }
  });

  const cartDrawerItems = document.getElementById('cartDrawerItems');
  if (cartDrawerItems) {
    cartDrawerItems.addEventListener('click', () => {
      setTimeout(renderDepartments, 50);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (searchClear) {
        searchClear.classList.toggle('visible', searchQuery.length > 0);
      }
      renderDepartments();
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchClear.classList.remove('visible');
      renderDepartments();
    });
  }

  if (emptyResetBtn && searchInput) {
    emptyResetBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      if (searchClear) searchClear.classList.remove('visible');
      selectDepartment('all');
    });
  }

  if (backToAllDeptsBtn) {
    backToAllDeptsBtn.addEventListener('click', () => {
      selectDepartment('all');
    });
  }

  renderSidebar();
  renderDepartments();
})();
