/* Iyangar's Bakery - Core JavaScript Logic */

// --- 1. PRODUCT DATABASE & DYNAMIC GENERATOR ---

// Raw product lists as specified by the user
const rawProductsData = {
  "Fresh Bread": [
    "Milk Bread", "White Bread", "Brown Bread", "Whole Wheat Bread", "Sandwich Bread", 
    "Garlic Bread", "Cheese Garlic Bread", "Fruit Bread", "Butter Bread", "Coconut Bread", 
    "Bun Maska", "Pav", "Burger Bun", "Hot Dog Bun", "Multigrain Bread", "Breadsticks", 
    "French Baguette", "Sourdough Bread"
  ],
  "Cakes": [
    "Chocolate Truffle Cake", "Belgian Chocolate Cake", "Dark Chocolate Cake", "Chocolate Fudge Cake", 
    "Chocolate Mousse Cake", "KitKat Cake", "Oreo Cake", "Ferrero Rocher Cake", "Nutella Cake", 
    "Chocolate Overload Cake", "Black Forest Cake", "White Forest Cake", "Red Velvet Cake", 
    "Fresh Fruit Cake", "Kiwi Cake", "Pineapple Cake", "Mango Cake", "Blueberry Cake", 
    "Strawberry Cake", "Raspberry Cake", "Coffee Cake", "Tiramisu Cake", "Butterscotch Cake", 
    "Caramel Cake", "Hazelnut Cake", "Lotus Biscoff Cake", "Almond Cake", "Pistachio Cake", 
    "Walnut Cake", "Rasmalai Cake", "Gulab Jamun Cake", "Rabdi Cake", "Kesar Pista Cake", 
    "Photo Cake", "Wedding Cake", "Theme Cake", "Birthday Cake", "Pinata Cake", "Heart Shape Cake", 
    "Number Cake"
  ],
  "Pastries": [
    "Chocolate Pastry", "Black Forest Pastry", "Red Velvet Pastry", "Fruit Pastry", 
    "Blueberry Pastry", "Strawberry Pastry", "Coffee Pastry", "Oreo Pastry", "Ferrero Pastry", 
    "Kiwi Pastry", "Cheesecake Slice", "Brownie Pastry", "Nutella Pastry"
  ],
  "Cookies": [
    "Butter Cookies", "Chocolate Chip Cookies", "Jeera Cookies", "Ajwain Cookies", 
    "Honey Cookies", "Dry Fruit Cookies", "Oatmeal Cookies", "Cashew Cookies", 
    "Almond Cookies", "Jam Cookies", "Thumbprint Cookies", "Coconut Cookies"
  ],
  "Puffs": [
    "Veg Puff", "Paneer Puff", "Cheese Puff", "Corn Cheese Puff", "Pizza Puff", 
    "Egg Puff", "Mushroom Puff", "Mexican Puff"
  ],
  "Muffins": [
    "Chocolate Muffin", "Vanilla Muffin", "Banana Muffin", "Coffee Muffin", 
    "Blueberry Muffin", "Red Velvet Muffin"
  ],
  "Cupcakes": [
    "Chocolate Cupcake", "Vanilla Cupcake", "Red Velvet Cupcake", "Oreo Cupcake", 
    "Rainbow Cupcake", "Coffee Cupcake"
  ],
  "Brownies": [
    "Chocolate Brownie", "Walnut Brownie", "Nut Brownie", "Oreo Brownie", 
    "Blondie", "Fudge Brownie"
  ],
  "Donuts": [
    "Chocolate Donut", "Strawberry Donut", "Vanilla Donut", "Oreo Donut", 
    "Nutella Donut", "Glazed Donut"
  ],
  "Traditional Specials": [
    "Honey Cake", "Dil Pasand", "Congress Bun", "Khara Bun", "Vegetable Bread", 
    "Masala Bread", "Jam Bun", "Cream Bun", "Butter Bun", "Fruit Bun", 
    "Mawa Cake", "Khari Biscuit", "Veg Roll", "Milk Bread Special", "Vegetable Puff Special"
  ],
  "Indian Sweets": [
    "Gulab Jamun", "Rasgulla", "Rasmalai", "Kaju Katli", "Mysore Pak", 
    "Milk Cake", "Kalakand", "Besan Ladoo", "Motichoor Ladoo", "Boondi Ladoo", 
    "Soan Papdi", "Peda", "Cham Cham", "Sandesh", "Dry Fruit Barfi", 
    "Anjeer Barfi", "Coconut Barfi", "Badam Halwa", "Moong Dal Halwa", "Gajar Halwa"
  ],
  "Sandwiches": [
    "Veg Sandwich", "Cheese Sandwich", "Grilled Sandwich", "Paneer Sandwich", 
    "Club Sandwich", "Corn Sandwich"
  ],
  "Pizza": [
    "Margherita Pizza", "Veg Pizza", "Cheese Pizza", "Paneer Pizza", 
    "Farmhouse Pizza", "Mexican Pizza"
  ],
  "Beverages": [
    "Filter Coffee", "Cappuccino", "Latte", "Cold Coffee", "Hot Chocolate", 
    "Masala Tea", "Green Tea", "Chocolate Milkshake", "Vanilla Milkshake", "Mango Milkshake", 
    "Strawberry Milkshake", "Fresh Lime Soda", "Orange Juice", "Apple Juice", "Watermelon Juice"
  ],
  "Snacks": [
    "Samosa", "Veg Cutlet", "Potato Chips", "Banana Chips", "Nippat", 
    "Kodubale", "Spicy Sev", "Butter Murukku", "Ribbon Pakoda", "Salted Cashews", 
    "Roasted Almonds", "Garlic Sev", "Butter Gathia", "Onion Pakoda", "Veg Spring Roll"
  ]
};

// Maps of Category Display configurations
const categoriesConfig = {
  "fresh-bread": { name: "Fresh Bread", icon: "sandwich", count: 18, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop" },
  "cakes": { name: "Cakes", icon: "cake", count: 40, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&auto=format&fit=crop" },
  "pastries": { name: "Pastries", icon: "cookie", count: 13, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop" },
  "cookies": { name: "Cookies", icon: "cookie", count: 12, image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&auto=format&fit=crop" },
  "puffs": { name: "Puffs", icon: "croissant", count: 8, image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&auto=format&fit=crop" },
  "muffins-cupcakes": { name: "Muffins & Cupcakes", icon: "lollipop", count: 12, image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&auto=format&fit=crop" },
  "brownies-donuts": { name: "Brownies & Donuts", icon: "donut", count: 12, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop" },
  "traditional-specials": { name: "Traditional Specials", icon: "sparkles", count: 15, image: "https://images.unsplash.com/photo-1612240498936-65f5101365d2?w=400&auto=format&fit=crop" },
  "indian-sweets": { name: "Indian Sweets", icon: "candy", count: 20, image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop" },
  "sandwiches-pizza": { name: "Sandwiches & Pizza", icon: "pizza", count: 12, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop" },
  "beverages": { name: "Beverages", icon: "cup-soda", count: 15, image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&auto=format&fit=crop" },
  "snacks": { name: "Snacks", icon: "shrub", count: 15, image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=400&auto=format&fit=crop" }
};

// Generate 192 detailed products dynamically
const PRODUCTS = [];

function generateProductDatabase() {
  let globalId = 1;

  // Helper mapping function to group categories
  function getCategoryKey(rawCategory) {
    if (rawCategory === "Fresh Bread") return "fresh-bread";
    if (rawCategory === "Cakes") return "cakes";
    if (rawCategory === "Pastries") return "pastries";
    if (rawCategory === "Cookies") return "cookies";
    if (rawCategory === "Puffs") return "puffs";
    if (rawCategory === "Muffins" || rawCategory === "Cupcakes") return "muffins-cupcakes";
    if (rawCategory === "Brownies" || rawCategory === "Donuts") return "brownies-donuts";
    if (rawCategory === "Traditional Specials") return "traditional-specials";
    if (rawCategory === "Indian Sweets") return "indian-sweets";
    if (rawCategory === "Sandwiches" || rawCategory === "Pizza") return "sandwiches-pizza";
    if (rawCategory === "Beverages") return "beverages";
    if (rawCategory === "Snacks") return "snacks";
    return "snacks";
  }

  for (const [rawCat, itemNames] of Object.entries(rawProductsData)) {
    const catId = getCategoryKey(rawCat);
    const catConfig = categoriesConfig[catId];

    itemNames.forEach((name, idx) => {
      // Deterministic generation for consistency
      const basePrice = getBasePriceForCategory(catId, name, idx);
      const isDiscounted = idx % 4 === 0;
      const discountPrice = isDiscounted ? Math.floor(basePrice * 0.85) : null;
      const rating = (4.3 + ((idx * 7) % 7) * 0.1).toFixed(1);
      const isVeg = !name.toLowerCase().includes("egg"); // Egg Puff is egg, everything else is vegetarian
      const weight = getWeightForCategory(catId, name);
      const description = getDescriptionForProduct(catId, name);
      const image = `${catConfig.image}?sig=${globalId}`;

      PRODUCTS.push({
        id: `prod-${globalId}`,
        name: name,
        category: catId,
        categoryName: catConfig.name,
        price: basePrice,
        discountPrice: discountPrice,
        rating: parseFloat(rating),
        isVeg: isVeg,
        weight: weight,
        description: description,
        image: image,
        isPopular: isPopularItem(name)
      });

      globalId++;
    });
  }
}

// Pricing rules by category
function getBasePriceForCategory(catId, name, idx) {
  const hash = (idx * 17) % 5;
  if (catId === "fresh-bread") return 35 + hash * 10; // 35 - 75
  if (catId === "cakes") {
    if (name.includes("Wedding") || name.includes("Theme")) return 1200 + hash * 200;
    return 380 + hash * 80; // 380 - 700
  }
  if (catId === "pastries") return 70 + hash * 15; // 70 - 130
  if (catId === "cookies") return 110 + hash * 15; // 110 - 170
  if (catId === "puffs") return 20 + hash * 5; // 20 - 40
  if (catId === "muffins-cupcakes") return 40 + hash * 10; // 40 - 80
  if (catId === "brownies-donuts") return 60 + hash * 10; // 60 - 100
  if (catId === "traditional-specials") {
    if (name === "Honey Cake") return 50;
    if (name === "Dil Pasand") return 90;
    if (name === "Congress Bun") return 25;
    return 30 + hash * 10;
  }
  if (catId === "indian-sweets") return 160 + hash * 40; // 160 - 320
  if (catId === "sandwiches-pizza") {
    if (name.includes("Pizza")) return 140 + hash * 20; // 140 - 220
    return 60 + hash * 15; // 60 - 120
  }
  if (catId === "beverages") return 25 + hash * 15; // 25 - 85
  if (catId === "snacks") return 40 + hash * 15; // 40 - 100
  return 50;
}

// Weight description rules
function getWeightForCategory(catId, name) {
  if (catId === "fresh-bread") return "400g Pack";
  if (catId === "cakes") {
    if (name.includes("Wedding") || name.includes("Theme")) return "2 Kg";
    return "500g";
  }
  if (catId === "pastries") return "1 Slice";
  if (catId === "cookies") return "250g Box";
  if (catId === "puffs" || catId === "muffins-cupcakes" || catId === "brownies-donuts") return "1 Pc";
  if (catId === "traditional-specials") {
    if (name === "Khari Biscuit") return "200g Box";
    return "1 Pc";
  }
  if (catId === "indian-sweets") return "250g Box";
  if (catId === "sandwiches-pizza") return "1 Serv";
  if (catId === "beverages") return "250 ml Glass";
  if (catId === "snacks") {
    if (name.includes("Chips") || name.includes("Sev") || name.includes("Kodubale") || name.includes("Murukku")) return "150g Packet";
    return "1 Pc";
  }
  return "250g";
}

// Premium product definitions
function getDescriptionForProduct(catId, name) {
  if (name === "Honey Cake") return "Melt-in-mouth traditional sponge soaked in sweet pure honey, layered with red jam and shaved coconut flakes.";
  if (name === "Congress Bun") return "Heritage spiced Khara Bun split and loaded with custom spiced roasted peanuts, black pepper, and curry leaves.";
  if (name === "Veg Puff") return "Super flaky golden layered puff pastry loaded with spiced potato, sweet green peas, and local aromatic herbs.";
  if (name === "Dil Pasand") return "Baked puff disc packed with a sweet, colorful mix of tutti-frutti, grated dry coconut, and glazed cherries.";
  if (name === "Khari Biscuit") return "Crispy, multi-layered puffed wheat biscuits seasoned perfectly with salt. Ideal for dipping in hot tea.";
  if (name === "Filter Coffee") return "Authentic brewing South Indian chicory-infused coffee pulled with rich frothy boiled organic milk.";
  if (name === "Mawa Cake") return "Rich, moist small cakes infused with high-quality reduced milk solids (khoa) and local cardamom powder.";
  if (name === "Masala Bread") return "Soft bread loaf baked with embedded spicy green chillies, aromatic curry leaves, and a touch of roasted cumin.";

  // Generic templates
  if (catId === "cakes") return `Deliciously crafted celebratory ${name} prepared 100% pure vegetarian. Extra soft sponge and loaded with rich cream toppings.`;
  if (catId === "fresh-bread") return `Oven-fresh healthy ${name}, baked at 4 AM daily with zero chemical softeners. Highly soft, nutritious, and wholesome.`;
  if (catId === "indian-sweets") return `Authentic local recipe ${name} made with pure ghee, sugar syrup, and premium cardamoms. Perfect for celebrations.`;
  if (catId === "cookies") return `Crunchy and aromatic bakery style ${name} made with rich dairy butter. Perfect pairing with high-quality afternoon tea.`;
  
  return `Artisanal bakery style freshly prepared ${name} crafted using legacy Iyangar recipes. Prepared under high-hygiene wood fire ovens.`;
}

// Filter signatures for Popular Carousel
function isPopularItem(name) {
  const signatureItems = ["Honey Cake", "Veg Puff", "Congress Bun", "Khari Biscuit", "Cream Roll", "Mawa Cake", "Masala Bread", "Filter Coffee"];
  return signatureItems.includes(name);
}


// --- 2. GLOBAL STATE ENGINES ---

let cart = [];
let wishlist = [];
let activeCategory = "all";
let isVegOnly = false;
let isOffersOnly = false;
let searchQuery = "";
let sortOption = "popular";
let displayLimit = 12;

const COUPONS = {
  "BAKERY15": 0.15,
  "WELCOME": 0.10,
  "FRESH10": 0.10
};
let appliedCoupon = null;


// --- 3. CORE LIFECYCLE EVENT HANDLERS ---

document.addEventListener("DOMContentLoaded", () => {
  // Generate data
  generateProductDatabase();

  // Load persistence
  loadLocalStorage();

  // Initialize UI modules
  initFloatingElements();
  renderCategoriesGrid();
  renderPopularCarousel();
  renderTestimonials();
  renderFAQAccordion();
  renderGallery();
  refreshMenuDisplay();
  updateHeaderWidgets();

  // Bind Events
  bindInteractiveControls();

  // Close Loader after short aesthetic delay
  setTimeout(() => {
    const loader = document.getElementById("loading-screen");
    if (loader) {
      loader.classList.add("opacity-0", "pointer-events-none");
      document.getElementById("bakery-body").classList.remove("overflow-hidden");
    }
  }, 1200);

  // Initialize countdown timer
  startSpecialDealTimer();
});


// --- 4. PERSISTENCE LAYER ---

function loadLocalStorage() {
  try {
    const savedCart = localStorage.getItem("iyengar_cart");
    const savedWish = localStorage.getItem("iyengar_wishlist");
    const savedTheme = localStorage.getItem("iyengar_theme");

    if (savedCart) cart = JSON.parse(savedCart);
    if (savedWish) wishlist = JSON.parse(savedWish);
    
    // Light/Dark mode load
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {
    console.error("Local storage load failed", e);
  }
}

function saveLocalStorage() {
  try {
    localStorage.setItem("iyengar_cart", JSON.stringify(cart));
    localStorage.setItem("iyengar_wishlist", JSON.stringify(wishlist));
    const activeTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("iyengar_theme", activeTheme);
  } catch (e) {
    console.error("Local storage save failed", e);
  }
}


// --- 5. VISUAL COMPONENT RENDERERS ---

// Floating cookie/star graphics behind hero section
function initFloatingElements() {
  const container = document.getElementById("hero-floating-elements");
  if (!container) return;

  const floatingIcons = ["cookie", "donut", "wheat", "star", "heart"];
  for (let i = 0; i < 8; i++) {
    const div = document.createElement("div");
    const randomIcon = floatingIcons[Math.floor(Math.random() * floatingIcons.length)];
    const top = 10 + Math.random() * 80;
    const left = 5 + Math.random() * 90;
    const delay = Math.random() * 5;
    const duration = 8 + Math.random() * 10;
    const opacity = 0.1 + Math.random() * 0.15;
    const size = 20 + Math.random() * 30;

    div.className = "absolute pointer-events-none text-bakery-brown dark:text-bakery-golden";
    div.style.cssText = `
      top: ${top}%;
      left: ${left}%;
      opacity: ${opacity};
      animation: float ${duration}s ease-in-out infinite;
      animation-delay: -${delay}s;
      font-size: ${size}px;
      z-index: 0;
    `;
    div.innerHTML = `<i data-lucide="${randomIcon}" style="width: ${size}px; height: ${size}px;"></i>`;
    container.appendChild(div);
  }
  lucide.createIcons({ attrs: { class: "lucide-dynamic" } });
}

// 12 Category quick selection cards
function renderCategoriesGrid() {
  const grid = document.getElementById("categories-grid");
  const tabsContainer = document.getElementById("menu-category-tabs");
  if (!grid) return;

  grid.innerHTML = "";
  
  // Clear any dynamic tabs in Menu (except "All")
  const originalAllBtn = tabsContainer.querySelector('[data-category="all"]');
  tabsContainer.innerHTML = "";
  tabsContainer.appendChild(originalAllBtn);

  Object.entries(categoriesConfig).forEach(([key, config]) => {
    // 1. Grid Category cards
    const card = document.createElement("a");
    card.href = "#menu-section";
    card.id = `cat-card-${key}`;
    card.className = "group relative aspect-square rounded-2xl overflow-hidden border border-slate-100 dark:border-bakery-borderDark shadow-sm bg-white dark:bg-bakery-cocoa/30 p-4 flex flex-col items-center justify-between text-center transition-all hover:-translate-y-1 hover:shadow-lg hover:border-bakery-brown/30 dark:hover:border-bakery-golden/30";
    
    card.innerHTML = `
      <div class="w-16 h-16 rounded-full bg-bakery-cream dark:bg-bakery-cocoa border border-bakery-brown/10 dark:border-bakery-golden/10 flex items-center justify-center text-bakery-brown dark:text-bakery-golden shadow-inner group-hover:scale-110 transition-transform duration-300">
        <i data-lucide="${config.icon}" class="w-8 h-8"></i>
      </div>
      <div>
        <h4 class="font-serif font-black text-sm text-slate-800 dark:text-orange-50">${config.name}</h4>
        <span class="text-[10px] uppercase tracking-widest font-bold text-slate-400 mt-1 block">${config.count} Products</span>
      </div>
    `;

    card.addEventListener("click", () => {
      selectCategoryFilter(key);
    });

    grid.appendChild(card);

    // 2. Add horizontal filter tabs to Menu
    const tabBtn = document.createElement("button");
    tabBtn.className = "menu-cat-btn px-5 py-2.5 bg-white hover:bg-slate-50 dark:bg-bakery-cocoa/30 dark:hover:bg-bakery-cocoa border border-slate-200 dark:border-bakery-borderDark font-bold text-xs rounded-full shrink-0 transition-all cursor-pointer text-slate-700 dark:text-orange-100";
    tabBtn.setAttribute("data-category", key);
    tabBtn.innerText = `${config.name} (${config.count})`;
    
    tabBtn.addEventListener("click", () => {
      selectCategoryFilter(key);
    });

    tabsContainer.appendChild(tabBtn);
  });
  lucide.createIcons();
}

// Popular Carousel Cards
function renderPopularCarousel() {
  const track = document.getElementById("popular-slider-track");
  if (!track) return;

  track.innerHTML = "";
  const populars = PRODUCTS.filter(p => p.isPopular);

  populars.forEach(prod => {
    const card = document.createElement("div");
    card.className = "w-[280px] sm:w-[320px] shrink-0 bg-white dark:bg-bakery-cocoa/45 border border-slate-100 dark:border-bakery-borderDark rounded-2xl p-4.5 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between";
    
    const originalPriceHTML = prod.discountPrice 
      ? `<span class="text-xs text-slate-400 line-through">₹${prod.price}</span>` 
      : "";
    const activePrice = prod.discountPrice || prod.price;

    card.innerHTML = `
      <div class="relative rounded-xl overflow-hidden aspect-[4/3] img-zoom-hover shadow-sm border border-slate-100 dark:border-bakery-borderDark mb-4">
        <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover">
        <span class="absolute top-3 left-3 bg-bakery-golden text-bakery-charcoal text-[9px] font-black tracking-widest uppercase px-2 py-1 rounded-md shadow-md z-10">Best Seller</span>
        ${prod.isVeg 
          ? `<span class="absolute top-3 right-3 bg-white dark:bg-bakery-charcoal text-xs font-bold p-1 rounded-md flex items-center justify-center w-6 h-6 border-2 border-emerald-500 z-10 shadow-md"><span class="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span></span>` 
          : `<span class="absolute top-3 right-3 bg-white dark:bg-bakery-charcoal text-xs font-bold p-1 rounded-md flex items-center justify-center w-6 h-6 border-2 border-rose-500 z-10 shadow-md"><span class="w-2.5 h-2.5 bg-rose-500 rounded-full"></span></span>`
        }
      </div>
      <div class="space-y-2">
        <div class="flex justify-between items-start gap-2">
          <h4 class="font-serif font-black text-slate-800 dark:text-orange-50 leading-tight">${prod.name}</h4>
          <span class="text-xs font-black text-slate-400 shrink-0">${prod.weight}</span>
        </div>
        <p class="text-xs text-slate-400 dark:text-orange-100/50 line-clamp-2 h-8 leading-relaxed">${prod.description}</p>
        <div class="flex items-center gap-1.5 py-1">
          <div class="flex text-amber-400">
            <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
          </div>
          <span class="text-xs font-extrabold text-slate-600 dark:text-orange-100/80">${prod.rating}</span>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-bakery-borderDark">
          <div class="flex items-baseline gap-1.5">
            <span class="text-lg font-black text-bakery-brown dark:text-bakery-golden">₹${activePrice}</span>
            ${originalPriceHTML}
          </div>
          <button class="add-to-cart-quick px-4.5 py-2.5 bg-bakery-brown dark:bg-bakery-golden hover:bg-bakery-dark dark:hover:bg-amber-500 text-white dark:text-bakery-charcoal text-xs font-black rounded-lg transition-transform hover:scale-103 shadow-md flex items-center gap-1" data-id="${prod.id}">
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> Add
          </button>
        </div>
      </div>
    `;

    card.querySelector(".add-to-cart-quick").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(prod.id);
    });

    track.appendChild(card);
  });
  lucide.createIcons();
}

// Carousel Carousel movement logic
let activePopularIdx = 0;
function movePopularSlider(dir) {
  const track = document.getElementById("popular-slider-track");
  const viewport = document.getElementById("popular-slider-viewport");
  if (!track || !viewport) return;

  const cardWidth = 320 + 24; // Width of card + gap
  const trackWidth = track.scrollWidth;
  const viewportWidth = viewport.clientWidth;
  const maxIdx = Math.max(0, Math.ceil((trackWidth - viewportWidth) / cardWidth));

  if (dir === "next") {
    activePopularIdx = activePopularIdx >= maxIdx ? 0 : activePopularIdx + 1;
  } else {
    activePopularIdx = activePopularIdx <= 0 ? maxIdx : activePopularIdx - 1;
  }

  const offset = activePopularIdx * cardWidth;
  track.style.transform = `translateX(-${offset}px)`;
}

// Masonry Grid layout
function renderGallery() {
  const container = document.getElementById("masonry-gallery-grid");
  if (!container) return;

  container.innerHTML = "";
  const galleryPhotos = [
    { title: "Artisanal Wheat Loaf", desc: "Fresh sourdough out of clay oven", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop" },
    { title: "Iyengar Signature Honey Cake", desc: "The sweet local legend", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop" },
    { title: "Spiced Pepper Congress Bun", desc: "Loaded with roasted peanut", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop" },
    { title: "Pure Veg Berry Cupcakes", desc: "A soft fluffy dessert bite", img: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop" },
    { title: "Golden Saffron Rasmalai", desc: "Authentic Indian sweets platter", img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop" },
    { title: "Classic Butter Cookies", desc: "Shortbread texture with cashew", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&auto=format&fit=crop" },
    { title: "Flaky Veg Pizza Puff", desc: "Golden crust, warm filling", img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&auto=format&fit=crop" },
    { title: "Signature Filter Coffee Pull", desc: "Double decoction chicory milk", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop" }
  ];

  galleryPhotos.forEach(p => {
    const item = document.createElement("div");
    item.className = "relative rounded-2xl overflow-hidden aspect-[4/5] img-zoom-hover shadow-md border border-slate-100 dark:border-bakery-borderDark cursor-pointer group";
    
    item.innerHTML = `
      <img src="${p.img}" alt="${p.title}" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
        <h4 class="font-serif font-black text-sm text-white">${p.title}</h4>
        <p class="text-[10px] text-bakery-golden font-bold uppercase mt-1 tracking-wider">${p.desc}</p>
      </div>
      <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 hover:scale-105 transition-all">
        <i data-lucide="zoom-in" class="w-4 h-4"></i>
      </div>
    `;

    item.addEventListener("click", () => {
      openLightbox(p.img, p.title);
    });

    container.appendChild(item);
  });
  lucide.createIcons();
}

// About Us sliding testimonials
let activeTestimonialIdx = 0;
const TESTIMONIALS = [
  { name: "Tejas Namde", desc: "Tech Lead", rate: "5.0", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop", text: "The wood-fired Congress Buns here are a direct trip to vintage Bangalore. Combined with their frothy Filter Coffee, it's my supreme daily ritual!" },
  { name: "Radha Iyengar", desc: "Home Baker", rate: "4.9", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop", text: "As an Iyengar myself, I am very picky about traditional Honey Cake. This bakery nails the original formula perfectly—extremely spongy and sweet!" },
  { name: "Suresh Gowda", desc: "Food Critic", rate: "5.0", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop", text: "Truly artisanal. What I respect is their absolute honesty with ingredients—100% vegetarian cake mixes, zero hydrogenated fats, and stellar hygiene standards." }
];

function renderTestimonials() {
  const container = document.getElementById("testimonial-container");
  if (!container) return;

  const t = TESTIMONIALS[activeTestimonialIdx];

  container.className = "transition-all duration-500 opacity-0";
  setTimeout(() => {
    container.innerHTML = `
      <div class="flex items-center gap-4.5 mb-4">
        <img src="${t.avatar}" alt="${t.name}" class="w-12 h-12 rounded-full object-cover border-2 border-bakery-golden/40">
        <div>
          <h4 class="font-serif font-black text-sm text-slate-800 dark:text-orange-50 leading-tight">${t.name}</h4>
          <span class="text-[10px] text-slate-400 dark:text-orange-100/50 font-bold uppercase tracking-wider">${t.desc}</span>
        </div>
        <div class="ml-auto flex items-center gap-1 bg-amber-500/10 text-amber-500 py-1 px-2.5 rounded-lg text-[10px] font-black">
          <i data-lucide="star" class="w-3.5 h-3.5 fill-current"></i>
          <span>${t.rate}</span>
        </div>
      </div>
      <p class="text-sm italic text-slate-600 dark:text-orange-100/75 leading-relaxed">"${t.text}"</p>
    `;
    container.classList.remove("opacity-0");
    lucide.createIcons();
  }, 150);
}

function rotateTestimonials() {
  activeTestimonialIdx = (activeTestimonialIdx + 1) % TESTIMONIALS.length;
  renderTestimonials();
}
setInterval(rotateTestimonials, 6000);

// FAQ Accordion
function renderFAQAccordion() {
  const container = document.getElementById("faq-accordion-list");
  if (!container) return;

  container.innerHTML = "";
  const faqs = [
    { q: "Are all your theme cakes 100% eggless?", a: "Yes, absolutely! Every single cake, pastry, muffin, and cupcake baked at Iyangar's Bakery is prepared 100% pure vegetarian (without any eggs or animal gelatin) in a dedicated eggless facility. We use high-quality dairy milk and curd substitutes." },
    { q: "Do you deliver across all of Bengaluru?", a: "We offer instant delivery within an 8-kilometer radius of our Koramangala bakehouse. For customized large party cakes, wedding theme orders, or bulk corporate events, we provide temperature-controlled van delivery across Bengaluru." },
    { q: "What is your traditional baking philosophy?", a: "We strictly preserve 70-year-old heritage recipes. This means we fire our ovens with real firewood, hand-grind our pepper/cumin mixes for Congress Buns, use pure dairy ghee, and strictly prohibit chemical softeners or preservatives." },
    { q: "How long can we store your Fresh Bread?", a: "Because our daily loaves are baked 100% preservative-free, they are best enjoyed fresh on the same day. However, they can be safely stored in a sealed airtight box in the refrigerator for up to 3 days. We recommend toasting with butter." },
    { q: "How do I place custom shape or photo cake orders?", a: "For custom theme designs, pinata cakes, wedding slabs, or photo cakes, please submit the inquiry form below or call our Koramangala hotline directly. We require a minimum of 24 hours notice to prepare custom sponges." }
  ];

  faqs.forEach((f, idx) => {
    const item = document.createElement("div");
    item.className = "border border-slate-150 dark:border-bakery-borderDark rounded-xl overflow-hidden bg-white dark:bg-bakery-cocoa/15";
    
    item.innerHTML = `
      <button class="w-full p-5 text-left font-serif font-black text-slate-800 dark:text-orange-50 text-base flex items-center justify-between gap-4 focus:outline-none" id="faq-btn-${idx}">
        <span>${f.q}</span>
        <i data-lucide="chevron-down" class="w-5 h-5 text-bakery-brown dark:text-bakery-golden transition-transform duration-300" id="faq-icon-${idx}"></i>
      </button>
      <div class="px-5 pb-0 max-h-0 overflow-hidden transition-all duration-300 ease-out text-sm text-slate-500 dark:text-orange-100/60 leading-relaxed border-t border-transparent" id="faq-answer-${idx}">
        <p class="py-4">${f.a}</p>
      </div>
    `;

    item.querySelector("button").addEventListener("click", () => {
      toggleFAQ(idx);
    });

    container.appendChild(item);
  });
  lucide.createIcons();
}

function toggleFAQ(idx) {
  const answer = document.getElementById(`faq-answer-${idx}`);
  const icon = document.getElementById(`faq-icon-${idx}`);
  if (!answer || !icon) return;

  if (answer.style.maxHeight && answer.style.maxHeight !== "0px") {
    answer.style.maxHeight = "0px";
    answer.classList.add("border-transparent");
    answer.classList.remove("border-slate-100", "dark:border-bakery-borderDark");
    icon.style.transform = "rotate(0deg)";
  } else {
    // Close all other FAQs first for clean accordion experience
    for (let i = 0; i < 5; i++) {
      const otherAns = document.getElementById(`faq-answer-${i}`);
      const otherIco = document.getElementById(`faq-icon-${i}`);
      if (otherAns && i !== idx) {
        otherAns.style.maxHeight = "0px";
        otherAns.classList.add("border-transparent");
        otherIco.style.transform = "rotate(0deg)";
      }
    }

    answer.style.maxHeight = answer.scrollHeight + "px";
    answer.classList.remove("border-transparent");
    answer.classList.add("border-slate-100", "dark:border-bakery-borderDark");
    icon.style.transform = "rotate(180deg)";
  }
}


// --- 6. CORE MENU CONTROLLER (LIVE FILTERS & SEARCH) ---

function refreshMenuDisplay() {
  const grid = document.getElementById("products-display-grid");
  if (!grid) return;

  grid.innerHTML = "";

  // Apply sequential filters
  let filtered = PRODUCTS.filter(prod => {
    // 1. Category tab matching
    if (activeCategory !== "all" && prod.category !== activeCategory) return false;

    // 2. Veg only toggle
    if (isVegOnly && !prod.isVeg) return false;

    // 3. Offers only toggle
    if (isOffersOnly && !prod.discountPrice) return false;

    // 4. Search text matches
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(query);
      const matchDesc = prod.description.toLowerCase().includes(query);
      const matchCat = prod.categoryName.toLowerCase().includes(query);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    return true;
  });

  // Apply sorting
  if (sortOption === "price-low") {
    filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  } else if (sortOption === "price-high") {
    filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  } else if (sortOption === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // "popular": signature items first, then by global ID
    filtered.sort((a, b) => {
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return 0;
    });
  }

  // Update dynamic count badge
  document.getElementById("results-count").innerText = filtered.length;

  // Render sliced list for pagination
  const sliced = filtered.slice(0, displayLimit);
  
  if (sliced.length === 0) {
    document.getElementById("filter-reset-banner").classList.remove("hidden");
    document.getElementById("filter-reset-banner").classList.add("flex");
  } else {
    document.getElementById("filter-reset-banner").classList.add("hidden");
  }

  // Toggle Load More button visibility
  const loadMoreBtn = document.getElementById("load-more-btn");
  if (filtered.length > displayLimit) {
    loadMoreBtn.classList.remove("hidden");
  } else {
    loadMoreBtn.classList.add("hidden");
  }

  sliced.forEach(prod => {
    const card = document.createElement("div");
    card.id = `product-card-${prod.id}`;
    card.className = "group bg-white dark:bg-bakery-cocoa/45 border border-slate-100 dark:border-bakery-borderDark rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between";

    const originalPriceHTML = prod.discountPrice 
      ? `<span class="text-xs text-slate-400 line-through">₹${prod.price}</span>` 
      : "";
    const activePrice = prod.discountPrice || prod.price;
    const hasFavorite = wishlist.includes(prod.id);

    card.innerHTML = `
      <div class="relative rounded-xl overflow-hidden aspect-square img-zoom-hover border border-slate-100 dark:border-bakery-borderDark mb-4">
        <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover">
        
        <!-- Badges on image -->
        ${prod.discountPrice ? `<span class="absolute top-3 left-3 bg-red-500 text-white text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-md shadow-md z-10 animate-pulse">15% OFF</span>` : ""}
        ${prod.isVeg 
          ? `<span class="absolute top-3 right-3 bg-white dark:bg-bakery-charcoal text-xs font-bold p-1 rounded-md flex items-center justify-center w-6.5 h-6.5 border-2 border-emerald-500 z-10 shadow-md"><span class="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span></span>` 
          : `<span class="absolute top-3 right-3 bg-white dark:bg-bakery-charcoal text-xs font-bold p-1 rounded-md flex items-center justify-center w-6.5 h-6.5 border-2 border-rose-500 z-10 shadow-md"><span class="w-2.5 h-2.5 bg-rose-500 rounded-full"></span></span>`
        }

        <!-- Wishlist Toggle floating button -->
        <button class="wishlist-toggle-btn absolute bottom-3 right-3 p-2 bg-white/80 dark:bg-bakery-charcoal/80 hover:bg-white dark:hover:bg-bakery-charcoal text-slate-400 hover:text-red-500 rounded-full shadow transition-all duration-300 z-10 hover:scale-110" data-id="${prod.id}">
          <i data-lucide="heart" class="w-4 h-4 ${hasFavorite ? "fill-red-500 text-red-500" : ""}"></i>
        </button>
      </div>

      <div class="space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex justify-between items-start gap-2 mb-1">
            <h4 class="font-serif font-black text-sm text-slate-800 dark:text-orange-50 leading-tight">${prod.name}</h4>
            <span class="text-[10px] font-black text-slate-400 shrink-0 uppercase tracking-wider">${prod.weight}</span>
          </div>
          <p class="text-[11px] text-slate-400 dark:text-orange-100/50 line-clamp-2 h-8.5 leading-relaxed mb-1.5">${prod.description}</p>
          
          <div class="flex items-center gap-1">
            <i data-lucide="star" class="w-3 h-3 text-amber-400 fill-amber-400"></i>
            <span class="text-xs font-black text-slate-600 dark:text-orange-100/80">${prod.rating}</span>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 dark:border-bakery-borderDark mt-3 space-y-3">
          <!-- Pricing & Quantity -->
          <div class="flex items-center justify-between">
            <div class="flex items-baseline gap-1.5">
              <span class="text-base sm:text-lg font-black text-bakery-brown dark:text-bakery-golden">₹${activePrice}</span>
              ${originalPriceHTML}
            </div>
            
            <!-- Custom Qty selector -->
            <div class="flex items-center bg-slate-50 dark:bg-bakery-cocoa/50 border border-slate-150 dark:border-bakery-borderDark rounded-lg px-1.5 py-0.5">
              <button class="qty-minus text-slate-400 hover:text-slate-800 w-5 h-5 flex items-center justify-center font-bold text-xs" data-id="${prod.id}">-</button>
              <span class="qty-val px-2 text-xs font-black text-slate-800 dark:text-white" id="qty-val-${prod.id}">1</span>
              <button class="qty-plus text-slate-400 hover:text-slate-800 w-5 h-5 flex items-center justify-center font-bold text-xs" data-id="${prod.id}">+</button>
            </div>
          </div>

          <!-- Bottom Buy Controls -->
          <div class="grid grid-cols-2 gap-2">
            <button class="add-cart-btn bg-white hover:bg-slate-50 dark:bg-bakery-cocoa/50 dark:hover:bg-bakery-cocoa text-bakery-brown dark:text-bakery-cream border border-bakery-brown/20 dark:border-bakery-cream/10 text-[10px] font-black py-2 rounded-lg transition-transform hover:scale-102 flex items-center justify-center gap-1" data-id="${prod.id}">
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i> Add
            </button>
            <button class="buy-now-btn bg-bakery-brown hover:bg-bakery-dark dark:bg-bakery-golden dark:hover:bg-amber-500 text-white dark:text-bakery-charcoal text-[10px] font-black py-2 rounded-lg transition-transform hover:scale-102 flex items-center justify-center gap-1 shadow" data-id="${prod.id}">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    `;

    // Bind item card local triggers
    card.querySelector(".qty-minus").addEventListener("click", () => updateLocalQty(prod.id, -1));
    card.querySelector(".qty-plus").addEventListener("click", () => updateLocalQty(prod.id, 1));
    card.querySelector(".add-cart-btn").addEventListener("click", () => {
      const qty = parseInt(document.getElementById(`qty-val-${prod.id}`).innerText);
      addToCart(prod.id, qty);
    });
    card.querySelector(".buy-now-btn").addEventListener("click", () => {
      const qty = parseInt(document.getElementById(`qty-val-${prod.id}`).innerText);
      addToCart(prod.id, qty);
      openCheckoutFlow();
    });
    card.querySelector(".wishlist-toggle-btn").addEventListener("click", () => toggleWishlist(prod.id));

    grid.appendChild(card);
  });
  lucide.createIcons();
}

function updateLocalQty(id, delta) {
  const el = document.getElementById(`qty-val-${id}`);
  if (!el) return;
  let val = parseInt(el.innerText) + delta;
  if (val < 1) val = 1;
  el.innerText = val;
}

function selectCategoryFilter(catKey) {
  activeCategory = catKey;

  // Toggle visual active state on filter buttons and tabs
  document.querySelectorAll(".menu-cat-btn").forEach(btn => {
    if (btn.getAttribute("data-category") === catKey) {
      btn.className = "menu-cat-btn px-5 py-2.5 bg-bakery-brown text-white dark:bg-bakery-golden dark:text-bakery-charcoal font-bold text-xs rounded-full shadow-md shrink-0 transition-all cursor-pointer";
    } else {
      btn.className = "menu-cat-btn px-5 py-2.5 bg-white hover:bg-slate-50 dark:bg-bakery-cocoa/30 dark:hover:bg-bakery-cocoa border border-slate-200 dark:border-bakery-borderDark font-bold text-xs rounded-full shrink-0 transition-all cursor-pointer text-slate-700 dark:text-orange-100";
    }
  });

  // Reset display limits and refresh
  displayLimit = 12;
  refreshMenuDisplay();
}


// --- 7. CART & WISHLIST DRAWER ENGINES ---

function addToCart(id, qty = 1) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  const existingIdx = cart.findIndex(item => item.id === id);
  if (existingIdx > -1) {
    cart[existingIdx].quantity += qty;
  } else {
    cart.push({
      id: id,
      name: prod.name,
      price: prod.discountPrice || prod.price,
      image: prod.image,
      weight: prod.weight,
      quantity: qty
    });
  }

  saveLocalStorage();
  updateHeaderWidgets();
  renderCartItems();
  
  showToast(`Added ${qty}x ${prod.name} to cart basket!`, "shopping-bag");
}

function updateCartQty(id, delta) {
  const idx = cart.findIndex(item => item.id === id);
  if (idx === -1) return;

  cart[idx].quantity += delta;
  if (cart[idx].quantity < 1) {
    cart.splice(idx, 1);
    showToast("Removed item from cart.", "trash-2");
  }

  saveLocalStorage();
  updateHeaderWidgets();
  renderCartItems();
}

function removeFromCart(id) {
  const idx = cart.findIndex(item => item.id === id);
  if (idx === -1) return;

  const item = cart[idx];
  cart.splice(idx, 1);
  
  saveLocalStorage();
  updateHeaderWidgets();
  renderCartItems();
  showToast(`Removed ${item.name} from cart.`, "trash-2");
}

function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast(`Removed ${prod.name} from favorites.`, "heart");
  } else {
    wishlist.push(id);
    showToast(`Saved ${prod.name} to favorites!`, "heart");
  }

  saveLocalStorage();
  updateHeaderWidgets();
  refreshMenuDisplay();
  renderWishlistItems();
}

function updateHeaderWidgets() {
  const cartBadge = document.getElementById("cart-badge");
  const wishBadge = document.getElementById("wishlist-badge");

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishItems = wishlist.length;

  if (totalCartItems > 0) {
    cartBadge.innerText = totalCartItems;
    cartBadge.classList.remove("scale-0");
    cartBadge.classList.add("scale-100");
  } else {
    cartBadge.classList.add("scale-0");
  }

  if (totalWishItems > 0) {
    wishBadge.innerText = totalWishItems;
    wishBadge.classList.remove("scale-0");
    wishBadge.classList.add("scale-100");
  } else {
    wishBadge.classList.add("scale-0");
  }
}

// Shopping Cart calculation & render
function renderCartItems() {
  const container = document.getElementById("cart-items-list");
  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
        <div class="w-16 h-16 bg-slate-50 dark:bg-bakery-cocoa/40 text-slate-300 dark:text-slate-700 rounded-full flex items-center justify-center">
          <i data-lucide="shopping-bag" class="w-8 h-8"></i>
        </div>
        <div>
          <h4 class="font-serif font-black text-slate-800 dark:text-orange-50 text-base">Your basket is empty</h4>
          <p class="text-xs text-slate-400 mt-1 max-w-[240px]">Browse through our 192 fresh items to fill up your stomach!</p>
        </div>
        <button onclick="toggleDrawer('cart', false)" class="px-5 py-2.5 bg-bakery-brown text-white dark:bg-bakery-golden dark:text-bakery-charcoal font-black text-xs rounded-xl shadow">Explore Menu</button>
      </div>
    `;
    updatePriceMathSummary(0);
    lucide.createIcons();
    return;
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-bakery-borderDark relative";

    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-14 h-14 object-cover rounded-xl border border-slate-100 dark:border-bakery-borderDark shadow-sm">
      <div class="flex-1 min-w-0">
        <h4 class="font-serif font-black text-xs text-slate-800 dark:text-orange-50 truncate leading-tight">${item.name}</h4>
        <span class="text-[10px] text-slate-400 font-bold block mt-0.5">${item.weight}</span>
        <span class="text-xs font-black text-bakery-brown dark:text-bakery-golden block mt-1">₹${item.price} each</span>
      </div>
      <div class="flex flex-col items-end justify-between h-14 shrink-0">
        <button class="remove-cart-item text-slate-400 hover:text-red-500 transition-colors" data-id="${item.id}">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
        <div class="flex items-center bg-slate-100 dark:bg-bakery-cocoa border border-slate-200 dark:border-bakery-borderDark rounded-lg px-1 py-0.5">
          <button class="cart-qty-minus w-4 h-4 text-slate-400 hover:text-slate-800 flex items-center justify-center font-bold text-xs" data-id="${item.id}">-</button>
          <span class="px-2 text-xs font-black text-slate-800 dark:text-white">${item.quantity}</span>
          <button class="cart-qty-plus w-4 h-4 text-slate-400 hover:text-slate-800 flex items-center justify-center font-bold text-xs" data-id="${item.id}">+</button>
        </div>
      </div>
    `;

    row.querySelector(".remove-cart-item").addEventListener("click", () => removeFromCart(item.id));
    row.querySelector(".cart-qty-minus").addEventListener("click", () => updateCartQty(item.id, -1));
    row.querySelector(".cart-qty-plus").addEventListener("click", () => updateCartQty(item.id, 1));

    container.appendChild(row);
  });

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  updatePriceMathSummary(subtotal);
  lucide.createIcons();
}

function updatePriceMathSummary(subtotal) {
  const tax = subtotal * 0.05; // 5% GST
  const delivery = subtotal > 300 ? 0 : 40; // Free delivery above 300
  
  let discount = 0;
  if (appliedCoupon) {
    discount = subtotal * COUPONS[appliedCoupon];
  }

  const grandtotal = subtotal + tax + delivery - discount;

  // Render to Cart Drawer
  document.getElementById("cart-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
  document.getElementById("cart-tax").innerText = `₹${tax.toFixed(2)}`;
  document.getElementById("cart-delivery").innerText = delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`;
  
  const discountRow = document.getElementById("cart-discount-row");
  if (discount > 0) {
    document.getElementById("cart-discount").innerText = `-₹${discount.toFixed(2)}`;
    discountRow.classList.remove("hidden");
  } else {
    discountRow.classList.add("hidden");
  }
  document.getElementById("cart-grandtotal").innerText = `₹${grandtotal.toFixed(2)}`;

  // Synchronize to Checkout Page if open
  const checkSub = document.getElementById("checkout-subtotal");
  if (checkSub) {
    checkSub.innerText = `₹${subtotal.toFixed(2)}`;
    document.getElementById("checkout-tax").innerText = `₹${tax.toFixed(2)}`;
    document.getElementById("checkout-delivery").innerText = delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`;
    
    const checkDiscRow = document.getElementById("checkout-discount-row");
    if (discount > 0) {
      document.getElementById("checkout-discount").innerText = `-₹${discount.toFixed(2)}`;
      checkDiscRow.classList.remove("hidden");
    } else {
      checkDiscRow.classList.add("hidden");
    }
    document.getElementById("checkout-grandtotal").innerText = `₹${grandtotal.toFixed(2)}`;
  }
}

// Wishlist sliding drawers
function renderWishlistItems() {
  const container = document.getElementById("wishlist-items-list");
  if (!container) return;

  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
        <div class="w-16 h-16 bg-slate-50 dark:bg-bakery-cocoa/40 text-slate-300 dark:text-slate-700 rounded-full flex items-center justify-center">
          <i data-lucide="heart" class="w-8 h-8"></i>
        </div>
        <div>
          <h4 class="font-serif font-black text-slate-800 dark:text-orange-50 text-base">Your wishlist is empty</h4>
          <p class="text-xs text-slate-400 mt-1 max-w-[240px]">Save your favorite signature honey cakes and puffs here!</p>
        </div>
        <button onclick="toggleDrawer('wishlist', false)" class="px-5 py-2.5 bg-bakery-brown text-white dark:bg-bakery-golden dark:text-bakery-charcoal font-black text-xs rounded-xl shadow">Explore Menu</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  wishlist.forEach(id => {
    const prod = PRODUCTS.find(p => p.id === id);
    if (!prod) return;

    const row = document.createElement("div");
    row.className = "flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-bakery-borderDark relative";

    row.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}" class="w-14 h-14 object-cover rounded-xl border border-slate-100 dark:border-bakery-borderDark shadow-sm">
      <div class="flex-1 min-w-0">
        <h4 class="font-serif font-black text-xs text-slate-800 dark:text-orange-50 truncate leading-tight">${prod.name}</h4>
        <span class="text-[10px] text-slate-400 font-bold block mt-0.5">${prod.weight}</span>
        <span class="text-xs font-black text-bakery-brown dark:text-bakery-golden block mt-1">₹${prod.discountPrice || prod.price}</span>
      </div>
      <div class="flex flex-col items-end justify-between h-14 shrink-0">
        <button class="remove-wishlist-item text-slate-400 hover:text-red-500 transition-colors" data-id="${prod.id}">
          <i data-lucide="heart" class="w-4 h-4 fill-red-500 text-red-500"></i>
        </button>
        <button class="wishlist-add-to-cart px-3 py-1.5 bg-bakery-brown dark:bg-bakery-golden hover:bg-bakery-dark text-white dark:text-bakery-charcoal text-[10px] font-black rounded-lg transition-transform" data-id="${prod.id}">
          Add Bag
        </button>
      </div>
    `;

    row.querySelector(".remove-wishlist-item").addEventListener("click", () => toggleWishlist(prod.id));
    row.querySelector(".wishlist-add-to-cart").addEventListener("click", () => {
      addToCart(prod.id);
      toggleWishlist(prod.id);
    });

    container.appendChild(row);
  });
  lucide.createIcons();
}


// --- 8. GLOBAL MODAL CONTROLLERS & UTILITIES ---

function toggleDrawer(type, show) {
  const drawer = document.getElementById(`${type}-drawer`);
  const panel = document.getElementById(`${type}-drawer-panel`);
  const backdrop = document.getElementById(`${type}-drawer-backdrop`);
  if (!drawer || !panel || !backdrop) return;

  if (show) {
    if (type === "cart") renderCartItems();
    if (type === "wishlist") renderWishlistItems();

    drawer.classList.remove("pointer-events-none");
    backdrop.classList.add("opacity-100");
    panel.classList.remove("translate-x-full");
    document.body.classList.add("overflow-hidden");
  } else {
    backdrop.classList.remove("opacity-100");
    panel.classList.add("translate-x-full");
    document.body.classList.remove("overflow-hidden");
    setTimeout(() => {
      drawer.classList.add("pointer-events-none");
    }, 500);
  }
}

// Lightbox controller
function openLightbox(imgSrc, titleText) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  if (!modal || !img || !title) return;

  img.src = imgSrc;
  title.innerText = titleText;
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }
}

// Checkout Modal page
function openCheckoutFlow() {
  if (cart.length === 0) {
    showToast("Please add items to your basket first!", "info");
    return;
  }

  // Generate Summary inside Checkout form
  const container = document.getElementById("checkout-summary-list");
  if (container) {
    container.innerHTML = "";
    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "flex items-center justify-between gap-4 text-xs font-bold text-slate-600 dark:text-orange-100/75 pb-2 border-b border-slate-100 dark:border-bakery-borderDark";
      row.innerHTML = `
        <div class="min-w-0 flex-1">
          <span class="text-slate-800 dark:text-orange-50 block truncate leading-tight">${item.name}</span>
          <span class="text-[10px] text-slate-400 block mt-0.5">${item.quantity} x ${item.weight}</span>
        </div>
        <span class="text-slate-800 dark:text-orange-50 shrink-0">₹${(item.price * item.quantity).toFixed(2)}</span>
      `;
      container.appendChild(row);
    });
  }

  // Populate subtotal and maths matching Cart summary
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  updatePriceMathSummary(subtotal);

  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
    toggleDrawer("cart", false); // Close cart drawer
  }
}

function closeCheckoutFlow() {
  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }
}


// --- 9. INTERACTIVE BINDINGS & CONTROLLER TRIGGERS ---

function bindInteractiveControls() {
  // Theme Dark/Light Mode toggle
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    saveLocalStorage();
    showToast(`Switched to ${document.documentElement.classList.contains("dark") ? "Luxurious Cocoa Dark" : "Warm Golden Cream"} theme!`, "sparkles");
  });

  // Sticky header mobile search bar trigger
  document.getElementById("mobile-search-toggle").addEventListener("click", () => {
    const bar = document.getElementById("mobile-search-bar");
    bar.classList.toggle("hidden");
  });

  // Live searches trigger in Header & Menu
  const navSearch = document.getElementById("nav-search");
  const navSearchBtn = document.getElementById("nav-search-btn");
  const mobileSearch = document.getElementById("mobile-search-input");
  const menuSearch = document.getElementById("menu-search-input");

  function triggerLiveSearch(val) {
    searchQuery = val;
    displayLimit = 12;
    refreshMenuDisplay();
    // Scroll to menu if not visible
    if (window.location.hash !== "#menu-section" && val.length > 2) {
      window.location.hash = "#menu-section";
    }
  }

  navSearch.addEventListener("input", (e) => triggerLiveSearch(e.target.value));
  mobileSearch.addEventListener("input", (e) => triggerLiveSearch(e.target.value));
  menuSearch.addEventListener("input", (e) => {
    triggerLiveSearch(e.target.value);
    navSearch.value = e.target.value;
    mobileSearch.value = e.target.value;
  });

  // Reset Filters Banner Trigger
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    searchQuery = "";
    isVegOnly = false;
    isOffersOnly = false;
    activeCategory = "all";
    navSearch.value = "";
    mobileSearch.value = "";
    menuSearch.value = "";
    document.getElementById("filter-veg").classList.remove("border-emerald-500", "bg-emerald-500/10");
    document.getElementById("filter-offers").classList.remove("border-bakery-golden", "bg-bakery-golden/10");
    selectCategoryFilter("all");
  });

  // Sort Options triggers
  document.getElementById("menu-sort").addEventListener("change", (e) => {
    sortOption = e.target.value;
    refreshMenuDisplay();
  });

  // Load More button
  document.getElementById("load-more-btn").addEventListener("click", () => {
    displayLimit += 12;
    refreshMenuDisplay();
  });

  // Quick Veg & Offers Filters
  const vegBtn = document.getElementById("filter-veg");
  vegBtn.addEventListener("click", () => {
    isVegOnly = !isVegOnly;
    vegBtn.classList.toggle("border-emerald-500");
    vegBtn.classList.toggle("bg-emerald-500/10");
    refreshMenuDisplay();
  });

  const offerBtn = document.getElementById("filter-offers");
  offerBtn.addEventListener("click", () => {
    isOffersOnly = !isOffersOnly;
    offerBtn.classList.toggle("border-bakery-golden");
    offerBtn.classList.toggle("bg-bakery-golden/10");
    refreshMenuDisplay();
  });

  // Sliding Cart & Wishlist Trigger triggers
  document.getElementById("cart-toggle-btn").addEventListener("click", () => toggleDrawer("cart", true));
  document.getElementById("cart-drawer-close").addEventListener("click", () => toggleDrawer("cart", false));
  document.getElementById("cart-drawer-backdrop").addEventListener("click", () => toggleDrawer("cart", false));
  
  document.getElementById("wishlist-btn").addEventListener("click", () => toggleDrawer("wishlist", true));
  document.getElementById("wishlist-drawer-close").addEventListener("click", () => toggleDrawer("wishlist", false));
  document.getElementById("wishlist-drawer-backdrop").addEventListener("click", () => toggleDrawer("wishlist", false));

  // Carousel sliders movement triggers
  document.getElementById("popular-prev").addEventListener("click", () => movePopularSlider("prev"));
  document.getElementById("popular-next").addEventListener("click", () => movePopularSlider("next"));

  // Lightbox Close trigger
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-modal").addEventListener("click", (e) => {
    if (e.target.id === "lightbox-modal") closeLightbox();
  });

  // Floating Back to Top scroll trigger
  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
    } else {
      backToTop.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
    }
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Add Special Tea-Time Combo platter to cart
  document.getElementById("add-combo-btn").addEventListener("click", () => {
    // Add Dil Pasand (globalId 118 base), 2x Congress Bun, 2x Veg Puff
    addToCart("prod-118", 1); // Dil Pasand
    addToCart("prod-119", 2); // Congress Bun
    addToCart("prod-101", 2); // Veg Puff
    toggleDrawer("cart", true);
  });

  // Apply Coupon logic in cart Drawer
  document.getElementById("cart-coupon-apply").addEventListener("click", () => {
    const input = document.getElementById("cart-coupon-input");
    const code = input.value.trim().toUpperCase();
    const alertMsg = document.getElementById("coupon-alert-msg");

    if (COUPONS[code]) {
      appliedCoupon = code;
      alertMsg.innerText = `Coupon ${code} applied successfully! Get ${(COUPONS[code] * 100)}% off.`;
      alertMsg.className = "text-[10px] font-bold text-emerald-500 block h-3 -mt-1";
      
      const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      updatePriceMathSummary(subtotal);
      showToast(`Discount coupon ${code} applied!`, "tag");
    } else {
      alertMsg.innerText = "Invalid discount coupon code.";
      alertMsg.className = "text-[10px] font-bold text-red-500 block h-3 -mt-1";
    }
  });

  // Open & Close Checkout modallings
  document.getElementById("cart-checkout-btn").addEventListener("click", openCheckoutFlow);
  document.getElementById("checkout-close").addEventListener("click", closeCheckoutFlow);
  document.getElementById("checkout-modal").addEventListener("click", (e) => {
    if (e.target.id === "checkout-modal") closeCheckoutFlow();
  });

  // Checkout Payment gateway toggle triggers
  const paymentInputs = document.querySelectorAll('input[name="payment-method"]');
  paymentInputs.forEach(input => {
    input.addEventListener("change", () => {
      // Clear borders
      document.querySelectorAll("#payment-gateways-grid label").forEach(lbl => {
        lbl.className = "border border-slate-200 dark:border-bakery-borderDark rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-bakery-cocoa/30 transition-all select-none text-center";
      });
      // Add active borders to checked gateway label
      if (input.checked) {
        input.parentElement.className = "border-2 border-bakery-brown bg-bakery-brown/5 dark:border-bakery-golden dark:bg-bakery-golden/5 rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all select-none text-center";
      }
    });
  });

  // Contact Form Validations
  const contactForm = document.getElementById("contact-form");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateContactForm()) {
      showToast("Thank you! Your message was sent to our bakers.", "send");
      contactForm.reset();
    }
  });

  // Checkout Main Form Validations & trigger Place Order
  const checkoutForm = document.getElementById("checkout-main-form");
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateCheckoutForm()) {
      placeSecureOrder();
    }
  });

  // Close Order Success modal
  document.getElementById("success-done-btn").addEventListener("click", () => {
    document.getElementById("success-modal").classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
    // Empty the cart basket
    cart = [];
    saveLocalStorage();
    updateHeaderWidgets();
    refreshMenuDisplay();
  });

  // Mobile navigation links click auto-close mobile drawer
  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      toggleMobileMenu(false);
    });
  });

  // Hamburger toggle button
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  mobileToggle.addEventListener("click", () => {
    const isVisible = !document.getElementById("mobile-nav-drawer").classList.contains("hidden");
    toggleMobileMenu(!isVisible);
  });

  // Newsletter subscription
  document.getElementById("newsletter-btn").addEventListener("click", () => {
    const email = document.getElementById("newsletter-email");
    const msg = document.getElementById("newsletter-msg");
    if (!email.value || !email.value.includes("@")) {
      msg.innerText = "Please provide a valid email address.";
      msg.className = "text-[11px] font-bold text-red-500 block h-2";
    } else {
      msg.innerText = "Welcome aboard! Premium bakery vouchers sent to your email.";
      msg.className = "text-[11px] font-bold text-emerald-500 block h-2";
      email.value = "";
      showToast("Subscribed to the Baker's Newsletter!", "mail");
    }
  });
}

function toggleMobileMenu(show) {
  const drawer = document.getElementById("mobile-nav-drawer");
  const hamburger = document.getElementById("hamburger-icon");
  const close = document.getElementById("close-icon");
  if (!drawer || !hamburger || !close) return;

  if (show) {
    drawer.classList.remove("hidden");
    hamburger.classList.add("hidden");
    close.classList.remove("hidden");
  } else {
    drawer.classList.add("hidden");
    hamburger.classList.remove("hidden");
    close.classList.add("hidden");
  }
}


// --- 10. FORM VALIDATION LAYERS ---

function validateContactForm() {
  let isValid = true;
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  // Name check
  if (!name) {
    document.getElementById("error-contact-name").innerText = "Full Name is required.";
    isValid = false;
  } else {
    document.getElementById("error-contact-name").innerText = "";
  }

  // Email check
  if (!email || !email.includes("@")) {
    document.getElementById("error-contact-email").innerText = "Please provide a valid email address.";
    isValid = false;
  } else {
    document.getElementById("error-contact-email").innerText = "";
  }

  // Phone check
  if (!phone || phone.length < 10) {
    document.getElementById("error-contact-phone").innerText = "Valid Phone is required.";
    isValid = false;
  } else {
    document.getElementById("error-contact-phone").innerText = "";
  }

  // Message check
  if (!message || message.length < 10) {
    document.getElementById("error-contact-message").innerText = "Inquiry details must be at least 10 chars.";
    isValid = false;
  } else {
    document.getElementById("error-contact-message").innerText = "";
  }

  return isValid;
}

function validateCheckoutForm() {
  let isValid = true;
  const name = document.getElementById("bill-name").value.trim();
  const phone = document.getElementById("bill-phone").value.trim();
  const address = document.getElementById("bill-address").value.trim();
  const landmark = document.getElementById("bill-landmark").value.trim();

  if (!name) {
    document.getElementById("error-bill-name").innerText = "Your billing name is required.";
    isValid = false;
  } else {
    document.getElementById("error-bill-name").innerText = "";
  }

  if (!phone || phone.length < 10) {
    document.getElementById("error-bill-phone").innerText = "Provide a valid WhatsApp mobile number.";
    isValid = false;
  } else {
    document.getElementById("error-bill-phone").innerText = "";
  }

  if (!address || address.length < 12) {
    document.getElementById("error-bill-address").innerText = "Address must be detailed (min 12 characters).";
    isValid = false;
  } else {
    document.getElementById("error-bill-address").innerText = "";
  }

  if (!landmark) {
    document.getElementById("error-bill-landmark").innerText = "Please specify a landmark nearby.";
    isValid = false;
  } else {
    document.getElementById("error-bill-landmark").innerText = "";
  }

  return isValid;
}

// Complete checkout place order
function placeSecureOrder() {
  const name = document.getElementById("bill-name").value.trim();
  const phone = document.getElementById("bill-phone").value.trim();
  const method = document.querySelector('input[name="payment-method"]:checked').value;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const delivery = subtotal > 300 ? 0 : 40;
  
  let discount = 0;
  if (appliedCoupon) {
    discount = subtotal * COUPONS[appliedCoupon];
  }

  const grandtotal = subtotal + tax + delivery - discount;

  // Generate Receipt variables
  const orderId = `#OVEN-${Math.floor(10000 + Math.random() * 90000)}`;
  document.getElementById("receipt-id").innerText = orderId;
  document.getElementById("receipt-name").innerText = name;
  document.getElementById("receipt-phone").innerText = phone;
  document.getElementById("receipt-total").innerText = `₹${grandtotal.toFixed(2)}`;
  
  const modeEl = document.getElementById("receipt-mode");
  if (method === "upi") {
    modeEl.innerText = "UPI (APPROVED)";
    modeEl.className = "text-emerald-500 font-extrabold uppercase";
  } else if (method === "card") {
    modeEl.innerText = "VISA (APPROVED)";
    modeEl.className = "text-sky-500 font-extrabold uppercase";
  } else {
    modeEl.innerText = "CASH ON DELIVERY (PENDING)";
    modeEl.className = "text-amber-500 font-extrabold uppercase";
  }

  // Hide Checkout Modal and show Success overlay
  closeCheckoutFlow();
  
  const successModal = document.getElementById("success-modal");
  if (successModal) {
    successModal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }
}


// --- 11. EXTRA RECONCILIATION SYSTEMS & TOAST POPUPS ---

function showToast(message, iconName = "check") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-animation pointer-events-auto bg-slate-900/95 dark:bg-slate-950/95 text-white py-3.5 px-4.5 rounded-2xl shadow-xl flex items-center gap-3 border border-white/10 max-w-sm font-semibold text-xs";
  toast.innerHTML = `
    <div class="w-6.5 h-6.5 rounded-full bg-bakery-golden text-bakery-charcoal flex items-center justify-center shrink-0">
      <i data-lucide="${iconName}" class="w-4 h-4"></i>
    </div>
    <span class="flex-1">${message}</span>
  `;

  container.appendChild(toast);
  lucide.createIcons();

  // Self destroy after 4 seconds
  setTimeout(() => {
    toast.classList.add("opacity-0", "-translate-x-12");
    toast.style.transition = "all 0.5s ease";
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4000);
}

// Special deal countdown timer (Every hour resets, or count down to evening slot)
function startSpecialDealTimer() {
  let hrs = 2;
  let mins = 45;
  let secs = 59;

  const hrEl = document.getElementById("hours-cnt");
  const mnEl = document.getElementById("mins-cnt");
  const scEl = document.getElementById("secs-cnt");

  setInterval(() => {
    secs--;
    if (secs < 0) {
      secs = 59;
      mins--;
      if (mins < 0) {
        mins = 59;
        hrs--;
        if (hrs < 0) {
          // Reset timer to keep the carousel active
          hrs = 3;
          mins = 0;
          secs = 0;
        }
      }
    }

    if (hrEl) hrEl.innerText = hrs.toString().padStart(2, "0");
    if (mnEl) mnEl.innerText = mins.toString().padStart(2, "0");
    if (scEl) scEl.innerText = secs.toString().padStart(2, "0");
  }, 1000);
}
