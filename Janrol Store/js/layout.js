// Janrol Store - Shared Storefront Header, Mobile Drawer, Newsletter & Footer Renderer
window.JanrolLayout = {
  renderHeader(activePage = "home", searchPlaceholder = "Search for products...") {
    const navItems = [
      { id: "home", label: "Home", href: "index.html" },
      { id: "men", label: "Men", href: "men.html" },
      { id: "women", label: "Women", href: "women.html" },
      { id: "kids", label: "Kids", href: "kids.html" },
      { id: "accessories", label: "Accessories", href: "accessories.html" },
      { id: "sale", label: "Sale", href: "sale.html" },
      { id: "contact", label: "Contact", href: "contact.html" }
    ];

    const navHtml = navItems.map(n => {
      const active = n.id === activePage
        ? "text-[#FF6B00] font-semibold border-b-2 border-[#FF6B00] py-2.5 inline-block"
        : "hover:text-[#FF6B00] py-2.5 inline-block transition";
      return `<li><a href="${n.href}" class="${active}">${n.label}</a></li>`;
    }).join("");

    const mobileNavHtml = navItems.map(n => {
      const active = n.id === activePage
        ? "bg-orange-50 text-[#FF6B00] font-semibold"
        : "hover:bg-slate-50 text-slate-700";
      return `<li><a href="${n.href}" class="block px-3 py-2 rounded-lg ${active}">${n.label}</a></li>`;
    }).join("");

    const headerMount = document.getElementById("store-header-mount");
    if (!headerMount) return;
    headerMount.innerHTML = `
      <!-- Top Announcement Bar -->
      <div class="bg-[#FF6B00] text-white text-xs">
        <div class="max-w-[1240px] mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2 font-medium">
            <i class="fa-solid fa-truck-fast text-[11px]"></i>
            <span>Free Delivery on Orders Above Rs. 2000</span>
          </div>
          <div class="flex items-center gap-3 text-white/95">
            <button type="button" onclick="JanrolStore.openTrackOrderModal()" class="hover:underline">Track Order</button>
            <span class="opacity-60">|</span>
            <a href="help.html" class="hover:underline">Help</a>
            <span class="opacity-60">|</span>
            <a href="help.html#returns" class="hover:underline">Returns</a>
            <span class="opacity-60 hidden sm:inline">|</span>
            <a href="seller.html" class="hover:underline hidden sm:inline font-semibold">Become a Seller</a>
          </div>
        </div>
      </div>

      <!-- Main Header -->
      <header class="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-2xs">
        <div class="max-w-[1240px] mx-auto px-4 py-3 flex items-center justify-between gap-3 md:gap-6">
          <div class="flex items-center gap-2.5 shrink-0">
            <button id="mobile-menu-btn" type="button" class="lg:hidden text-slate-700 hover:text-[#FF6B00] p-1.5 rounded-md border border-slate-200">
              <i class="fa-solid fa-bars text-lg"></i>
            </button>
            <a href="index.html" class="flex items-center gap-2 group">
              <span class="w-9 h-9 rounded-xl bg-[#FF6B00] flex items-center justify-center shadow-xs group-hover:scale-105 transition">
                <svg viewBox="0 0 24 24" class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M6 8h12l1 12H5L6 8z" fill="#FF6B00" stroke="#fff" stroke-linejoin="round"/>
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="#fff" stroke-linecap="round"/>
                  <path d="M9.5 13.5a3 3 0 0 0 5 0" stroke="#fff" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="text-xl font-extrabold tracking-tight text-[#0F1B2B]">Janrol Store</span>
            </a>
          </div>

          <form id="header-search-form" class="hidden md:flex flex-1 max-w-xl relative">
            <input id="header-search-input" type="text" autocomplete="off" placeholder="${searchPlaceholder}"
              class="w-full bg-[#F3F4F6] border border-slate-200 rounded-l-md px-4 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#FF6B00]" />
            <button type="submit" class="bg-[#FF6B00] hover:bg-[#EA580C] text-white px-5 rounded-r-md flex items-center justify-center transition">
              <i class="fa-solid fa-magnifying-glass text-sm"></i>
            </button>
            <div id="header-search-results" class="hidden absolute left-0 right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50"></div>
          </form>

          <div class="flex items-center gap-4 md:gap-5 shrink-0">
            <div data-auth-area>
              <a href="login.html" class="flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-[#FF6B00] transition whitespace-nowrap">
                <i class="fa-regular fa-user text-base"></i>
                <span>Login / Register</span>
              </a>
            </div>
            <a href="cart.html" class="relative flex items-center text-slate-800 hover:text-[#FF6B00] transition p-1" aria-label="Shopping Cart">
              <i class="fa-solid fa-cart-shopping text-xl"></i>
              <span data-cart-count class="absolute -top-1.5 -right-2 bg-[#EF4444] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-xs">0</span>
            </a>
          </div>
        </div>

        <nav class="bg-white border-t border-slate-100 hidden lg:block">
          <div class="max-w-[1240px] mx-auto px-4 flex items-center gap-7">
            <a href="index.html" class="w-[220px] shrink-0 bg-[#FF6B00] hover:bg-[#EA580C] text-white font-semibold text-sm px-4 py-2.5 flex items-center gap-3 transition">
              <i class="fa-solid fa-bars text-sm"></i>
              <span>All Categories</span>
            </a>
            <ul class="flex items-center gap-7 text-sm font-medium text-slate-700">${navHtml}</ul>
            <div class="ml-auto flex items-center gap-3 text-xs">
              <a href="account.html" class="text-slate-500 hover:text-[#FF6B00] font-medium transition"><i class="fa-regular fa-id-badge mr-1"></i>My Account</a>
              <span class="text-slate-300">|</span>
              <a href="admin.html" class="text-slate-500 hover:text-[#FF6B00] font-medium transition"><i class="fa-solid fa-chart-line mr-1"></i>Seller Dashboard</a>
            </div>
          </div>
        </nav>
      </header>

      <!-- Mobile Drawer -->
      <div id="mobile-drawer" class="fixed inset-0 z-50 hidden">
        <div id="mobile-drawer-backdrop" class="absolute inset-0 bg-black/50"></div>
        <div class="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl p-5 overflow-y-auto flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <span class="font-extrabold text-lg text-[#0F1B2B]">Janrol Store</span>
              <button id="mobile-drawer-close" class="text-slate-400 hover:text-slate-700"><i class="fa-solid fa-xmark text-xl"></i></button>
            </div>
            <ul class="mt-4 space-y-1 text-sm font-medium">${mobileNavHtml}</ul>
            <hr class="my-4 border-slate-100" />
            <ul class="space-y-1 text-sm">
              <li><a href="help.html" class="block px-3 py-2 rounded-lg hover:bg-slate-50">Help &amp; Support</a></li>
              <li><a href="account.html" class="block px-3 py-2 rounded-lg hover:bg-slate-50">Customer Account</a></li>
              <li><a href="admin.html" class="block px-3 py-2 rounded-lg hover:bg-slate-50">Merchant / Admin Panel</a></li>
              <li><a href="seller.html" class="block px-3 py-2 rounded-lg hover:bg-slate-50">Become a Seller</a></li>
            </ul>
          </div>
          <a href="login.html" class="mt-6 block text-center bg-[#FF6B00] text-white font-semibold py-2.5 rounded-lg text-sm">Login / Register</a>
        </div>
      </div>`;

    const drawer = document.getElementById("mobile-drawer");
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => drawer.classList.remove("hidden"));
    document.getElementById("mobile-drawer-close")?.addEventListener("click", () => drawer.classList.add("hidden"));
    document.getElementById("mobile-drawer-backdrop")?.addEventListener("click", () => drawer.classList.add("hidden"));
  },

  renderNewsletter(theme = "orange") {
    const mount = document.getElementById("store-newsletter-mount");
    if (!mount) return;
    const grad = theme === "pink"
      ? "from-[#EC4899] via-[#F472B6] to-[#FB7185]"
      : "from-[#FF8A00] via-[#FF7300] to-[#FF5500]";
    mount.innerHTML = `
      <section class="mt-6 rounded-xl bg-gradient-to-r ${grad} px-5 sm:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-sm">
        <div class="flex items-center gap-4 text-white">
          <div class="w-12 h-12 rounded-xl border-2 border-white/70 bg-white/15 flex items-center justify-center shrink-0">
            <i class="fa-regular fa-envelope text-2xl"></i>
          </div>
          <div>
            <h3 class="text-lg sm:text-xl font-extrabold leading-tight">Subscribe to Our Newsletter</h3>
            <p class="text-xs text-white/90 mt-0.5">Get the latest updates and offers directly to your inbox.</p>
          </div>
        </div>
        <div class="flex items-center gap-4 w-full lg:w-auto">
          <form data-newsletter-form class="flex flex-1 lg:w-[370px] shadow-sm">
            <input type="email" required placeholder="Enter your email address" class="flex-1 bg-white text-slate-800 text-xs sm:text-sm px-4 py-2.5 rounded-l-md focus:outline-none" />
            <button type="submit" class="bg-[#0F1B2B] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-r-md transition whitespace-nowrap">Subscribe</button>
          </form>
          <img src="Image/promo-gift-box.jpg" alt="Gift Offers" class="hidden sm:block h-16 w-20 object-cover rounded-lg shrink-0" />
        </div>
      </section>`;
  },

  renderFooter() {
    const mount = document.getElementById("store-footer-mount");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="bg-[#0F1B2B] text-slate-300 pt-10 pb-6 mt-8">
        <div class="max-w-[1240px] mx-auto px-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-slate-800">
            <div>
              <a href="index.html" class="flex items-center gap-2.5">
                <span class="w-10 h-10 rounded-xl bg-[#FF6B00] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="2.2">
                    <path d="M6 8h12l1 12H5L6 8z" fill="#FF6B00" stroke="#fff" stroke-linejoin="round"/>
                    <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="#fff" stroke-linecap="round"/>
                    <path d="M9.5 13.5a3 3 0 0 0 5 0" stroke="#fff" stroke-linecap="round"/>
                  </svg>
                </span>
                <div>
                  <span class="text-lg font-extrabold text-white block leading-none">Janrol Store</span>
                  <span class="text-[11px] text-slate-400">Shop Smart, Live Better</span>
                </div>
              </a>
              <div class="flex items-center gap-2.5 mt-5">
                <a href="#" class="w-8 h-8 rounded-full bg-white text-[#0F1B2B] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center text-sm transition"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="#" class="w-8 h-8 rounded-full bg-white text-[#0F1B2B] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center text-sm transition"><i class="fa-brands fa-youtube"></i></a>
                <a href="#" class="w-8 h-8 rounded-full bg-white text-[#0F1B2B] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center text-sm transition"><i class="fa-brands fa-instagram"></i></a>
                <a href="#" class="w-8 h-8 rounded-full bg-white text-[#0F1B2B] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center text-sm transition"><i class="fa-brands fa-tiktok"></i></a>
                <a href="#" class="w-8 h-8 rounded-full bg-white text-[#0F1B2B] hover:bg-[#FF6B00] hover:text-white flex items-center justify-center text-sm transition"><i class="fa-brands fa-x-twitter"></i></a>
              </div>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white mb-3">Quick Links</h4>
              <ul class="space-y-2 text-xs text-slate-300">
                <li><a href="index.html" class="hover:text-[#FF6B00] transition">Home</a></li>
                <li><a href="men.html" class="hover:text-[#FF6B00] transition">Men</a></li>
                <li><a href="women.html" class="hover:text-[#FF6B00] transition">Women</a></li>
                <li><a href="kids.html" class="hover:text-[#FF6B00] transition">Kids</a></li>
                <li><a href="accessories.html" class="hover:text-[#FF6B00] transition">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white mb-3">Customer Service</h4>
              <ul class="space-y-2 text-xs text-slate-300">
                <li><button type="button" onclick="JanrolStore.openTrackOrderModal()" class="hover:text-[#FF6B00] transition">Track Order</button></li>
                <li><a href="help.html#returns" class="hover:text-[#FF6B00] transition">Returns</a></li>
                <li><a href="help.html" class="hover:text-[#FF6B00] transition">Shipping</a></li>
                <li><a href="help.html#faqs" class="hover:text-[#FF6B00] transition">FAQs</a></li>
                <li><a href="contact.html" class="hover:text-[#FF6B00] transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white mb-3">About Us</h4>
              <ul class="space-y-2 text-xs text-slate-300">
                <li><a href="seller.html" class="hover:text-[#FF6B00] transition">Sell on Janrol Store</a></li>
                <li><a href="contact.html" class="hover:text-[#FF6B00] transition">About Janrol Store</a></li>
                <li><a href="help.html" class="hover:text-[#FF6B00] transition">Privacy Policy</a></li>
                <li><a href="help.html" class="hover:text-[#FF6B00] transition">Terms &amp; Conditions</a></li>
                <li><a href="help.html" class="hover:text-[#FF6B00] transition">Help</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-bold text-white mb-3">Download Our App</h4>
              <div class="flex items-center gap-2">
                <a href="#" class="bg-black border border-slate-700 hover:border-slate-500 rounded-md px-2.5 py-1.5 flex items-center gap-2 transition">
                  <i class="fa-brands fa-google-play text-emerald-400 text-base"></i>
                  <div class="leading-none"><span class="text-[8px] uppercase text-slate-400 block">Get it on</span><span class="text-[11px] font-bold text-white">Google Play</span></div>
                </a>
                <a href="#" class="bg-black border border-slate-700 hover:border-slate-500 rounded-md px-2.5 py-1.5 flex items-center gap-2 transition">
                  <i class="fa-brands fa-apple text-white text-lg"></i>
                  <div class="leading-none"><span class="text-[8px] text-slate-400 block">Download on the</span><span class="text-[11px] font-bold text-white">App Store</span></div>
                </a>
              </div>
              <div class="flex items-center gap-2 mt-3">
                <span class="bg-white text-[#1A1F71] font-black text-xs px-2.5 py-1 rounded">VISA</span>
                <span class="bg-white px-2.5 py-1 rounded flex items-center">
                  <span class="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block"></span>
                  <span class="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90"></span>
                </span>
                <span class="bg-white text-[#003087] font-extrabold text-xs px-2.5 py-1 rounded">PayPal</span>
              </div>
            </div>
          </div>
          <div class="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <p>© 2026 Janrol Store. All rights reserved.</p>
            <p>Made with <span class="text-red-500">♥</span> for our customers</p>
          </div>
        </div>
      </footer>`;
  }
};
