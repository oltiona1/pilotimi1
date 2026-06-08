// ═══════════════════════════════════
// Petit — Product Catalog
// ═══════════════════════════════════

const PRODUCTS = [
  // ── Girls ──
  {
    id: 1,
    name: "Linen Sundress",
    category: "girls",
    subcategory: "dresses",
    price: 48.00,
    description: "Light and airy linen sundress with delicate flutter sleeves. Perfect for warm summer days. Made from 100% European linen.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Ivory", "Sage", "Blush"],
    badge: "new",
    gradient: "linear-gradient(135deg, #f8f0e8, #e8d8c8)",
    image: "assets/images/product-01.png"
  },
  {
    id: 2,
    name: "Ruffle Blouse",
    category: "girls",
    subcategory: "tops",
    price: 34.00,
    description: "Charming organic cotton blouse with ruffled collar and mother-of-pearl buttons. A timeless piece for any occasion.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["White", "Sky Blue"],
    badge: null,
    gradient: "linear-gradient(135deg, #f0f0f8, #e0e0f0)"
  },
  {
    id: 3,
    name: "Pleated Skirt",
    category: "girls",
    subcategory: "bottoms",
    price: 42.00,
    description: "Graceful pleated midi skirt in soft brushed cotton. Elastic waistband for comfort and easy dressing.",
    sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y"],
    colors: ["Navy", "Dusty Pink"],
    badge: null,
    gradient: "linear-gradient(135deg, #e8e8f0, #d4d4e4)"
  },
  {
    id: 4,
    name: "Organic Cotton Dress",
    category: "girls",
    subcategory: "dresses",
    price: 52.00,
    originalPrice: 65.00,
    description: "Beautiful A-line dress in GOTS-certified organic cotton. Features a charming Peter Pan collar and pockets!",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Daffodil", "Lavender"],
    badge: "sale",
    gradient: "linear-gradient(135deg, #f8f4e8, #f0e8d0)",
    image: "assets/images/product-03.jpg"
  },
  {
    id: 5,
    name: "Cardigan Sweater",
    category: "girls",
    subcategory: "knitwear",
    price: 38.00,
    description: "Cozy merino-wool blend cardigan with wooden buttons. Layer over dresses or tees for cooler days.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Oatmeal", "Rose"],
    badge: null,
    gradient: "linear-gradient(135deg, #f0e8e8, #e8d8d8)"
  },
  {
    id: 6,
    name: "Embroidered Denim Jacket",
    category: "girls",
    subcategory: "outerwear",
    price: 58.00,
    originalPrice: 72.00,
    description: "Mini denim jacket with hand-embroidered floral details. A statement piece that goes with everything.",
    sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Washed Blue"],
    badge: "sale",
    gradient: "linear-gradient(135deg, #dce4f0, #c8d4e4)"
  },

  // ── Boys ──
  {
    id: 7,
    name: "Explorer Cotton Set",
    category: "boys",
    subcategory: "sets",
    price: 36.00,
    description: "Two-piece set: soft cotton tee and relaxed-fit shorts. Built for playground adventures and tree climbing.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Khaki", "Olive", "Navy"],
    badge: "new",
    gradient: "linear-gradient(135deg, #e8f0e8, #d0e0d0)",
    image: "assets/images/product-02.jpg"
  },
  {
    id: 8,
    name: "Linen Button-Down Shirt",
    category: "boys",
    subcategory: "tops",
    price: 40.00,
    description: "Crisp linen button-down with a relaxed fit. Equally sharp for family dinners and weekend exploring.",
    sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y"],
    colors: ["White", "Sky Blue", "Stripe"],
    badge: "organic",
    gradient: "linear-gradient(135deg, #e8f0f8, #d4e4f0)"
  },
  {
    id: 9,
    name: "Adventure Cargo Pants",
    category: "boys",
    subcategory: "bottoms",
    price: 44.00,
    description: "Hard-wearing organic cotton cargo pants with reinforced knees. More pockets than they'll know what to do with.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y"],
    colors: ["Sage Green", "Sand", "Navy"],
    badge: "organic",
    gradient: "linear-gradient(135deg, #e8ece0, #d8e0d0)"
  },
  {
    id: 10,
    name: "Pocket Tee 3-Pack",
    category: "boys",
    subcategory: "basics",
    price: 32.00,
    description: "Three-pack of super-soft organic cotton tees with chest pocket. The everyday essential, perfected.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y"],
    colors: ["White/Navy/Stripe"],
    badge: null,
    gradient: "linear-gradient(135deg, #f0f0f4, #e4e4ec)",
    image: "assets/images/product-04.jpg"
  },
  {
    id: 11,
    name: "Hooded Rain Jacket",
    category: "boys",
    subcategory: "outerwear",
    price: 56.00,
    originalPrice: 70.00,
    description: "Waterproof hooded rain jacket with taped seams. Puddle-jumping approved. Packs into its own pocket.",
    sizes: ["3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y"],
    colors: ["Yellow", "Navy"],
    badge: "sale",
    gradient: "linear-gradient(135deg, #f8f4e0, #f0e8c8)"
  },
  {
    id: 12,
    name: "Knit Crewneck Sweater",
    category: "boys",
    subcategory: "knitwear",
    price: 42.00,
    description: "Chunky knit crewneck in a soft cotton blend. Timeless style that layers beautifully over collared shirts.",
    sizes: ["2-3Y", "3-4Y", "4-5Y", "5-6Y"],
    colors: ["Cream", "Charcoal", "Rust"],
    badge: null,
    gradient: "linear-gradient(135deg, #ece8e4, #e0d8d4)"
  }
];

// Category gradients for placeholders
const CATEGORY_GRADIENTS = {
  girls: { gradient: "linear-gradient(135deg, #f5e6e0, #e8d5cb)", label: "Girls" },
  boys: { gradient: "linear-gradient(135deg, #dce8f0, #c5d5e0)", label: "Boys" },
  baby: { gradient: "linear-gradient(135deg, #e8f0e0, #d5e5cc)", label: "Baby" },
  accessories: { gradient: "linear-gradient(135deg, #f0ebe0, #e5dcc8)", label: "Accessories" }
};

// Get products by category
function getProductsByCategory(category) {
  return PRODUCTS.filter(p => p.category === category);
}

// Get a product by ID
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

// Format price
function formatPrice(price) {
  return '$' + price.toFixed(2);
}

// Generate product image HTML (real image or gradient fallback)
// basePath: '' for root pages, '../' for pages/ subdirectory
function productImageHTML(product, basePath = '') {
  if (product.image) {
    return `<img src="${basePath}${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block';">` +
           `<div class="img-inner" style="background:${product.gradient};display:none;"></div>`;
  }
  return `<div class="img-inner" style="background:${product.gradient};"></div>`;
}
