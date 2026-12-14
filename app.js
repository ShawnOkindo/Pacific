(function () {
  const { products, categories, formatPrice, categoryLabel } = PNWX;

  // ---- Cart (localStorage) ----
  const CART_KEY = "pnwx-cart";

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(lines) {
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
    updateCartBadge();
  }

  function cartCount(lines) {
    return lines.reduce((n, l) => n + l.qty, 0);
  }

  function addToCart(slug) {
    const lines = loadCart();
    const hit = lines.find((l) => l.slug === slug);
    if (hit) hit.qty += 1;
    else lines.push({ slug, qty: 1 });
    saveCart(lines);
  }

  function setQty(slug, qty) {
    let lines = loadCart();
    if (qty <= 0) lines = lines.filter((l) => l.slug !== slug);
    else {
      lines = lines.map((l) => (l.slug === slug ? { ...l, qty } : l));
    }
    saveCart(lines);
  }

  function removeFromCart(slug) {
    saveCart(loadCart().filter((l) => l.slug !== slug));
  }

  function clearCart() {
    saveCart([]);
  }

  function updateCartBadge() {
    const count = cartCount(loadCart());
    const badge = document.getElementById("cart-badge");
    const mobileLink = document.getElementById("mobile-cart-link");
    if (badge) {
      if (count > 0) {
        badge.hidden = false;
        badge.textContent = String(count);
      } else {
        badge.hidden = true;
      }
    }
    if (mobileLink) mobileLink.textContent = `Quote cart (${count})`;
  }

  // ---- Product media helper ----
  function productMediaHTML(product) {
    if (product.image) {
      return `<div class="product-media"><img src="${product.image}" alt="" /></div>`;
    }
    const part = product.sku.split("-")[1] || product.sku;
    return `<div class="product-media"><div class="product-media-fallback">
      <p class="sku-part">${part}</p>
      <p class="lead-part">${product.lead}</p>
    </div></div>`;
  }

  function productCardHTML(product) {
    return `
      <a href="#/product/${product.slug}" class="product-card" data-link>
        ${productMediaHTML(product)}
        <div class="product-body">
          <p class="product-cat">${categoryLabel(product.category)}</p>
          <h3 class="product-name">${product.name}</h3>
          <p class="product-blurb">${product.blurb}</p>
          <div class="product-meta">
            <span class="product-lead">${product.lead}</span>
            <span class="product-price">${formatPrice(product.price)}</span>
          </div>
        </div>
      </a>`;
  }

  // ---- Pages ----
  function renderHome() {
    const featuredSlugs = [
      "revolution-comfort-apron",
      "line-pair-phantom",
      "mobile-lead-barrier",
      "antiscatter-grid",
    ];
    const featured = products.filter((p) => featuredSlugs.includes(p.slug));
    const cats = categories.filter((c) => c.id !== "all");

    return `
      <section class="hero">
        <div class="hero-inner">
          <div>
            <p class="hero-kicker">Our Products</p>
            <h1>Reliable X-Ray Apparels with exemplary customer service</h1>
            <p class="hero-lead">
              Lead apparel, QC phantoms, barriers, and imaging accessories.
            </p>
            <div class="hero-actions">
              <a href="#/catalog" class="btn btn-teal" data-link>
                Open the catalog
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#/catalog?cat=lead" class="btn btn-outline" data-link>Lead apparel</a>
            </div>
          </div>
          <dl class="stat-grid">
            <div class="stat-cell"><dt>28+</dt><dd>years supplying rooms</dd></div>
            <div class="stat-cell"><dt>5,000+</dt><dd>active stock numbers</dd></div>
            <div class="stat-cell"><dt>2 days</dt><dd>typical apron dispatch</dd></div>
            <div class="stat-cell"><dt>OR</dt><dd>Gresham, Pacific time</dd></div>
          </dl>
        </div>
      </section>

      <section class="page" style="padding-bottom:1rem">
        <div class="section-head">
          <h2>Shop by need</h2>
          <a href="#/catalog" data-link>All products</a>
        </div>
        <div class="cat-grid">
          ${cats
            .map(
              (c) => `
            <a href="#/catalog?cat=${c.id}" class="cat-card" data-link>
              <p>${c.label}</p>
              <p>${c.note}</p>
            </a>`
            )
            .join("")}
        </div>
      </section>

      <section class="page" style="padding-top:0;padding-bottom:1rem">
        <h2 class="font-display" style="margin:0;font-size:1.875rem">Frequently specified</h2>
        <div class="product-grid cols-4">
          ${featured.map(productCardHTML).join("")}
        </div>
      </section>

      <section class="trust-grid">
        <article class="trust-card">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
          </svg>
          <h3>Ready to ship	</h3>
          <p>Popular aprons, vests, and QC tools are stocked in Oregon, with typical apron dispatch in 2 business days.</p>
        </article>
        <article class="trust-card">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>
          </svg>
          <h3>Specs up front</h3>
          <p>Lead equivalence, sizes, and key specifications are shown on every product card, so you can compare before you request a quote.</p>
        </article>
        <article class="trust-card">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <h3>Contact us</h3>
          <p>800-827-9729, weekdays 8–5 Pacific. Talk to a team that has supplied imaging rooms for over 28 years.</p>
        </article>
      </section>`;
  }

  function renderCatalog(params) {
    const q = (params.get("q") || "").trim();
    const cat = params.get("cat") || "all";
    const query = q.toLowerCase();

    const filtered = products.filter((p) => {
      const catOk = cat === "all" || p.category === cat;
      const text = `${p.name} ${p.blurb} ${p.sku} ${p.lead}`.toLowerCase();
      const qOk = !query || text.includes(query);
      return catOk && qOk;
    });

    const chips = categories
      .map((c) => {
        const active = cat === c.id ? " active" : "";
        return `<button type="button" class="filter-chip${active}" data-cat="${c.id}">${c.label}</button>`;
      })
      .join("");

    const body =
      filtered.length === 0
        ? `<p class="empty-state">Nothing matches. Clear the search or pick another department.</p>`
        : `<div class="product-grid cols-3">${filtered.map(productCardHTML).join("")}</div>`;

    return `
      <main class="page">
        <h1 class="font-display" style="margin:0;font-size:2.25rem">Catalog</h1>
        <p class="text-muted" style="margin:0.5rem 0 0;max-width:36rem">
          ${q ? `Results for “${escapeHTML(q)}”.` : "Filter by department, or search by name, SKU, or protection level."}
        </p>
        <div class="filter-row" id="filter-row">${chips}</div>
        ${body}
      </main>`;
  }

  function renderProduct(slug) {
    const product = products.find((p) => p.slug === slug);
    if (!product) {
      return `
        <main class="page" style="padding-top:4rem">
          <h1 class="font-display" style="font-size:2.25rem;margin:0">Not in this catalog</h1>
          <a href="#/catalog" class="text-teal" style="display:inline-block;margin-top:1rem" data-link>Back to catalog</a>
        </main>`;
    }

    const related = products
      .filter((p) => p.category === product.category && p.slug !== product.slug)
      .slice(0, 3);

    const specs = product.specs
      .map((s) => `<li>${escapeHTML(s)}</li>`)
      .join("");

    const relatedHTML =
      related.length > 0
        ? `<section style="margin-top:3.5rem">
            <h2 class="font-display" style="font-size:1.5rem;margin:0">Same department</h2>
            <div class="product-grid cols-3" style="margin-top:1rem">
              ${related.map(productCardHTML).join("")}
            </div>
          </section>`
        : "";

    return `
      <main class="page">
        <p class="breadcrumb">
          <a href="#/catalog?cat=${product.category}" data-link>${categoryLabel(product.category)}</a>
          <span> / ${product.sku}</span>
        </p>
        <div class="detail-grid">
          <div class="detail-media">${productMediaHTML(product)}</div>
          <div>
            <h1 class="detail-title">${product.name}</h1>
            <p class="text-muted" style="margin:0.75rem 0 0">${product.blurb}</p>
            <p class="detail-price">${formatPrice(product.price)}</p>
            <p class="detail-price-note">List price · quote before purchase</p>
            <ul class="spec-list">${specs}</ul>
            <button type="button" class="btn btn-teal" style="margin-top:1.5rem" id="add-to-quote" data-slug="${product.slug}">
              Add to quote
            </button>
          </div>
        </div>
        ${relatedHTML}
      </main>`;
  }

  function renderCart() {
    const lines = loadCart();
    const rows = lines
      .map((l) => {
        const product = products.find((p) => p.slug === l.slug);
        return product ? { product, qty: l.qty } : null;
      })
      .filter(Boolean);

    const total = rows.reduce((n, r) => n + r.product.price * r.qty, 0);

    if (window.__cartSent) {
      return `
        <main class="page" style="max-width:48rem">
          <h1 class="font-display" style="font-size:2.25rem;margin:0">Quote cart</h1>
          <p class="text-muted" style="margin:0.5rem 0 0">A readable list for sales — not a payment form. Prices stay on the page.</p>
          <div class="cart-sent">
            <h2 class="font-display" style="font-size:1.5rem;margin:0">Quote request noted</h2>
            <p class="text-muted" style="margin:0.5rem 0 0;font-size:0.875rem">
              In the live business this would go to sales@pnwx.com. This prototype keeps the request on your device and clears the cart.
            </p>
            <a href="#/catalog" class="text-teal" style="display:inline-block;margin-top:1rem" data-link>Return to catalog</a>
          </div>
        </main>`;
    }

    if (rows.length === 0) {
      return `
        <main class="page" style="max-width:48rem">
          <h1 class="font-display" style="font-size:2.25rem;margin:0">Quote cart</h1>
          <p class="text-muted" style="margin:0.5rem 0 0">A readable list for sales — not a payment form. Prices stay on the page.</p>
          <div class="cart-empty">
            <p style="margin:0">Your quote is empty.</p>
            <a href="#/catalog" class="text-teal" style="display:inline-block;margin-top:0.75rem" data-link>Browse the catalog</a>
          </div>
        </main>`;
    }

    const items = rows
      .map(
        ({ product, qty }) => `
      <li>
        <div class="cart-item-info">
          <a href="#/product/${product.slug}" data-link>${product.name}</a>
          <p>${product.sku} · ${formatPrice(product.price)}</p>
        </div>
        <label class="cart-qty">
          Qty
          <input type="number" min="1" max="99" value="${qty}" data-qty-slug="${product.slug}" />
        </label>
        <p class="cart-line-total">${formatPrice(product.price * qty)}</p>
        <button type="button" class="cart-remove" data-remove="${product.slug}">Remove</button>
      </li>`
      )
      .join("");

    return `
      <main class="page" style="max-width:48rem">
        <h1 class="font-display" style="font-size:2.25rem;margin:0">Quote cart</h1>
        <p class="text-muted" style="margin:0.5rem 0 0">A readable list for sales — not a payment form. Prices stay on the page.</p>
        <ul class="cart-list">${items}</ul>
        <div class="cart-footer">
          <p class="cart-total">List total ${formatPrice(total)}</p>
          <div class="cart-actions">
            <button type="button" class="btn btn-ghost" id="cart-clear">Clear</button>
            <button type="button" class="btn btn-teal" id="cart-request">Request quote</button>
          </div>
        </div>
      </main>`;
  }

  // ---- Routing ----
  function parseHash() {
    const raw = location.hash.slice(1) || "/";
    const [pathPart, queryPart] = raw.split("?");
    const path = pathPart || "/";
    const params = new URLSearchParams(queryPart || "");
    return { path, params };
  }

  function escapeHTML(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const { path, params } = parseHash();
    const main = document.getElementById("main");
    window.__cartSent = window.__cartSent || false;

    // Reset sent flag when leaving cart
    if (!path.startsWith("/cart")) window.__cartSent = false;

    let html = "";
    if (path === "/" || path === "") {
      html = renderHome();
    } else if (path === "/catalog") {
      html = renderCatalog(params);
    } else if (path.startsWith("/product/")) {
      const slug = path.slice("/product/".length);
      html = renderProduct(slug);
    } else if (path === "/cart") {
      html = renderCart();
    } else {
      html = `
        <main class="page">
          <h1 class="font-display" style="font-size:2.25rem">Page not found</h1>
          <a href="#/" class="text-teal" data-link>Go home</a>
        </main>`;
    }

    main.innerHTML = html;
    bindPageEvents();
    updateCartBadge();
    closeMobileMenu();
    window.scrollTo(0, 0);
  }

  function bindPageEvents() {
    // Internal links
    document.querySelectorAll("[data-link]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          location.hash = href.slice(1);
        }
      });
    });

    // Catalog filters
    const filterRow = document.getElementById("filter-row");
    if (filterRow) {
      filterRow.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        const cat = btn.getAttribute("data-cat");
        const { params } = parseHash();
        const q = params.get("q") || "";
        location.hash = `/catalog?q=${encodeURIComponent(q)}&cat=${cat}`;
      });
    }

    // Add to quote
    const addBtn = document.getElementById("add-to-quote");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        addToCart(addBtn.getAttribute("data-slug"));
        addBtn.textContent = "Added";
        setTimeout(() => {
          addBtn.textContent = "Add to quote";
        }, 1200);
      });
    }

    // Cart qty
    document.querySelectorAll("[data-qty-slug]").forEach((input) => {
      input.addEventListener("change", () => {
        const slug = input.getAttribute("data-qty-slug");
        const qty = Number(input.value) || 1;
        setQty(slug, qty);
        render();
      });
    });

    // Cart remove
    document.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(btn.getAttribute("data-remove"));
        render();
      });
    });

    // Cart clear / request
    const clearBtn = document.getElementById("cart-clear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        clearCart();
        render();
      });
    }
    const requestBtn = document.getElementById("cart-request");
    if (requestBtn) {
      requestBtn.addEventListener("click", () => {
        clearCart();
        window.__cartSent = true;
        render();
      });
    }
  }

  // ---- Header search & mobile menu ----
  function closeMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    if (menu) menu.hidden = true;
  }

  function openMobileMenu() {
    const menu = document.getElementById("mobile-menu");
    if (menu) menu.hidden = false;
  }

  function setupChrome() {
    // Populate mobile category links
    const mobileCats = document.getElementById("mobile-cats");
    if (mobileCats) {
      mobileCats.innerHTML = categories
        .filter((c) => c.id !== "all")
        .map(
          (c) =>
            `<a href="#/catalog?cat=${c.id}" class="cat-link" data-link>${c.label}</a>`
        )
        .join("");
    }

    // Desktop search
    const headerSearch = document.getElementById("header-search");
    if (headerSearch) {
      headerSearch.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("site-search").value.trim();
        location.hash = `/catalog?q=${encodeURIComponent(q)}&cat=all`;
      });
    }

    // Mobile search
    const mobileForm = document.getElementById("mobile-search-form");
    if (mobileForm) {
      mobileForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const q = document.getElementById("mobile-search").value.trim();
        closeMobileMenu();
        location.hash = `/catalog?q=${encodeURIComponent(q)}&cat=all`;
      });
    }

    // Menu toggle
    document.getElementById("menu-toggle")?.addEventListener("click", openMobileMenu);
    document.getElementById("menu-close")?.addEventListener("click", closeMobileMenu);

    // Mobile nav links close menu (delegated via data-link + render)
    document.getElementById("mobile-nav")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-link]")) closeMobileMenu();
    });
  }

  // ---- Boot ----
  window.addEventListener("hashchange", render);
  setupChrome();
  updateCartBadge();
  render();
})();
