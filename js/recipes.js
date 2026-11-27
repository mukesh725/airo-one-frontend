/**
 * AIRO Essentials — Hyderabad High-Protein Instant Shoppable Recipes
 * Matches Foodtown's exact Shoppable Recipe detail layout:
 * - Split Hero (Title + Meta pill left | Dish photo + Save/Share right)
 * - Horizontal Ingredient Product Cards (top-right green check, - 1 + pill stepper, price)
 * - "You may already have" pantry cards (unchecked by default)
 * - "About this recipe", "Ingredients List", numbered "Preparation" steps
 * - Sticky bottom bar with recipe thumb + "Add X items to cart"
 */

const HYDERABAD_RECIPE_CATEGORIES = [
  {
    id: 'high-protein-instant',
    title: 'High-Protein Instant Meals (Hyderabad)',
    recipes: [
      {
        id: 'rec-prot-chicken-bowl',
        title: 'Hyderabadi Pepper & Herb Chicken Breast Bowl',
        time: '15 min',
        servings: 2,
        protein: '42g Protein',
        tag: '42g Protein • 15 min',
        about: '42g protein per serving • Lean boneless chicken breast pan-seared with onions, desi tomatoes, and fresh coriander for a fast, high-protein Hyderabad meal — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ae74da23-0977-40d6-9c39-2fa662cbfa31.png',
        mainIngredients: [
          { note: '400 g boneless chicken breast, cubed', query: 'Licious Chicken Breast - Boneless', qty: 1 },
          { note: '1 medium onion, thinly sliced', query: 'Onion (Ulligadda)', qty: 1 },
          { note: '2 ripe desi tomatoes, chopped', query: 'Desi Tomato', qty: 1 },
          { note: '2 green chillies, slit', query: 'Green Chilli', qty: 1 },
          { note: 'Handful of fresh coriander leaves', query: 'Coriander Bunch', qty: 1 }
        ],
        pantryIngredients: [
          { note: '1 tbsp refined sunflower oil', query: 'Fortune Sunlite Refined Sunflower Oil', qty: 1 },
          { note: 'Serve with 100% MP Sharbati roti', query: 'Aashirvaad Select 100% MP Sharbati Atta', qty: 1 }
        ],
        steps: [
          'Pat dry the boneless chicken breast cubes and season with salt and crushed black pepper.',
          'Heat 1 tbsp oil in a skillet over high heat and sear chicken cubes for 6–7 minutes until golden.',
          'Toss in sliced onions, green chillies, and chopped tomatoes; stir-fry for 4 minutes.',
          'Finish with fresh coriander leaves and serve hot as a high-protein bowl.'
        ]
      },
      {
        id: 'rec-prot-chicken-wrap',
        title: 'Instant High-Protein Atta Chicken Wrap',
        time: '15 min',
        servings: 2,
        protein: '38g Protein',
        tag: '38g Protein • 15 min',
        about: '38g protein per serving • Combines high-protein wheat flatbread with antibiotic-free boneless chicken breast and crisp veggies — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786016931431-476.png',
        mainIngredients: [
          { note: '400 g fresh boneless chicken breast', query: 'Meatigo Fresh Boneless Chicken Breast', qty: 1 },
          { note: 'High protein wheat flour for quick rotis', query: 'Milld High Protein Atta', qty: 1 },
          { note: 'Sliced onions & tomatoes for crunch', query: 'Onion (Ulligadda)', qty: 1 },
          { note: '2 tbsp tangy tomato ketchup', query: 'Kissan Fresh Tomato Ketchup', qty: 1 }
        ],
        pantryIngredients: [
          { note: '1 tbsp cooking oil', query: 'Fortune Sunlite Refined Sunflower Oil', qty: 1 },
          { note: 'Fresh coriander garnish', query: 'Coriander Bunch', qty: 1 }
        ],
        steps: [
          'Knead Milld High Protein Atta with warm water and roll out 2 quick tawa rotis.',
          'Pan-sear diced boneless chicken breast for 7–8 minutes until cooked through.',
          'Spread a thin layer of tomato ketchup on each roti, pile on seared chicken and sliced onions.',
          'Roll tightly, toast for 30 seconds on the tawa, and slice in half.'
        ]
      },
      {
        id: 'rec-prot-nut-chicken',
        title: 'Cashew & Almond Crusted Chicken Bites',
        time: '18 min',
        servings: 2,
        protein: '44g Protein',
        tag: '44g Protein • 18 min',
        about: '44g protein per serving • High-protein boneless chicken bites tossed with roasted cashews and almonds for sustained energy — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/02a0b08e-293d-49af-9354-693e876b7f51.png',
        mainIngredients: [
          { note: '300 g boneless chicken breast', query: 'Nutrich Chicken Breast Boneless', qty: 1 },
          { note: '50 g toasted whole cashews', query: 'Whole Farm Grocery Cashew', qty: 1 },
          { note: '50 g sliced American almonds', query: 'Whole Farm Premium American Almonds', qty: 1 },
          { note: 'Green chillies & coriander', query: 'Coriander Bunch', qty: 1 }
        ],
        pantryIngredients: [
          { note: '1 tbsp cold-pressed oil', query: 'Fortune Sunlite Refined Sunflower Oil', qty: 1 }
        ],
        steps: [
          'Cut boneless chicken into bite-sized pieces and sear on a hot pan for 7 minutes.',
          'Dry-toast cashews and almonds in the same pan until golden and fragrant.',
          'Toss chicken, toasted nuts, slit green chillies, and coriander together.',
          'Serve immediately while crisp.'
        ]
      }
    ]
  },
  {
    id: 'high-protein-shakes-bowls',
    title: '5-Min Protein Shakes & Bowls',
    recipes: [
      {
        id: 'rec-prot-banana-shake',
        title: '14g-Protein Milk, Peanut & Banana Shake',
        time: '5 min',
        servings: 1,
        protein: '24g Protein',
        tag: '24g Protein • 5 min',
        about: '24g protein per glass • Instant post-workout shake built with Godrej Jersey 14g-protein toned milk, roasted peanuts, banana, and almonds — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786843918347-183.png',
        mainIngredients: [
          { note: '500 ml 14g-protein toned milk', query: 'Godrej Jersey Toned Milk - 14g Protein', qty: 1 },
          { note: '2 ripe Karpooravalli bananas', query: 'Karpooravalli Banana', qty: 1 },
          { note: '30 g roasted raw peanuts', query: 'Whole Farm Premium Raw Peanut', qty: 1 },
          { note: '15 g California almonds', query: 'Whole Farm Premium American Almonds', qty: 1 }
        ],
        pantryIngredients: [
          { note: 'Optional: 1 tbsp dark chocolate shavings', query: 'Amul Dark Chocolate Bar', qty: 1 }
        ],
        steps: [
          'Dry-roast peanuts for 2 minutes or use pre-roasted peanuts.',
          'Add chilled Godrej Jersey 14g-protein milk, peeled bananas, peanuts, and almonds to a blender.',
          'Blend for 30 seconds until smooth and frothy.',
          'Pour into a tall glass and enjoy immediately after your workout.'
        ]
      },
      {
        id: 'rec-prot-makhana-bowl',
        title: 'Roasted Makhana, Walnut & Almond Protein Crunch',
        time: '8 min',
        servings: 2,
        protein: '18g Protein',
        tag: '18g Protein • 8 min',
        about: '18g plant protein per serving • Light, crunchy, zero-guilt Hyderabad evening snack packed with fox nuts, walnuts, almonds, and cashews — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/19217ea1-db1d-48a3-bb0d-733615c083d2.png',
        mainIngredients: [
          { note: '100 g raw makhana (fox nuts)', query: 'Whole Farm Grocery Raw Makhana', qty: 1 },
          { note: '50 g walnut kernels', query: 'Whole Farm Premium 2 Halves Walnut Kernels', qty: 1 },
          { note: '50 g American almonds', query: 'Whole Farm Premium American Almonds', qty: 1 },
          { note: '50 g whole cashews', query: 'Whole Farm Grocery Cashew', qty: 1 }
        ],
        pantryIngredients: [
          { note: 'Pair with a cup of hot tea', query: 'Tata Tea Gold', qty: 1 }
        ],
        steps: [
          'Dry-roast raw makhana in a wide pan on low heat for 6 minutes until crisp.',
          'Toss in walnuts, almonds, and cashews for the final 2 minutes.',
          'Season lightly with salt and pepper and serve warm.'
        ]
      },
      {
        id: 'rec-prot-fruit-milk-bowl',
        title: 'Buffalo A2 Milk, Kiwi & Apple Recovery Bowl',
        time: '6 min',
        servings: 2,
        protein: '20g Protein',
        tag: '20g Protein • 6 min',
        about: '20g protein per serving • Thick, creamy Amul Buffalo A2 milk paired with antioxidant-rich kiwi, apple, and almonds for fast morning recovery — AIRO Nutrition Lab.',
        img: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1ded64a0-9f20-4a1d-8211-156f221b377b.png',
        mainIngredients: [
          { note: '500 ml Amul Buffalo A2 Milk', query: 'Amul Buffalo A2 Milk', qty: 1 },
          { note: '2 green kiwis, sliced', query: 'Green Kiwi', qty: 1 },
          { note: '1 crisp daily apple, diced', query: 'Daily Apple', qty: 1 },
          { note: '30 g California almonds', query: 'Tata Sampann Pure California Almonds', qty: 1 }
        ],
        pantryIngredients: [
          { note: 'Add sliced Karpooravalli banana', query: 'Karpooravalli Banana', qty: 1 }
        ],
        steps: [
          'Pour chilled Amul Buffalo A2 Milk into two deep breakfast bowls.',
          'Top with freshly sliced kiwi, diced apple, and crushed California almonds.',
          'Serve immediately for a balanced protein-and-fiber breakfast.'
        ]
      }
    ]
  }
];

(function initShoppableRecipes() {
  const recipesMount = document.getElementById('shoppableRecipesMount');
  const recipePageView = document.getElementById('recipeDetailPageView');
  const modalBody = document.getElementById('recipeDetailModalBody');
  const backFromRecipeBtn = document.getElementById('backFromRecipePageBtn');
  const storefrontShell = document.querySelector('.storefront-shell');
  const searchStrip = document.querySelector('.storefront-search-bar-strip');
  const sidebarList = document.getElementById('deptSidebarList');

  if (!recipesMount || typeof BLINKIT_DEPARTMENTS === 'undefined') return;

  const SAVED_KEY = 'airo_saved_recipes_v1';
  let savedIds = [];
  try {
    savedIds = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
  } catch (e) {
    savedIds = [];
  }

  function toggleSaveRecipe(id) {
    if (savedIds.includes(id)) {
      savedIds = savedIds.filter(x => x !== id);
    } else {
      savedIds.push(id);
    }
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch (e) {}
    renderRecipesSection();
  }

  function matchProduct(query) {
    const q = query.toLowerCase();
    for (const dept of BLINKIT_DEPARTMENTS) {
      const exact = dept.products.find(p => p.name.toLowerCase().includes(q));
      if (exact) return exact;
    }
    return null;
  }

  function findRecipeById(recipeId) {
    for (const cat of HYDERABAD_RECIPE_CATEGORIES) {
      const found = cat.recipes.find(r => r.id === recipeId);
      if (found) return found;
    }
    return null;
  }

  function injectRecipesSidebarLink() {
    if (!sidebarList || sidebarList.querySelector('[data-dept="shoppable-recipes"]')) return;
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="dept-sidebar-btn dept-sidebar-recipes-btn" data-dept="shoppable-recipes">
        <span>💪 Protein Recipes</span>
        <span class="dept-sidebar-badge">HYD</span>
      </button>`;
    sidebarList.insertBefore(li, sidebarList.firstChild);

    li.querySelector('button').addEventListener('click', () => {
      const aside = document.getElementById('essentialsDeptSidebar');
      const toggleBtn = document.getElementById('deptMobileToggleBtn');
      const activeLbl = document.getElementById('deptMobileActiveLabel');
      if (aside) aside.classList.remove('is-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      if (activeLbl) activeLbl.textContent = 'Protein Recipes';
      const y = recipesMount.getBoundingClientRect().top + window.pageYOffset - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  }

  function renderRecipesSection() {
    let html = `
      <div class="recipes-section-banner">
        <div>
          <span class="recipes-hyd-pill">💪 Hyderabad High-Protein Instant Meals</span>
          <h2 class="recipes-main-heading">Shoppable Protein Recipes</h2>
          <p class="recipes-main-sub">Quick 5–18 min high-protein meals. Click any recipe to see exact ingredients, customize quantities, and add all items to your cart at once.</p>
        </div>
      </div>
    `;

    HYDERABAD_RECIPE_CATEGORIES.forEach(cat => {
      html += `
        <div class="recipe-category-block">
          <div class="department-header">
            <div class="department-title-group">
              <div class="department-title-row">
                <h3 class="department-title">${cat.title}</h3>
                <span class="department-count-badge">${cat.recipes.length} recipes</span>
              </div>
            </div>
            <div class="department-actions">
              <button type="button" class="dept-arrow-btn" data-rec-scroll="prev" data-cat="${cat.id}" aria-label="Scroll ${cat.title} left">‹</button>
              <button type="button" class="dept-arrow-btn" data-rec-scroll="next" data-cat="${cat.id}" aria-label="Scroll ${cat.title} right">›</button>
            </div>
          </div>
          <div class="recipes-carousel-track" id="rec-track-${cat.id}">
            ${cat.recipes.map(r => {
              const isSaved = savedIds.includes(r.id);
              const totalIngredients = r.mainIngredients.length;
              return `
                <article class="recipe-card" data-recipe-id="${r.id}">
                  <div class="recipe-card-img-wrap">
                    <img src="${r.img}" alt="${r.title}" loading="lazy">
                    <span class="recipe-tag-badge">${r.tag}</span>
                    <button type="button" class="recipe-save-btn ${isSaved ? 'saved' : ''}" data-save-recipe="${r.id}" aria-label="${isSaved ? 'Unsave recipe' : 'Save recipe'}">
                      ${isSaved ? '♥' : '♡'}
                    </button>
                  </div>
                  <div class="recipe-card-body">
                    <h4 class="recipe-card-title">${r.title}</h4>
                    <div class="recipe-card-meta">${r.time} • ${r.servings} servings • ${totalIngredients} items</div>
                    <button type="button" class="recipe-shop-btn" data-open-recipe="${r.id}">View Recipe &amp; Ingredients →</button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    recipesMount.innerHTML = html;

    recipesMount.querySelectorAll('[data-rec-scroll]').forEach(btn => {
      btn.addEventListener('click', () => {
        const track = document.getElementById(`rec-track-${btn.getAttribute('data-cat')}`);
        if (track) {
          const dir = btn.getAttribute('data-rec-scroll') === 'next' ? 340 : -340;
          track.scrollBy({ left: dir, behavior: 'smooth' });
        }
      });
    });
  }

  function openRecipeModal(recipeId) {
    const recipe = findRecipeById(recipeId);
    if (!recipe || !recipePageView || !modalBody) return;

    const items = [
      ...recipe.mainIngredients.map((ing, i) => ({
        key: `main-${i}`,
        group: 'main',
        checked: true,
        qty: ing.qty || 1,
        note: ing.note,
        product: matchProduct(ing.query)
      })),
      ...recipe.pantryIngredients.map((ing, i) => ({
        key: `pantry-${i}`,
        group: 'pantry',
        checked: false,
        qty: ing.qty || 1,
        note: ing.note,
        product: matchProduct(ing.query)
      }))
    ].filter(x => x.product !== null);

    function renderModalContent() {
      const selectedItems = items.filter(x => x.checked);
      const totalCount = selectedItems.reduce((sum, x) => sum + x.qty, 0);
      const totalPrice = selectedItems.reduce((sum, x) => sum + (x.product.price * x.qty), 0);
      const isSaved = savedIds.includes(recipe.id);

      const renderIngredientCard = (item) => {
        const hasDiscount = item.product.mrp && item.product.mrp > item.product.price;
        return `
          <div class="ft-ing-card ${item.checked ? 'is-selected' : ''}" data-key="${item.key}">
            <button type="button" class="ft-ing-check-btn ${item.checked ? 'checked' : ''}" data-toggle-key="${item.key}" aria-label="${item.checked ? 'Unselect item' : 'Select item'}">
              ${item.checked ? '✓' : ''}
            </button>
            <div class="ft-ing-img-wrap">
              <img src="${item.product.img}" alt="${item.product.name}">
            </div>
            <div class="ft-ing-stepper">
              <button type="button" class="ft-ing-qty-btn" data-ing-qty="dec" data-key="${item.key}" aria-label="Decrease quantity">−</button>
              <span class="ft-ing-qty-val">${item.qty}</span>
              <button type="button" class="ft-ing-qty-btn" data-ing-qty="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
            </div>
            <div class="ft-ing-note">${item.note}</div>
            <div class="ft-ing-prod-name">${item.product.name}</div>
            <div class="ft-ing-weight">${item.product.weight}</div>
            <div class="ft-ing-price-row">
              <span class="ft-ing-price">₹${item.product.price}</span>
              ${hasDiscount ? `<span class="ft-ing-mrp">₹${item.product.mrp}</span>` : ''}
            </div>
          </div>
        `;
      };

      const mainGroup = items.filter(x => x.group === 'main');
      const pantryGroup = items.filter(x => x.group === 'pantry');

      modalBody.innerHTML = `
        <!-- 1. Foodtown Split Recipe Hero -->
        <div class="ft-recipe-hero">
          <div class="ft-recipe-hero-left">
            <h2 class="ft-recipe-title">${recipe.title}</h2>
            <div class="ft-recipe-meta-pill">${recipe.time} &nbsp;•&nbsp; ${recipe.servings} servings &nbsp;•&nbsp; ${recipe.protein}</div>
          </div>
          <div class="ft-recipe-hero-right">
            <img src="${recipe.img}" alt="${recipe.title}" class="ft-recipe-hero-img">
            <div class="ft-recipe-hero-actions">
              <button type="button" class="ft-icon-circle-btn ${isSaved ? 'saved' : ''}" data-modal-save="${recipe.id}" aria-label="Save recipe">
                ${isSaved ? '♥' : '♡'}
              </button>
            </div>
          </div>
        </div>

        <!-- 2. Main Ingredients Horizontal Card Grid -->
        <div class="ft-recipe-section">
          <h3 class="ft-section-heading">Ingredients</h3>
          <p class="ft-section-helper">Suggestions are based on live Hyderabad Blinkit availability. Use the full ingredient list to confirm correct items and quantities.</p>
          <div class="ft-ing-grid">
            ${mainGroup.map(renderIngredientCard).join('')}
          </div>
        </div>

        <!-- 3. You may already have (Unchecked by default) -->
        ${pantryGroup.length ? `
          <div class="ft-recipe-section">
            <h3 class="ft-section-heading">You may already have</h3>
            <div class="ft-ing-grid">
              ${pantryGroup.map(renderIngredientCard).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 4. About this recipe -->
        <div class="ft-recipe-section">
          <h3 class="ft-section-heading">About this recipe</h3>
          <p class="ft-about-text">${recipe.about}</p>
        </div>

        <!-- 5. Ingredients List & Preparation (2-column) -->
        <div class="ft-recipe-section ft-bottom-two-col">
          <div>
            <h3 class="ft-section-heading">Ingredients List</h3>
            <ul class="ft-plain-ing-list">
              ${items.map(i => `<li>${i.note}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="ft-section-heading">Preparation</h3>
            <ol class="ft-prep-steps">
              ${recipe.steps.map((step, idx) => `
                <li>
                  <span class="ft-step-num">${idx + 1}</span>
                  <span>${step}</span>
                </li>
              `).join('')}
            </ol>
          </div>
        </div>

        <!-- 6. Sticky Bottom Bar ("Add X items to cart") -->
        <div class="ft-recipe-sticky-bar">
          <div class="ft-sticky-left">
            <img src="${recipe.img}" alt="${recipe.title}" class="ft-sticky-thumb">
            <span class="ft-sticky-title">${recipe.title}</span>
          </div>
          <button type="button" class="ft-bulk-add-btn" id="recipeBulkAddBtn" ${totalCount === 0 ? 'disabled' : ''}>
            Add ${totalCount} item${totalCount === 1 ? '' : 's'} to cart (₹${totalPrice.toLocaleString('en-IN')})
          </button>
        </div>
      `;
    }

    renderModalContent();

    modalBody.onclick = (e) => {
      const saveBtn = e.target.closest('[data-modal-save]');
      if (saveBtn) {
        toggleSaveRecipe(saveBtn.getAttribute('data-modal-save'));
        renderModalContent();
        return;
      }

      const toggleBtn = e.target.closest('[data-toggle-key]');
      if (toggleBtn) {
        const item = items.find(x => x.key === toggleBtn.getAttribute('data-toggle-key'));
        if (item) {
          item.checked = !item.checked;
          renderModalContent();
        }
        return;
      }

      const qtyBtn = e.target.closest('[data-ing-qty]');
      if (qtyBtn) {
        const item = items.find(x => x.key === qtyBtn.getAttribute('data-key'));
        if (item) {
          if (qtyBtn.getAttribute('data-ing-qty') === 'inc') {
            item.qty += 1;
            item.checked = true;
          } else if (item.qty > 1) {
            item.qty -= 1;
          }
          renderModalContent();
        }
        return;
      }

      if (e.target.id === 'recipeBulkAddBtn') {
        const selected = items.filter(x => x.checked && x.qty > 0);
        if (!selected.length) return;

        selected.forEach(item => {
          const p = item.product;
          if (typeof AppState !== 'undefined' && Array.isArray(AppState.cart)) {
            const existing = AppState.cart.find(c => c.id === p.id);
            if (existing) {
              existing.quantity += item.qty;
            } else {
              AppState.cart.push({
                id: p.id,
                name: p.name,
                weight: p.weight,
                price: Number(p.price) || 0,
                quantity: item.qty
              });
            }
          }
        });

        if (typeof saveCartToStorage === 'function') saveCartToStorage();
        if (typeof updateCartUI === 'function') updateCartUI();
        if (typeof showToast === 'function') {
          const count = selected.reduce((s, x) => s + x.qty, 0);
          showToast(`Added ${count} protein recipe items to your bag`);
        }
        closeRecipeModal();
        const searchEl = document.getElementById('essentialsHeroSearch');
        if (searchEl) searchEl.dispatchEvent(new Event('input'));
      }
    };

    if (storefrontShell) storefrontShell.style.display = 'none';
    if (searchStrip) searchStrip.style.display = 'none';
    recipePageView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeRecipeModal() {
    if (!recipePageView) return;
    recipePageView.style.display = 'none';
    if (storefrontShell) storefrontShell.style.display = '';
    if (searchStrip) searchStrip.style.display = '';
  }

  recipesMount.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-recipe]');
    if (saveBtn) {
      e.stopPropagation();
      toggleSaveRecipe(saveBtn.getAttribute('data-save-recipe'));
      return;
    }

    const openBtn = e.target.closest('[data-open-recipe]') || e.target.closest('.recipe-card');
    if (openBtn) {
      const id = openBtn.getAttribute('data-open-recipe') || openBtn.getAttribute('data-recipe-id');
      if (id) openRecipeModal(id);
    }
  });

  if (backFromRecipeBtn) {
    backFromRecipeBtn.addEventListener('click', closeRecipeModal);
  }

  injectRecipesSidebarLink();
  renderRecipesSection();
})();
