// Janrol Store - Shared Storefront Interactivity, Cart, Wishlist, Auth & UI Helpers
(function () {
  const CART_KEY = "janrol_cart";
  const WISHLIST_KEY = "janrol_wishlist";
  const USER_KEY = "janrol_user";

  const DEFAULT_WISHLIST = [
    { id: "tech-earbuds-white", name: "Wireless Earbuds Bluetooth 5.3", price: 2499, oldPrice: 3999, rating: 4.5, image: "Image/prod-earbuds-white.jpg" },
    { id: "acc-backpack-black", name: "Laptop Backpack 15.6 Inch", price: 1999, oldPrice: 2999, rating: 4.5, image: "Image/prod-black-backpack.jpg" },
    { id: "acc-black-watch", name: "Smart Watch Fitness Tracker", price: 5499, oldPrice: 7999, rating: 4.5, image: "Image/prod-black-watch.jpg" },
    { id: "home-sneakers-white", name: "Running Shoes for Men", price: 3499, oldPrice: 5499, rating: 4.5, image: "Image/prod-white-sneakers.jpg" }
  ];

  window.JanrolStore = {
    getCart() {
      try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
      } catch {
        return [];
      }
    },
    saveCart(cart) {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      this.updateHeaderBadges();
    },
    addToCart(productId, qty = 1, variant = "") {
      const map = window.JANROL_DATA?.allProductsMap || {};
      const prod = map[productId];
      if (!prod) return;
      const cart = this.getCart();
      const existing = cart.find(item => item.id === productId && item.variant === variant);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          id: prod.id,
          name: prod.name,
          price: prod.price,
          oldPrice: prod.oldPrice || Math.round(prod.price * 1.3),
          discount: prod.discount || 25,
          image: prod.image,
          variant: variant || "Standard",
          qty: qty,
          selected: true
        });
      }
      this.saveCart(cart);
      this.showToast(`Added "${prod.name}" to cart`);
    },
    seedDemoCartIfEmpty() {
      if (this.getCart().length === 0) {
        const demo = [
          {
            id: "nike-af1-men",
            name: "Nike Air Force 1 Men's Sports Shoes",
            price: 2999,
            oldPrice: 4599,
            discount: 35,
            image: "Image/prod-nike-af1.jpg",
            variant: "Size: 42 | Color: Black & White",
            qty: 1,
            selected: true
          },
          {
            id: "acc-backpack-black",
            name: "Laptop Backpack",
            price: 1499,
            oldPrice: 1999,
            discount: 25,
            image: "Image/prod-black-backpack.jpg",
            variant: "Color: Black",
            qty: 1,
            selected: true
          }
        ];
        this.saveCart(demo);
      }
    },
    getWishlist() {
      try {
        const stored = localStorage.getItem(WISHLIST_KEY);
        return stored ? JSON.parse(stored) : DEFAULT_WISHLIST;
      } catch {
        return DEFAULT_WISHLIST;
      }
    },
    saveWishlist(list) {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    },
    toggleWishlist(productId) {
      const map = window.JANROL_DATA?.allProductsMap || {};
      const prod = map[productId];
      if (!prod) return false;
      let list = this.getWishlist();
      const exists = list.some(i => i.id === productId);
      if (exists) {
        list = list.filter(i => i.id !== productId);
        this.showToast("Removed from Wishlist");
      } else {
        list.unshift({
          id: prod.id,
          name: prod.name,
          price: prod.price,
          oldPrice: prod.oldPrice,
          rating: prod.rating || 4.5,
          image: prod.image
        });
        this.showToast("Saved to Wishlist");
      }
      this.saveWishlist(list);
      return !exists;
    },
    getUser() {
      try {
        return JSON.parse(localStorage.getItem(USER_KEY));
      } catch {
        return null;
      }
    },
    loginUser(userObj) {
      localStorage.setItem(USER_KEY, JSON.stringify(userObj));
      this.updateAuthUI();
    },
    logoutUser() {
      localStorage.removeItem(USER_KEY);
      this.updateAuthUI();
    },
    formatRs(num) {
      return "Rs. " + Number(num).toLocaleString("en-IN");
    },
    updateHeaderBadges() {
      const cart = this.getCart();
      const count = cart.reduce((sum, i) => sum + (i.qty || 1), 0);
      document.querySelectorAll("[data-cart-count]").forEach(el => {
        el.textContent = count;
      });
    },
    updateAuthUI() {
      const user = this.getUser();
      document.querySelectorAll("[data-auth-area]").forEach(el => {
        if (user) {
          const isMerchant = user.role === "merchant" || user.role === "admin";
          const targetHref = isMerchant ? "admin.html" : "account.html";
          const firstName = (user.name || "Roshan").split(" ")[0];
          el.innerHTML = `
            <div class="relative group">
              <a href="${targetHref}" class="flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#FF6B00] transition">
                <i class="fa-regular fa-user text-base"></i>
                <span>Hello, ${firstName}</span>
                <i class="fa-solid fa-chevron-down text-[10px] text-slate-500"></i>
              </a>
              <div class="hidden group-hover:block absolute right-0 top-full pt-2 w-48 z-50">
                <div class="bg-white rounded-xl shadow-lg border border-slate-100 py-2 text-sm">
                  <a href="account.html" class="block px-4 py-2 hover:bg-orange-50 hover:text-[#FF6B00]"><i class="fa-regular fa-circle-user mr-2"></i>My Account</a>
                  <a href="account.html#orders" class="block px-4 py-2 hover:bg-orange-50 hover:text-[#FF6B00]"><i class="fa-solid fa-box mr-2"></i>My Orders</a>
                  <a href="account.html#wishlist" class="block px-4 py-2 hover:bg-orange-50 hover:text-[#FF6B00]"><i class="fa-regular fa-heart mr-2"></i>My Wishlist</a>
                  <a href="admin.html" class="block px-4 py-2 hover:bg-orange-50 hover:text-[#FF6B00]"><i class="fa-solid fa-store mr-2"></i>Seller / Admin Panel</a>
                  <hr class="my-1 border-slate-100">
                  <button onclick="JanrolStore.logoutUser(); location.reload();" class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"><i class="fa-solid fa-right-from-bracket mr-2"></i>Logout</button>
                </div>
              </div>
            </div>`;
        } else {
          el.innerHTML = `
            <a href="login.html" class="flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#FF6B00] transition whitespace-nowrap">
              <i class="fa-regular fa-user text-base"></i>
              <span>Login / Register</span>
            </a>`;
        }
      });
    },
    renderProductCard(p, options = {}) {
      const showAddBtn = options.showAddBtn || false;
      const topBadge = options.topBadge || false;
      return `
        <div class="product-card bg-white rounded-lg border border-slate-100 p-2.5 flex flex-col justify-between group relative cursor-pointer" onclick="window.location.href='product.html?id=${p.id}'">
          <div>
            <div class="relative bg-[#F8F9FA] rounded-md overflow-hidden aspect-[4/3] mb-2.5 flex items-center justify-center">
              <img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain p-1">
              ${topBadge ? `<span class="absolute top-1.5 right-1.5 bg-[#E11D48] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">-${p.discount}%</span>` : ""}
              <button type="button" onclick="event.stopPropagation(); JanrolStore.addToCart('${p.id}')" title="Quick Add to Cart"
                class="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-1.5 right-1.5 bg-[#FF6B00] hover:bg-[#EA580C] text-white w-7 h-7 rounded-full flex items-center justify-center shadow-md text-xs">
                <i class="fa-solid fa-cart-plus"></i>
              </button>
            </div>
            <div class="flex items-center gap-1.5 flex-wrap leading-tight">
              <span class="text-[13px] font-bold text-slate-900">Rs. ${p.price.toLocaleString("en-IN")}</span>
              <span class="text-[10px] text-slate-400 line-through">Rs. ${p.oldPrice.toLocaleString("en-IN")}</span>
              ${!topBadge ? `<span class="bg-[#EF4444] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">${p.discount}% OFF</span>` : ""}
            </div>
            <div class="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
              <i class="fa-solid fa-star text-amber-400 text-[10px]"></i>
              <span class="font-medium text-slate-600">${p.rating}</span>
              <span>(${p.reviews})</span>
            </div>
          </div>
          ${showAddBtn ? `
            <button type="button" onclick="event.stopPropagation(); JanrolStore.addToCart('${p.id}')"
              class="mt-2.5 w-full bg-[#FF6B00] hover:bg-[#EA580C] text-white text-xs font-semibold py-1.5 rounded-md transition">
              Add to Cart
            </button>` : ""}
        </div>`;
    },
    showToast(message) {
      let toast = document.getElementById("janrol-toast");
      if (!toast) {
        toast = document.createElement("div");
        toast.id = "janrol-toast";
        toast.className = "fixed bottom-5 right-5 z-[100] bg-[#0F1B2B] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm font-medium border border-slate-700 translate-y-16 opacity-0";
        document.body.appendChild(toast);
      }
      toast.innerHTML = `<span class="w-6 h-6 rounded-full bg-[#FF6B00] flex items-center justify-center text-xs"><i class="fa-solid fa-check"></i></span><span>${message}</span>`;
      requestAnimationFrame(() => {
        toast.classList.remove("translate-y-16", "opacity-0");
      });
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => {
        toast.classList.add("translate-y-16", "opacity-0");
      }, 2600);
    },
    openTrackOrderModal() {
      let modal = document.getElementById("track-order-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "track-order-modal";
        modal.className = "fixed inset-0 z-[90] bg-black/50 backdrop-blur-xs hidden items-center justify-center p-4";
        modal.innerHTML = `
          <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button onclick="document.getElementById('track-order-modal').classList.add('hidden'); document.getElementById('track-order-modal').classList.remove('flex');" class="absolute top-4 right-4 text-slate-400 hover:text-slate-700"><i class="fa-solid fa-xmark text-lg"></i></button>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-full bg-orange-100 text-[#FF6B00] flex items-center justify-center"><i class="fa-solid fa-truck-fast"></i></div>
              <div>
                <h3 class="font-bold text-slate-900">Track Your Order</h3>
                <p class="text-xs text-slate-500">Enter your Order ID (e.g. #ORD12344)</p>
              </div>
            </div>
            <div class="flex gap-2 mb-4">
              <input id="track-input" type="text" value="#ORD12344" placeholder="#ORD12344" class="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#FF6B00]">
              <button id="track-submit" class="bg-[#FF6B00] hover:bg-[#EA580C] text-white px-4 py-2 rounded-lg text-sm font-semibold">Track</button>
            </div>
            <div id="track-result" class="bg-slate-50 rounded-xl p-4 text-xs space-y-2 border border-slate-100">
              <div class="flex justify-between font-semibold text-slate-800"><span>Order #ORD12344</span><span class="text-sky-600">Shipped</span></div>
              <p class="text-slate-500">Laptop Backpack 15.6 Inch • Kathmandu Hub</p>
              <div class="flex items-center gap-2 pt-1 text-[11px] text-emerald-600 font-medium"><i class="fa-solid fa-circle-check"></i> Expected delivery within 24 hours</div>
            </div>
          </div>`;
        document.body.appendChild(modal);
        modal.querySelector("#track-submit").addEventListener("click", () => {
          const val = modal.querySelector("#track-input").value.trim() || "#ORD12344";
          modal.querySelector("#track-result").innerHTML = `
            <div class="flex justify-between font-semibold text-slate-800"><span>Order ${val}</span><span class="text-emerald-600">In Transit</span></div>
            <p class="text-slate-500">Dispatched from Janrol Store Fulfillment Center, Kathmandu.</p>
            <div class="flex items-center gap-2 pt-1 text-[11px] text-[#FF6B00] font-medium"><i class="fa-solid fa-location-dot"></i> Out for delivery to your address</div>`;
        });
      }
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    },
    initSearch(inputEl, resultsEl) {
      if (!inputEl) return;
      inputEl.addEventListener("input", () => {
        const q = inputEl.value.trim().toLowerCase();
        if (!resultsEl) return;
        if (!q) {
          resultsEl.classList.add("hidden");
          return;
        }
        const all = Object.values(window.JANROL_DATA?.allProductsMap || {});
        const matches = all.filter(p => p.name.toLowerCase().includes(q) || (p.category || "").toLowerCase().includes(q)).slice(0, 6);
        if (matches.length === 0) {
          resultsEl.innerHTML = `<div class="p-3 text-xs text-slate-500 text-center">No products found for "${q}"</div>`;
        } else {
          resultsEl.innerHTML = matches.map(p => `
            <a href="product.html?id=${p.id}" class="flex items-center gap-3 px-3 py-2 hover:bg-orange-50 transition">
              <img src="${p.image}" alt="${p.name}" class="w-10 h-10 object-contain rounded bg-slate-50">
              <div class="flex-1 min-w-0">
                <p class="text-xs font-semibold text-slate-800 truncate">${p.name}</p>
                <p class="text-[11px] text-[#FF6B00] font-bold">Rs. ${p.price.toLocaleString("en-IN")}</p>
              </div>
              <span class="text-[10px] text-slate-400">${p.category}</span>
            </a>`).join("");
        }
        resultsEl.classList.remove("hidden");
      });
      document.addEventListener("click", (e) => {
        if (resultsEl && !inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
          resultsEl.classList.add("hidden");
        }
      });
    },
    initCommon() {
      this.updateHeaderBadges();
      this.updateAuthUI();
      const searchInput = document.getElementById("header-search-input");
      const searchResults = document.getElementById("header-search-results");
      this.initSearch(searchInput, searchResults);

      const searchForm = document.getElementById("header-search-form");
      if (searchForm && searchInput) {
        searchForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const q = searchInput.value.trim().toLowerCase();
          if (!q) return;
          const all = Object.values(window.JANROL_DATA?.allProductsMap || {});
          const first = all.find(p => p.name.toLowerCase().includes(q));
          if (first) {
            window.location.href = `product.html?id=${first.id}`;
          } else {
            this.showToast(`No exact match for "${q}"`);
          }
        });
      }

      // Newsletter forms
      document.querySelectorAll("[data-newsletter-form]").forEach(form => {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const input = form.querySelector("input[type='email']");
          if (input && input.value.trim()) {
            this.showToast("Subscribed to Janrol Store newsletter!");
            input.value = "";
          }
        });
      });
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.JanrolStore.initCommon();
  });
})();
