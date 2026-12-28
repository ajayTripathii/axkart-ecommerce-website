export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

export const CATEGORIES = [
  { id: "fashion", name: "Fashion", visual: "cat-fashion", color: "#ef4444", count: "9,426+ Products" },
  { id: "mobiles", name: "Mobiles", visual: "cat-mobiles", color: "#2563eb", count: "1,248+ Products" },
  { id: "electronics", name: "Electronics", visual: "cat-electronics", color: "#0f172a", count: "3,820+ Products" },
  { id: "home", name: "Home & Kitchen", visual: "cat-home", color: "#0284c7", count: "2,640+ Products" },
  { id: "beauty", name: "Beauty", visual: "cat-beauty", color: "#db2777", count: "1,950+ Products" },
  { id: "grocery", name: "Grocery", visual: "cat-grocery", color: "#16a34a", count: "4,120+ Products" },
  { id: "sports", name: "Sports", visual: "cat-sports", color: "#ea580c", count: "1,340+ Products" },
  { id: "books", name: "Books", visual: "cat-books", color: "#7c3aed", count: "5,400+ Products" },
  { id: "toys", name: "Kids & Toys", visual: "cat-toys", color: "#f59e0b", count: "1,120+ Products" },
  { id: "furniture", name: "Furniture", visual: "cat-furniture", color: "#d97706", count: "890+ Products" },
  { id: "accessories", name: "Accessories", visual: "cat-accessories", color: "#475569", count: "2,210+ Products" },
  { id: "automotive", name: "Automotive", visual: "cat-automotive", color: "#334155", count: "740+ Products" },
];

export const CATEGORY_TREE = [
  {
    id: "mobiles",
    name: "Mobiles & Tablets",
    sub: "Latest smartphones, tablets and mobile accessories.",
    bannerTitle: "Latest Smartphones",
    bannerSub: "Explore top brands, great prices & exclusive deals on phones",
    bannerCta: "Shop Smartphones",
    items: [
      { name: "Smartphones", visual: "phone" },
      { name: "Feature Phones", visual: "phone" },
      { name: "Tablets", visual: "laptop" },
      { name: "Mobile Cases", visual: "phone" },
      { name: "Chargers & Cables", visual: "charger" },
      { name: "Power Banks", visual: "powerbank" },
      { name: "Screen Protectors", visual: "phone" },
      { name: "Mobile Accessories", visual: "earbuds" },
    ],
  },
  {
    id: "fashion",
    name: "Fashion",
    sub: "Trending apparel, footwear & everyday wardrobe essentials.",
    bannerTitle: "Fashion Fiesta",
    bannerSub: "Up to 60% OFF on top clothing & footwear brands",
    bannerCta: "Shop Fashion",
    items: [
      { name: "Men's T-Shirts", visual: "tshirt" },
      { name: "Running Shoes", visual: "shoes" },
      { name: "Sunglasses", visual: "sunglasses" },
      { name: "Travel Backpacks", visual: "backpack" },
      { name: "Analog Watches", visual: "watch" },
      { name: "Casual Shirts", visual: "tshirt" },
      { name: "Sports Wear", visual: "tshirt" },
      { name: "Footwear", visual: "shoes" },
    ],
  },
  {
    id: "electronics",
    name: "Electronics",
    sub: "Audio gear, laptops, smartwatches & power accessories.",
    bannerTitle: "Electronics Zone",
    bannerSub: "Up to 50% OFF on laptops, headphones & wearables",
    bannerCta: "Shop Electronics",
    items: [
      { name: "Wireless Headphones", visual: "headphones" },
      { name: "Smart Watches", visual: "smartwatch" },
      { name: "Laptops", visual: "laptop" },
      { name: "True Wireless Earbuds", visual: "earbuds" },
      { name: "Bluetooth Speakers", visual: "speaker" },
      { name: "Power Banks", visual: "powerbank" },
      { name: "Fast Chargers", visual: "charger" },
      { name: "Gaming Headsets", visual: "headphones" },
    ],
  },
  {
    id: "home",
    name: "Home & Kitchen",
    sub: "Smart appliances & essentials for a comfortable home.",
    bannerTitle: "Beautiful Homes",
    bannerSub: "Up to 40% OFF on kitchen appliances & decor",
    bannerCta: "Shop Home",
    items: [
      { name: "Air Fryers", visual: "airfryer" },
      { name: "Mixer Grinders", visual: "mixer" },
      { name: "Kitchen Essentials", visual: "mixer" },
      { name: "Home Decor", visual: "default" },
      { name: "Furniture", visual: "default" },
      { name: "Storage & Organizers", visual: "default" },
      { name: "Lighting", visual: "default" },
      { name: "Home Appliances", visual: "airfryer" },
    ],
  },
];

export const ALL_PRODUCTS = [
  {
    id: 101,
    name: "boAt Rockerz 550 Wireless Headphones",
    brand: "boAt",
    cat: "electronics",
    price: 1499,
    mrp: 4999,
    off: "70% OFF",
    rating: 4.5,
    reviewsText: "12.4K",
    visual: "headphones",
    colorHex: "#1e293b",
    specs: "Deep Bass | Up to 40 Hours | Built-in Mic",
    seller: "AX Electronics",
  },
  {
    id: 102,
    name: "Men's Classic Running Shoes",
    brand: "Urban Style",
    cat: "fashion",
    price: 1399,
    mrp: 1999,
    off: "30% OFF",
    rating: 4.3,
    reviewsText: "7.4K",
    visual: "shoes",
    colorHex: "#f97316",
    specs: "Size: UK 8 | Color: White | Lightweight",
    seller: "Urban Style Store",
  },
  {
    id: 103,
    name: "10000mAh Fast Charging Power Bank",
    brand: "realme",
    cat: "electronics",
    price: 999,
    mrp: 1399,
    off: "29% OFF",
    rating: 4.2,
    reviewsText: "6.1K",
    visual: "powerbank",
    colorHex: "#0f172a",
    stock: "out",
    specs: "Dual USB | 20W | Quick Charge",
    seller: "AX Electronics",
  },
  {
    id: 104,
    name: "Noise ColorFit Pulse 2 Smartwatch",
    brand: "Noise",
    cat: "electronics",
    price: 1299,
    mrp: 1999,
    off: "35% OFF",
    rating: 4.5,
    reviewsText: "9.6K",
    visual: "smartwatch",
    stock: "low",
    colorHex: "#1e293b",
    specs: "1.8\" Display | Bluetooth Calling | 100+ Sports",
    seller: "Tech Trendz",
  },
  {
    id: 105,
    name: "boAt Airdopes 141 True Wireless",
    brand: "boAt",
    cat: "electronics",
    price: 1299,
    mrp: 2499,
    off: "48% OFF",
    rating: 4.4,
    reviewsText: "12.8K",
    visual: "earbuds",
    stock: "out",
    colorHex: "#0f172a",
    specs: "42H Playtime | ASAP Charge | ENx Tech",
    seller: "AX Electronics",
  },
  {
    id: 106,
    name: "JBL Go 3 Portable Bluetooth Speaker",
    brand: "JBL",
    cat: "electronics",
    price: 2999,
    mrp: 3999,
    off: "25% OFF",
    rating: 4.5,
    reviewsText: "7.9K",
    visual: "speaker",
    stock: "low",
    colorHex: "#1e293b",
    specs: "IP67 Waterproof | JBL Pro Sound | USB-C",
    seller: "AX Electronics",
  },
  {
    id: 107,
    name: "Samsung 25W Fast Charger",
    brand: "Samsung",
    cat: "electronics",
    price: 1099,
    mrp: 1499,
    off: "27% OFF",
    rating: 4.6,
    reviewsText: "3.8K",
    visual: "charger",
    colorHex: "#2563eb",
    specs: "Super Fast Charging | USB Type-C",
    seller: "AX Electronics",
  },
  {
    id: 108,
    name: "AXKART Travel Backpack (32L)",
    brand: "AXKART",
    cat: "fashion",
    price: 899,
    mrp: 1599,
    off: "44% OFF",
    rating: 4.6,
    reviewsText: "4.2K",
    visual: "backpack",
    colorHex: "#1e3a8a",
    specs: "Water Resistant | 15.6\" Laptop Sleeve",
    seller: "AXKART Official",
  },
  {
    id: 109,
    name: "Samsung Galaxy A15 5G",
    brand: "Samsung",
    cat: "mobiles",
    price: 17429,
    mrp: 21499,
    off: "19% OFF",
    rating: 4.5,
    reviewsText: "3.2K",
    visual: "samsung",
    stock: "out",
    colorHex: "#2563eb",
    specs: "6GB RAM | 128GB | 5G | sAMOLED",
    seller: "AX Mobiles",
  },
  {
    id: 110,
    name: "Apple iPhone 15 (128GB)",
    brand: "Apple",
    cat: "mobiles",
    price: 59999,
    mrp: 79900,
    off: "25% OFF",
    rating: 4.8,
    reviewsText: "5.8K",
    visual: "iphone",
    stock: "low",
    colorHex: "#7c3aed",
    specs: "128GB | 5G | A16 Bionic | Dynamic Island",
    seller: "AX Mobiles",
  },
  {
    id: 111,
    name: "OnePlus Nord CE 4 5G",
    brand: "OnePlus",
    cat: "mobiles",
    price: 24999,
    mrp: 30999,
    off: "19% OFF",
    rating: 4.5,
    reviewsText: "2.9K",
    visual: "oneplus",
    colorHex: "#0d9488",
    specs: "8GB RAM | 128GB | 100W SUPERVOOC",
    seller: "AX Mobiles",
  },
  {
    id: 112,
    name: "Xiaomi Redmi Note 13 5G",
    brand: "Xiaomi",
    cat: "mobiles",
    price: 13999,
    mrp: 19999,
    off: "30% OFF",
    rating: 4.5,
    reviewsText: "4.2K",
    visual: "redmi",
    stock: "low",
    colorHex: "#1e293b",
    specs: "6GB RAM | 128GB | 108MP Camera",
    seller: "AX Mobiles",
  },
  {
    id: 113,
    name: "Roadster Men's Round Neck Cotton T-Shirt",
    brand: "Roadster",
    cat: "fashion",
    price: 499,
    mrp: 999,
    off: "50% OFF",
    rating: 4.5,
    reviewsText: "3.2K",
    visual: "tshirt",
    colorHex: "#1e3a8a",
    specs: "100% Pure Cotton | Regular Fit",
    seller: "Urban Style Store",
  },
  {
    id: 114,
    name: "U.S. Polo Assn. Men's Polo T-Shirt",
    brand: "U.S. Polo Assn.",
    cat: "fashion",
    price: 1099,
    mrp: 1999,
    off: "45% OFF",
    rating: 4.4,
    reviewsText: "1.9K",
    visual: "polo",
    colorHex: "#2563eb",
    specs: "Breathable Pique | Classic Collar",
    seller: "Urban Style Store",
  },
  {
    id: 115,
    name: "Digital Air Fryer 5L",
    brand: "Philips",
    cat: "home",
    price: 4999,
    mrp: 7999,
    off: "38% OFF",
    rating: 4.4,
    reviewsText: "642",
    visual: "airfryer",
    colorHex: "#1e293b",
    specs: "5L Capacity | Rapid Air | Touch Panel",
    seller: "Home Essentials",
  },
  {
    id: 116,
    name: "750W Pro Mixer Grinder",
    brand: "Philips",
    cat: "home",
    price: 2899,
    mrp: 4599,
    off: "37% OFF",
    rating: 4.3,
    reviewsText: "2.1K",
    visual: "mixer",
    colorHex: "#2563eb",
    specs: "3 Stainless Jars | Overload Protection",
    seller: "Home Essentials",
  },
  {
    id: 117,
    name: "SlimBook Pro Laptop (i5, 8GB, 512GB)",
    brand: "HP",
    cat: "electronics",
    price: 44999,
    mrp: 59999,
    off: "25% OFF",
    rating: 4.5,
    reviewsText: "1.1K",
    visual: "laptop",
    colorHex: "#1e293b",
    specs: "15.6\" FHD | Intel Core i5 | Windows 11",
    seller: "AX Electronics",
  },
  {
    id: 118,
    name: "Polarized UV400 Sunglasses",
    brand: "Fastrack",
    cat: "fashion",
    price: 899,
    mrp: 1799,
    off: "50% OFF",
    rating: 4.4,
    reviewsText: "1.9K",
    visual: "sunglasses",
    colorHex: "#0f172a",
    specs: "UV400 Protection | Lightweight Frame",
    seller: "Urban Style Store",
  },
  {
    id: 119,
    name: "Philips All-in-One Grooming & Trimmer Kit",
    brand: "Philips",
    cat: "beauty",
    price: 1399,
    mrp: 2199,
    off: "36% OFF",
    rating: 4.5,
    reviewsText: "4.6K",
    visual: "trimmer",
    colorHex: "#0f172a",
    specs: "60 Min Cordless | Self-Sharpening Blades",
    seller: "AX Personal Care",
  },
  {
    id: 120,
    name: "Glow & Care Daily Skincare Combo",
    brand: "AXKART",
    cat: "beauty",
    price: 649,
    mrp: 1199,
    off: "46% OFF",
    rating: 4.4,
    reviewsText: "2.3K",
    visual: "cat-beauty",
    colorHex: "#db2777",
    specs: "Vitamin C Serum + Face Wash | Paraben Free",
    seller: "AX Personal Care",
  },
  {
    id: 121,
    name: "Organic Daily Grocery & Dry Fruits Hamper",
    brand: "AXKART",
    cat: "grocery",
    price: 549,
    mrp: 899,
    off: "39% OFF",
    rating: 4.6,
    reviewsText: "3.1K",
    visual: "cat-grocery",
    colorHex: "#16a34a",
    specs: "Fresh Almonds, Cashews & Raisins | 1kg Pack",
    seller: "AX Fresh Mart",
  },
  {
    id: 122,
    name: "Pro Tournament Football & Pump Combo",
    brand: "AXKART",
    cat: "sports",
    price: 799,
    mrp: 1499,
    off: "47% OFF",
    rating: 4.5,
    reviewsText: "1.8K",
    visual: "cat-sports",
    colorHex: "#ea580c",
    specs: "Size 5 | Water-Resistant PU | Free Needle & Pump",
    seller: "AX Sports Hub",
  },
  {
    id: 123,
    name: "Smart Fitness Band & Sports Tracker",
    brand: "Noise",
    cat: "sports",
    price: 1499,
    mrp: 2999,
    off: "50% OFF",
    rating: 4.4,
    reviewsText: "5.2K",
    visual: "band",
    colorHex: "#1e293b",
    specs: "Heart Rate | SpO2 | 14-Day Battery",
    seller: "Tech Trendz",
  },
  {
    id: 124,
    name: "Bestselling Productivity & Finance Books Set",
    brand: "AXKART",
    cat: "books",
    price: 499,
    mrp: 999,
    off: "50% OFF",
    rating: 4.8,
    reviewsText: "6.4K",
    visual: "cat-books",
    colorHex: "#7c3aed",
    specs: "Paperback Collector's Edition | Set of 3",
    seller: "AX Books India",
  },
  {
    id: 125,
    name: "Full-Face Matte Black Riding Helmet",
    brand: "AXKART",
    cat: "automotive",
    price: 1599,
    mrp: 2699,
    off: "41% OFF",
    rating: 4.6,
    reviewsText: "2.9K",
    visual: "cat-automotive",
    colorHex: "#334155",
    specs: "ISI Certified | Anti-Scratch Visor | Air Vents",
    seller: "AX Auto Gear",
  },
  {
    id: 126,
    name: "Soft Plush Teddy & Kids Learning Toy Set",
    brand: "AXKART",
    cat: "toys",
    price: 449,
    mrp: 899,
    off: "50% OFF",
    rating: 4.7,
    reviewsText: "1.5K",
    visual: "cat-toys",
    colorHex: "#f59e0b",
    specs: "Ultra Soft | Child Safe | Washable",
    seller: "AX Kids Store",
  },
  {
    id: 127,
    name: "Modern Fabric Single-Seater Accent Sofa",
    brand: "AXKART",
    cat: "furniture",
    price: 11999,
    mrp: 19999,
    off: "40% OFF",
    rating: 4.5,
    reviewsText: "840",
    visual: "cat-furniture",
    colorHex: "#d97706",
    specs: "Solid Wood Frame | High-Density Foam",
    seller: "Home Essentials",
  },
  {
    id: 128,
    name: "Classic Analog Leather Strap Watch",
    brand: "Fastrack",
    cat: "accessories",
    price: 1599,
    mrp: 2999,
    off: "47% OFF",
    rating: 4.5,
    reviewsText: "3.4K",
    visual: "watch",
    colorHex: "#475569",
    specs: "Water Resistant | 2-Year Warranty",
    seller: "Urban Style Store",
  },
  {
    id: 129,
    name: "Hydra Glow Vitamin C Face Serum (30ml)",
    brand: "GlowCraft",
    cat: "beauty",
    price: 549,
    mrp: 999,
    off: "45% OFF",
    rating: 4.6,
    reviewsText: "4.1K",
    visual: "beauty-serum",
    colorHex: "#f59e0b",
    specs: "20% Vitamin C + Hyaluronic Acid | Paraben Free",
    seller: "AXKART Beauty Hub",
  },
  {
    id: 130,
    name: "Velora Daily Hydrating Day Cream (50g)",
    brand: "Velora",
    cat: "beauty",
    price: 449,
    mrp: 799,
    off: "44% OFF",
    rating: 4.4,
    reviewsText: "2.8K",
    visual: "beauty-cream",
    colorHex: "#ec4899",
    specs: "SPF 30 | Non-Greasy All Skin Types",
    seller: "AXKART Beauty Hub",
  },
  {
    id: 131,
    name: "Silk Matte Long-Wear Lipstick (Rose)",
    brand: "Velora",
    cat: "beauty",
    price: 399,
    mrp: 699,
    off: "43% OFF",
    rating: 4.5,
    reviewsText: "5.3K",
    visual: "beauty-lipstick",
    colorHex: "#be185d",
    specs: "12-Hour Stay | Shea Butter Enriched",
    seller: "AXKART Beauty Hub",
  },
  {
    id: 132,
    name: "Farm-Fresh Organic Produce & Veggie Basket",
    brand: "AXKART Fresh",
    cat: "grocery",
    price: 349,
    mrp: 499,
    off: "30% OFF",
    rating: 4.7,
    reviewsText: "6.4K",
    visual: "grocery-produce",
    colorHex: "#16a34a",
    specs: "3.5 kg Assorted | Harvested Daily",
    seller: "AXKART Fresh Mart",
  },
  {
    id: 133,
    name: "Premium Instant Roast Coffee & Breakfast Pack",
    brand: "Nescafé",
    cat: "grocery",
    price: 479,
    mrp: 650,
    off: "26% OFF",
    rating: 4.6,
    reviewsText: "8.2K",
    visual: "coffee",
    colorHex: "#78350f",
    specs: "200g Rich Arabica Blend | Fresh Sealed",
    seller: "AXKART Fresh Mart",
  },
  {
    id: 134,
    name: "Pro Tournament Match Basketball (Size 7)",
    brand: "Wilson",
    cat: "sports",
    price: 1199,
    mrp: 1999,
    off: "40% OFF",
    rating: 4.6,
    reviewsText: "3.1K",
    visual: "sports-basketball",
    colorHex: "#ea580c",
    specs: "Indoor/Outdoor Composite Leather | Air Pump Free",
    seller: "AXKART Sports Arena",
  },
  {
    id: 135,
    name: "AirRunner Pro Sprint Training Shoes",
    brand: "Urban Style",
    cat: "sports",
    price: 1999,
    mrp: 3999,
    off: "50% OFF",
    rating: 4.5,
    reviewsText: "4.7K",
    visual: "sports-runner",
    colorHex: "#dc2626",
    specs: "Air-Cushion Sole | Breathable Flyknit",
    seller: "AXKART Sports Arena",
  },
  {
    id: 136,
    name: "AXKART Pro Gym & Strength Training Kit",
    brand: "AXKART",
    cat: "sports",
    price: 2499,
    mrp: 4499,
    off: "44% OFF",
    rating: 4.7,
    reviewsText: "2.4K",
    visual: "sports-gym",
    colorHex: "#1e293b",
    specs: "Resistance Bands + Wrist Wraps + Jump Rope",
    seller: "AXKART Sports Arena",
  },
  {
    id: 137,
    name: "Modern Startup & Strategy Hardcover Collection",
    brand: "Penguin Books",
    cat: "books",
    price: 699,
    mrp: 1299,
    off: "46% OFF",
    rating: 4.8,
    reviewsText: "5.9K",
    visual: "books-hardcover",
    colorHex: "#7c3aed",
    specs: "3-Book Hardcover Set | Business & Growth",
    seller: "AXKART Book House",
  },
  {
    id: 138,
    name: "Mindset & Self-Growth Bestseller Paperback",
    brand: "HarperCollins",
    cat: "books",
    price: 299,
    mrp: 599,
    off: "50% OFF",
    rating: 4.7,
    reviewsText: "9.1K",
    visual: "books-novel",
    colorHex: "#0284c7",
    specs: "320 Pages | International Bestseller",
    seller: "AXKART Book House",
  },
  {
    id: 139,
    name: "Classic World Literature Collector's Edition",
    brand: "Oxford Press",
    cat: "books",
    price: 549,
    mrp: 999,
    off: "45% OFF",
    rating: 4.6,
    reviewsText: "3.2K",
    visual: "books-classic",
    colorHex: "#d97706",
    specs: "Boxed Gift Edition | Ribbon Bookmark",
    seller: "AXKART Book House",
  },
  {
    id: 140,
    name: "Cruiser Pro Matte Riding Jacket & Gloves Set",
    brand: "AXKART",
    cat: "automotive",
    price: 2999,
    mrp: 4999,
    off: "40% OFF",
    rating: 4.5,
    reviewsText: "1.9K",
    visual: "auto-cruiser",
    colorHex: "#0f172a",
    specs: "Abrasion-Resistant Mesh | Knuckle-Guard Gloves",
    seller: "AXKART Auto Gear",
  },
  {
    id: 141,
    name: "AXKART UV400 Polarized Riding Goggles",
    brand: "Fastrack",
    cat: "automotive",
    price: 699,
    mrp: 1499,
    off: "53% OFF",
    rating: 4.4,
    reviewsText: "2.3K",
    visual: "goggles",
    colorHex: "#1e293b",
    specs: "Anti-Glare Night/Day Lens | Helmet-Fit Strap",
    seller: "AXKART Auto Gear",
  },
  {
    id: 142,
    name: "10000mAh Waterproof Bike & Car Power Bank",
    brand: "realme",
    cat: "automotive",
    price: 1199,
    mrp: 2199,
    off: "45% OFF",
    rating: 4.5,
    reviewsText: "3.6K",
    visual: "powerbank-auto",
    colorHex: "#0ea5e9",
    specs: "Dual USB Fast Charge | Touring Ready",
    seller: "AXKART Auto Gear",
  },
  {
    id: 143,
    name: "boAt Type-C Braided Fast Charging Cable (1.5m)",
    brand: "boAt",
    cat: "electronics",
    price: 179,
    mrp: 399,
    off: "55% OFF",
    rating: 4.5,
    reviewsText: "7.8K",
    visual: "cable-usbc",
    colorHex: "#dc2626",
    specs: "3A Fast Charge | Nylon Braided | 10000+ Bends",
    seller: "AX Electronics",
  },
  {
    id: 144,
    name: "Roadster Breathable Cotton Ankle Socks (Pack of 3)",
    brand: "Roadster",
    cat: "fashion",
    price: 189,
    mrp: 399,
    off: "53% OFF",
    rating: 4.4,
    reviewsText: "4.1K",
    visual: "socks",
    colorHex: "#1e293b",
    specs: "Combed Cotton | Anti-Odor Heel Cushion",
    seller: "Urban Style Store",
  },
];

export const INITIAL_CART = [
  { ...ALL_PRODUCTS[0], qty: 1, selected: true },
  { ...ALL_PRODUCTS[1], qty: 1, selected: true },
  { ...ALL_PRODUCTS[2], qty: 1, selected: true },
];

const FOOTWEAR_SIZE_CHART = {
  title: "Men's Footwear Size Chart",
  cols: ["UK / India", "US", "EU", "Foot Length (cm)"],
  rows: [
    ["6 UK", "7", "40", "25.0 cm"],
    ["7 UK", "8", "41", "25.8 cm"],
    ["8 UK", "9", "42", "26.7 cm"],
    ["9 UK", "10", "43", "27.5 cm"],
    ["10 UK", "11", "44", "28.3 cm"],
  ],
  note: "Measure from heel to longest toe. If you are between sizes, pick the larger UK size.",
};

const APPAREL_SIZE_CHART = {
  title: "Men's Apparel Size Chart",
  cols: ["Size", "Chest (in)", "Shoulder (in)", "Length (in)"],
  rows: [
    ["S", "38\"", "16.5\"", "27.0\""],
    ["M", "40\"", "17.5\"", "28.0\""],
    ["L", "42\"", "18.5\"", "29.0\""],
    ["XL", "44\"", "19.5\"", "30.0\""],
    ["XXL", "46\"", "20.5\"", "31.0\""],
  ],
  note: "Garment measurements in inches. Regular comfortable fit.",
};

const DEFAULT_COLORS = [
  { name: "Carbon Black", hex: "#1e293b", tint: "#1e293b", filter: "grayscale(1) contrast(1.18) brightness(1.04)", priceDelta: 0 },
  { name: "Royal Blue", hex: "#2563eb", tint: "#2563eb", filter: "contrast(1.08) brightness(1.04)", priceDelta: 0 },
  { name: "Frost Silver", hex: "#94a3b8", tint: "#94a3b8", filter: "grayscale(0.9) contrast(1.04) brightness(1.06)", priceDelta: 50 },
  { name: "Crimson Red", hex: "#dc2626", tint: "#dc2626", filter: "contrast(1.08) brightness(1.04)", priceDelta: 0 },
];

const MOBILE_COLORS = [
  { name: "Titanium Blue", hex: "#2563eb", tint: "#2563eb", filter: "contrast(1.06) brightness(1.04)", priceDelta: 0 },
  { name: "Obsidian Black", hex: "#1e293b", tint: "#1e293b", filter: "grayscale(1) contrast(1.18) brightness(1.04)", priceDelta: 0 },
  { name: "Desert Gold", hex: "#d97706", tint: "#d97706", filter: "contrast(1.06) brightness(1.04)", priceDelta: 500 },
  { name: "Emerald Green", hex: "#059669", tint: "#059669", filter: "contrast(1.06) brightness(1.04)", priceDelta: 0 },
  { name: "Rose Titanium", hex: "#e11d48", tint: "#e11d48", filter: "contrast(1.06) brightness(1.04)", priceDelta: 500 },
];

const IPHONE_COLORS = [
  { name: "Titanium Blue", hex: "#2563eb", img: "/assets/variants/iphone-blue.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Obsidian Black", hex: "#1e293b", img: "/assets/prod-iphone.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Desert Gold", hex: "#d97706", img: "/assets/variants/iphone-gold.jpg", tint: "", filter: "", priceDelta: 500 },
  { name: "Emerald Green", hex: "#059669", img: "/assets/variants/iphone-green.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Rose Titanium", hex: "#e11d48", img: "/assets/variants/iphone-rose.jpg", tint: "", filter: "", priceDelta: 500 },
];

const HEADPHONES_COLORS = [
  { name: "Carbon Black", hex: "#1e293b", img: "/assets/prod-headphones.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Cobalt Blue", hex: "#2563eb", img: "/assets/variants/headphones-blue.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Crimson Red", hex: "#dc2626", img: "/assets/variants/headphones-red.jpg", tint: "", filter: "", priceDelta: 50 },
  { name: "Arctic Silver", hex: "#94a3b8", img: "/assets/variants/headphones-silver.jpg", tint: "", filter: "", priceDelta: 0 },
];

const ELECTRONICS_COLORS = [
  { name: "Carbon Black", hex: "#1e293b", tint: "#1e293b", filter: "grayscale(1) contrast(1.18) brightness(1.04)", priceDelta: 0 },
  { name: "Cobalt Blue", hex: "#2563eb", tint: "#2563eb", filter: "contrast(1.08) brightness(1.04)", priceDelta: 0 },
  { name: "Crimson Red", hex: "#dc2626", tint: "#dc2626", filter: "contrast(1.08) brightness(1.04)", priceDelta: 50 },
  { name: "Arctic Silver", hex: "#94a3b8", tint: "#94a3b8", filter: "grayscale(0.9) contrast(1.05) brightness(1.06)", priceDelta: 0 },
  { name: "Forest Teal", hex: "#0d9488", tint: "#0d9488", filter: "contrast(1.08) brightness(1.04)", priceDelta: 100 },
];

const SHOE_COLORS = [
  { name: "Ice Bolt", hex: "#3b82f6", img: "/assets/variants/shoes-ice-bolt.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Midnight Navy", hex: "#1e3a8a", img: "/assets/variants/shoes-midnight-navy.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Slate Orange", hex: "#f97316", img: "/assets/prod-shoes.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Aqua Mint", hex: "#14b8a6", img: "/assets/variants/shoes-aqua-mint.jpg", tint: "", filter: "", priceDelta: 100 },
  { name: "Cloud White", hex: "#e2e8f0", img: "/assets/variants/shoes-cloud-white.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Carbon Black", hex: "#1e293b", img: "/assets/variants/shoes-carbon-black.jpg", tint: "", filter: "", priceDelta: 50 },
];

const FASHION_COLORS = [
  { name: "Classic Navy", hex: "#1e3a8a", tint: "#1e40af", filter: "contrast(1.08) brightness(1.04)", priceDelta: 0 },
  { name: "Charcoal Black", hex: "#1f2937", tint: "#1f2937", filter: "grayscale(1) contrast(1.18) brightness(1.04)", priceDelta: 0 },
  { name: "Olive Green", hex: "#4d7c0f", tint: "#65a30d", filter: "contrast(1.08) brightness(1.04)", priceDelta: 50 },
  { name: "Maroon Red", hex: "#991b1b", tint: "#dc2626", filter: "contrast(1.08) brightness(1.04)", priceDelta: 0 },
  { name: "Sky Blue", hex: "#0284c7", tint: "#0ea5e9", filter: "contrast(1.06) brightness(1.04)", priceDelta: 0 },
];

const TSHIRT_COLORS = [
  { name: "Classic White", img: "/assets/prod-tshirt-hd.jpg", priceDelta: 0 },
  { name: "Royal Blue", img: "/assets/variants/tshirt-blue-hd.jpg", priceDelta: 0 },
  { name: "Crimson Red", img: "/assets/variants/tshirt-red-hd.jpg", priceDelta: 50 },
  { name: "Olive Green", img: "/assets/variants/tshirt-olive-hd.jpg", priceDelta: 50 },
  { name: "Mustard Gold", img: "/assets/variants/tshirt-yellow-hd.jpg", priceDelta: 50 },
  { name: "Jet Black", img: "/assets/variants/tshirt-black-hd.jpg", priceDelta: 0 },
];

const RUNNER_COLORS = [
  { name: "Neon Volt Black", hex: "#84cc16", img: "/assets/prod-runner-hd.jpg", tint: "", filter: "", priceDelta: 0 },
];

const SUNGLASSES_COLORS = [
  { name: "Matte Black", hex: "#0f172a", img: "/assets/prod-sunglasses-hd.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Tortoise Brown", hex: "#78350f", img: "/assets/variants/sunglasses-tortoise-hd.jpg", tint: "", filter: "", priceDelta: 50 },
];

const GOGGLES_COLORS = [
  { name: "Matte Black Smoke", hex: "#0f172a", img: "/assets/prod-goggles.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Amber Night-Vision", hex: "#d97706", img: "/assets/variants/goggles-amber.jpg", tint: "", filter: "", priceDelta: 50 },
  { name: "Cobalt Blue Mirror", hex: "#2563eb", img: "/assets/variants/goggles-blue.jpg", tint: "", filter: "", priceDelta: 50 },
  { name: "Crimson Red Iridium", hex: "#dc2626", img: "/assets/variants/goggles-red.jpg", tint: "", filter: "", priceDelta: 100 },
];

const POLO_COLORS = [
  { name: "Classic Navy", img: "/assets/prod-polo.jpg", priceDelta: 0 },
  { name: "Maroon Red", img: "/assets/variants/polo-maroon.jpg", priceDelta: 50 },
  { name: "Olive Green", img: "/assets/variants/polo-olive.jpg", priceDelta: 50 },
  { name: "Forest Teal", img: "/assets/variants/polo-teal.jpg", priceDelta: 50 },
  { name: "Jet Black", img: "/assets/variants/polo-black.jpg", priceDelta: 0 },
];

const BACKPACK_COLORS = [
  { name: "Charcoal Grey", img: "/assets/prod-backpack.jpg", priceDelta: 0 },
  { name: "Midnight Navy", img: "/assets/variants/backpack-navy.jpg", priceDelta: 50 },
  { name: "Olive Green", img: "/assets/variants/backpack-olive.jpg", priceDelta: 50 },
];

const SMARTWATCH_COLORS = [
  { name: "Jet Black", img: "/assets/prod-smartwatch.jpg", priceDelta: 0 },
  { name: "Ocean Blue", img: "/assets/variants/smartwatch-blue.jpg", priceDelta: 0 },
  { name: "Rose Gold", img: "/assets/variants/smartwatch-rose.jpg", priceDelta: 100 },
  { name: "Forest Green", img: "/assets/variants/smartwatch-green.jpg", priceDelta: 0 },
];

const EARBUDS_COLORS = [
  { name: "Active Black", img: "/assets/prod-earbuds.jpg", priceDelta: 0 },
  { name: "Royal Blue", img: "/assets/variants/earbuds-blue.jpg", priceDelta: 0 },
  { name: "Pearl White", img: "/assets/variants/earbuds-white.jpg", priceDelta: 100 },
];

const SPEAKER_COLORS = [
  { name: "Midnight Black", img: "/assets/prod-speaker.jpg", priceDelta: 0 },
  { name: "Squad Blue", img: "/assets/variants/speaker-blue.jpg", priceDelta: 0 },
  { name: "Fiesta Red", img: "/assets/variants/speaker-red.jpg", priceDelta: 100 },
];

const SAMSUNG_COLORS = [
  { name: "Blue Black", img: "/assets/prod-samsung.jpg", priceDelta: 0 },
  { name: "Light Blue", img: "/assets/variants/samsung-blue.jpg", priceDelta: 0 },
  { name: "Champagne Gold", img: "/assets/variants/samsung-gold.jpg", priceDelta: 500 },
];

const ONEPLUS_COLORS = [
  { name: "Dark Chrome", img: "/assets/prod-oneplus.jpg", priceDelta: 0 },
  { name: "Celadon Marble", img: "/assets/variants/oneplus-green.jpg", priceDelta: 0 },
  { name: "Glacier Blue", img: "/assets/variants/oneplus-blue.jpg", priceDelta: 500 },
];

const WATCH_COLORS = [
  { name: "Two-Tone Gold", img: "/assets/prod-watch-analog.webp", priceDelta: 0 },
  { name: "Champagne Gold", img: "/assets/variants/watch-champagne.jpg", priceDelta: 150 },
  { name: "Silver Steel", img: "/assets/variants/watch-silver.jpg", priceDelta: 0 },
  { name: "Sunset Orange", img: "/assets/variants/watch-orange.jpg", priceDelta: 100 },
];

const BAND_COLORS = [
  { name: "Carbon Black", hex: "#0f172a", img: "/assets/prod-band-hd.jpg", tint: "", filter: "", priceDelta: 0 },
  { name: "Cobalt Blue", hex: "#2563eb", img: "/assets/variants/band-blue-hd.jpg", tint: "", filter: "", priceDelta: 0 },
];

export function getProductVariants(product) {
  if (!product) return { colors: null, sizes: null, sizeLabel: "Size", sizeChart: null, defaultSizeIdx: 0 };

  let colors = null;
  let sizes = null;
  let sizeLabel = "Size";
  let sizeChart = null;
  let defaultSizeIdx = 0;
  let sizeDeltas = null;

  if (product.visual === "shoes") {
    colors = SHOE_COLORS;
    sizes = ["6 UK", "7 UK", "8 UK", "9 UK", "10 UK"];
    sizeDeltas = [0, 0, 0, 100, 150];
    defaultSizeIdx = 3; // 9 UK
    sizeChart = FOOTWEAR_SIZE_CHART;
  } else if (product.visual === "sports-runner") {
    colors = RUNNER_COLORS;
    sizes = ["6 UK", "7 UK", "8 UK", "9 UK", "10 UK"];
    sizeDeltas = [0, 0, 0, 100, 150];
    defaultSizeIdx = 3; // 9 UK
    sizeChart = FOOTWEAR_SIZE_CHART;
  } else if (product.visual === "sunglasses") {
    colors = SUNGLASSES_COLORS;
    sizes = ["Free Size", "Wide Fit"];
    sizeDeltas = [0, 100];
    sizeLabel = "Frame Fit";
  } else if (product.visual === "goggles") {
    colors = GOGGLES_COLORS;
    sizes = ["Free Size (Helmet Fit)"];
    sizeDeltas = [0];
    sizeLabel = "Fit";
  } else if (product.visual === "tshirt") {
    colors = TSHIRT_COLORS;
    sizes = ["S", "M", "L", "XL", "XXL"];
    sizeDeltas = [0, 0, 0, 30, 50];
    defaultSizeIdx = 2; // L
    sizeChart = APPAREL_SIZE_CHART;
  } else if (product.visual === "polo") {
    colors = POLO_COLORS;
    sizes = ["S", "M", "L", "XL", "XXL"];
    sizeDeltas = [0, 0, 0, 30, 50];
    defaultSizeIdx = 2; // L
    sizeChart = APPAREL_SIZE_CHART;
  } else if (product.visual === "backpack") {
    colors = BACKPACK_COLORS;
  } else if (product.visual === "iphone") {
    colors = IPHONE_COLORS;
    sizes = ["128 GB", "256 GB"];
    sizeDeltas = [0, 10000];
    sizeLabel = "Storage";
  } else if (product.visual === "samsung") {
    colors = SAMSUNG_COLORS;
    sizes = ["128 GB", "256 GB"];
    sizeDeltas = [0, 8000];
    sizeLabel = "Storage";
  } else if (product.visual === "oneplus") {
    colors = ONEPLUS_COLORS;
    sizes = ["128 GB", "256 GB"];
    sizeDeltas = [0, 6000];
    sizeLabel = "Storage";
  } else if (product.cat === "mobiles") {
    sizes = ["128 GB", "256 GB"];
    sizeDeltas = [0, 7000];
    sizeLabel = "Storage";
  } else if (product.visual === "headphones") {
    colors = HEADPHONES_COLORS;
  } else if (product.visual === "earbuds") {
    colors = EARBUDS_COLORS;
  } else if (product.visual === "speaker") {
    colors = SPEAKER_COLORS;
  } else if (product.visual === "laptop") {
    sizes = ["8GB / 512GB", "16GB / 512GB", "16GB / 1TB"];
    sizeDeltas = [0, 8000, 15000];
    sizeLabel = "Config";
  } else if (product.visual === "smartwatch") {
    colors = SMARTWATCH_COLORS;
    sizes = ["42 mm", "46 mm"];
    sizeDeltas = [0, 2000];
    sizeLabel = "Dial Size";
  } else if (product.visual === "watch") {
    colors = WATCH_COLORS;
    sizes = ["42 mm", "46 mm"];
    sizeDeltas = [0, 1500];
    sizeLabel = "Dial Size";
  } else if (product.visual === "band") {
    colors = BAND_COLORS;
    sizes = ["Regular"];
    sizeLabel = "Strap Size";
  }

  const basePrice = Number(product.price) || 999;
  const baseMrp = Number(product.mrp) || basePrice;
  const mappedColors = colors
    ? colors.map((c) => ({
        ...c,
        price: basePrice + (c.priceDelta || 0),
        mrp: baseMrp,
      }))
    : null;

  return { colors: mappedColors, sizes, sizeDeltas, sizeLabel, sizeChart, defaultSizeIdx };
}

const REVIEW_AUTHORS = [
  { name: "Rahul Sharma", city: "Bengaluru" },
  { name: "Priya Nair", city: "Mumbai" },
  { name: "Amit Verma", city: "New Delhi" },
  { name: "Sneha Patel", city: "Ahmedabad" },
  { name: "Vikram Singh", city: "Jaipur" },
  { name: "Ananya Iyer", city: "Chennai" },
  { name: "Rohan Deshmukh", city: "Pune" },
  { name: "Karan Malhotra", city: "Chandigarh" },
];

const REVIEW_DATES = ["14 Dec 2026", "09 Dec 2026", "28 Nov 2026", "16 Nov 2026", "02 Nov 2026", "21 Oct 2026", "08 Oct 2026", "25 Sep 2026", "12 Sep 2026", "30 Aug 2026"];

const REVIEW_TEMPLATES = [
  { delta: 1, title: "Worth every rupee — excellent quality", body: (s, p, sel) => `Bought ${p.name} last week and the ${s.toLowerCase()} is genuinely impressive. Packaging from ${sel} was spotless and the product is 100% original with proper invoice.` },
  { delta: 1, title: "Fast delivery & authentic finish", body: (s, p) => `Exactly as shown in the photos. Great value at ₹${(p.price || 499).toLocaleString("en-IN")} with quick next-day delivery. Would definitely recommend!` },
  { delta: 0, title: "Solid everyday pick", body: (s, p) => `Using it daily for 3 weeks without any issues. ${p.brand} really nailed the finish and comfort at this price point. Go for it without second thoughts.` },
  { delta: 0, title: "Good product, minor niggles", body: (s, p) => `Overall a good purchase. ${s} is nice, but I wish the instructions were clearer. Still, for this price ${p.brand} delivers well. 4 stars fair.` },
  { delta: 1, title: "Exceeded my expectations!", body: (s, p) => `Honestly did not expect this level of quality at this budget. The ${s.toLowerCase()} feels premium and it arrived 2 days early. Very happy with the purchase.` },
  { delta: -1, title: "Decent, but could be better", body: (s, p) => `Product works as described, but the ${s.toLowerCase()} is average compared to some rivals. If you can grab it on a bank offer, it becomes a much better deal.` },
  { delta: 1, title: "Perfect gift, loved it", body: (s, p) => `Gifted this to my brother and he absolutely loves it. ${p.brand} quality is consistent and the box looked premium. Great gifting option.` },
  { delta: 0, title: "Value for money at this price", body: (s, p) => `Compared 3-4 options before buying this one. Feature-to-price ratio of ${p.name} is the best in segment. ${s} has held up well so far.` },
  { delta: 1, title: "Repeat buyer — quality is consistent", body: (s, p) => `Second product I have bought from ${p.brand} and the quality is just as good as the first. Genuine product, sealed pack, easy replacement policy. Highly recommended.` },
  { delta: 0, title: "Does the job well", body: (s, p) => `No complaints so far after a month of use. The ${s.toLowerCase()} is reliable and delivery by AXKART was smooth. A safe, sensible buy.` },
];

export function getProductReviews(product) {
  if (!product) {
    return { ratingCountText: "1,240", reviewsCountText: "312", items: [] };
  }
  const seed = Number(product.id) || 101;
  const baseReviews = Math.max(180, Math.round((seed % 17) * 210 + (product.rating || 4.4) * 140));
  const baseRatings = Math.round(baseReviews * 3.8);
  const specHint = product.specs ? product.specs.split("|")[0].trim() : "build quality";
  const seller = product.seller || "AXKART";

  const mk = (off, i) => {
    const t = REVIEW_TEMPLATES[i];
    return {
      author: REVIEW_AUTHORS[(seed + off) % REVIEW_AUTHORS.length],
      rating: Math.min(5, Math.max(1, Math.round(product.rating || 4.5) + t.delta)),
      title: t.title,
      body: t.body(specHint, product, seller),
      date: REVIEW_DATES[(seed + i) % REVIEW_DATES.length],
      helpful: 8 + ((seed * (i + 3) + off * 7) % 48),
      unhelpful: (seed + i) % 5,
      verified: i % 4 !== 3,
      hasImage: i % 3 === 0,
    };
  };
  const items = REVIEW_TEMPLATES.map((_, i) => mk(i * 3, i));

  const r5 = Math.round(baseRatings * 0.62);
  const r4 = Math.round(baseRatings * 0.23);
  const r3 = Math.round(baseRatings * 0.08);
  const r2 = Math.round(baseRatings * 0.04);
  const r1 = Math.max(12, baseRatings - r5 - r4 - r3 - r2);

  return {
    ratingCountText: baseRatings.toLocaleString("en-IN"),
    reviewsCountText: baseReviews.toLocaleString("en-IN"),
    breakdown: [
      { star: 5, count: r5, pct: 62, color: "#16a34a" },
      { star: 4, count: r4, pct: 23, color: "#16a34a" },
      { star: 3, count: r3, pct: 8, color: "#22c55e" },
      { star: 2, count: r2, pct: 4, color: "#f59e0b" },
      { star: 1, count: r1, pct: 3, color: "#ef4444" },
    ],
    features: [
      { label: "Quality", score: (Math.min(4.9, (product.rating || 4.4) + 0.1)).toFixed(1) },
      { label: "Value for Money", score: (Math.min(4.9, (product.rating || 4.4))).toFixed(1) },
      { label: "Design & Finish", score: (Math.min(4.9, (product.rating || 4.4) + 0.2)).toFixed(1) },
      { label: "Durability", score: (Math.max(4.0, (product.rating || 4.4) - 0.1)).toFixed(1) },
    ],
    items,
  };
}

export function getProductQA(product) {
  if (!product) return [];
  const seed = Number(product.id) || 101;
  const specText = product.specs || "original build quality";
  const seller = product.seller || "AXKART";

  let catQ = {
    q: `How is the everyday durability and finish of ${product.name}?`,
    a: `It features ${specText} and is tested for daily use. Most buyers rate its build quality 4.5★+.`,
  };
  if (product.cat === "fashion" || product.cat === "sports") {
    catQ = {
      q: "Is the sizing true to Indian standard fit, and is it washable?",
      a: `Yes, it follows standard Indian sizing (${specText}). Check the Size Chart above for exact measurements.`,
    };
  } else if (product.cat === "mobiles" || product.cat === "electronics") {
    catQ = {
      q: "Does this support fast charging and come sealed with original accessories?",
      a: `Yes, it ships in a factory-sealed ${product.brand} box with ${specText} and all standard in-box accessories.`,
    };
  } else if (product.cat === "beauty" || product.cat === "grocery") {
    catQ = {
      q: "What is the shelf life / expiry date of the batch currently shipping?",
      a: `Fresh stock from ${seller} with 18–24 months remaining shelf life from manufacturing date.`,
    };
  }

  return [
    {
      id: `${seed}-1`,
      votes: 34 + (seed % 25),
      q: `Is this ${product.brand} product 100% original and does it carry brand warranty?`,
      a: `Yes, ${product.name} is 100% genuine sourced directly from authorized ${product.brand} distributors by ${seller}, with official warranty support.`,
      by: `${seller} · Official Seller`,
      date: "16 Dec 2026",
    },
    {
      id: `${seed}-2`,
      votes: 21 + (seed % 19),
      q: catQ.q,
      a: catQ.a,
      by: "Vikram S. · Certified Buyer",
      date: "11 Dec 2026",
    },
    {
      id: `${seed}-3`,
      votes: 14 + (seed % 12),
      q: "Is Cash on Delivery (COD) and 7-day replacement available on this item?",
      a: "Yes, Cash on Delivery, UPI, EMI, and 7-day hassle-free replacement are available across serviceable pincodes.",
      by: "AXKART Support · Verified",
      date: "04 Dec 2026",
    },
    {
      id: `${seed}-4`,
      votes: 9 + (seed % 8),
      q: "How fast is delivery and what if the item arrives damaged?",
      a: "Eligible for FREE Next-Day Delivery on orders above ₹499. Any transit damage is covered under instant replacement.",
      by: "Sneha P. · Certified Buyer",
      date: "27 Nov 2026",
    },
    {
      id: `${seed}-5`,
      votes: 12 + (seed % 11),
      q: `What is the return window if I don't like the ${product.name} after using it?`,
      a: "You get a 7-day easy replacement/refund window from the date of delivery. Just raise the request from My Orders — pickup is scheduled within 24 hrs.",
      by: "Rohan D. · Certified Buyer",
      date: "22 Nov 2026",
    },
    {
      id: `${seed}-6`,
      votes: 8 + (seed % 6),
      q: "Does No Cost EMI available on this product? Which cards are supported?",
      a: "Yes! No Cost EMI starts from 3 months on HDFC, ICICI, SBI and Axis credit cards, plus debit card EMI on select banks. Interest is fully borne by the seller.",
      by: "AXKART Support · Verified",
      date: "18 Nov 2026",
    },
    {
      id: `${seed}-7`,
      votes: 6 + (seed % 9),
      q: `Can I use exchange offer on this? How much value will I get for my old device?`,
      a: "Exchange value depends on your old device's model & condition — up to ₹2,000 off can be applied at checkout after a quick diagnostic questions.",
      by: "Amit V. · Certified Buyer",
      date: "14 Nov 2026",
    },
    {
      id: `${seed}-8`,
      votes: 5 + (seed % 5),
      q: `Is this compatible with Indian voltage / plug points?`,
      a: `Yes, all ${product.brand} products sold in India ship with Indian standard plugs and are rated 220–240V unless mentioned otherwise on the box.`,
      by: "Priya N. · Certified Buyer",
      date: "09 Nov 2026",
    },
    {
      id: `${seed}-9`,
      votes: 4 + (seed % 4),
      q: "Is GST invoice provided with the package for business claims?",
      a: "Yes, a GST invoice is included in the box and also sent to your registered email. You can add your GSTIN at checkout for input credit.",
      by: `${seller} · Official Seller`,
      date: "02 Nov 2026",
    },
    {
      id: `${seed}-10`,
      votes: 3 + (seed % 3),
      q: "Is the product the latest 2026 model or an old stock?",
      a: "All units shipped are the latest manufacturing batch from the brand. You can verify the manufacturing date on the box barcode — old stock is never dispatched.",
      by: "Karan M. · Certified Buyer",
      date: "28 Oct 2026",
    },
    {
      id: `${seed}-11`,
      votes: 3,
      q: "Does it come with the brand's official app support / after-sales service centers?",
      a: `Yes, ${product.brand} has 350+ authorized service centers across India. Warranty claims are processed within 5–7 working days.`,
      by: "Ananya I. · Certified Buyer",
      date: "19 Oct 2026",
    },
  ];
}

export const INITIAL_WISHLIST = ALL_PRODUCTS.slice(0, 12);

export const USER_ORDERS = [
  {
    id: "AXK26873942",
    date: "06 Dec 2026, 11:24 AM",
    status: "Shipped",
    deliveryText: "Expected Delivery: 10 Dec 2026",
    name: "boAt Rockerz 550 Wireless Headphones",
    meta: "Color: Carbon Black | Qty: 1",
    seller: "AX Electronics",
    price: 1699,
    mrp: 2999,
    off: "40% OFF",
    visual: "headphones",
  },
  {
    id: "AXK26872109",
    date: "01 Dec 2026, 04:36 PM",
    status: "Delivered",
    deliveryText: "Delivered on 04 Dec 2026",
    name: "Men's Classic Running Shoes",
    meta: "Size: UK 8 | Color: White | Qty: 1",
    seller: "Urban Style Store",
    price: 1299,
    mrp: 1999,
    off: "35% OFF",
    visual: "shoes",
  },
  {
    id: "AXK26871087",
    date: "28 Nov 2026, 09:12 AM",
    status: "Out for Delivery",
    deliveryText: "Arriving Today · 08 Dec 2026",
    name: "Noise ColorFit Pulse 2 Smartwatch",
    meta: "Color: Jet Black | Qty: 1",
    seller: "Tech Trendz",
    price: 1299,
    mrp: 1999,
    off: "35% OFF",
    visual: "smartwatch",
  },
  {
    id: "AXK26869871",
    date: "22 Nov 2026, 02:05 PM",
    status: "Cancelled",
    deliveryText: "Cancelled on 23 Nov 2026",
    name: "10000mAh Fast Charging Power Bank",
    meta: "Dual USB | 20W | Qty: 1",
    seller: "AX Electronics",
    price: 999,
    mrp: 1399,
    off: "28% OFF",
    visual: "powerbank",
  },
  {
    id: "AXK26867530",
    date: "18 Nov 2026, 10:47 AM",
    status: "Returned & Refunded",
    deliveryText: "Refund Completed 25 Nov 2026",
    name: "AXKART Travel Backpack (32L)",
    meta: "Color: Navy Blue | Qty: 1",
    seller: "AXKART Official",
    price: 899,
    mrp: 1599,
    off: "44% OFF",
    visual: "backpack",
  },
];

export const USER_ADDRESSES = [
  {
    id: 1,
    type: "Home",
    name: "Suraj Kumar",
    phone: "+91 98XXXXXX10",
    line: "H.No. 45, A-Block, Gomti Nagar",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226010",
    note: "Primary delivery address for all your orders.",
    primary: true,
  },
  {
    id: 2,
    type: "Office",
    name: "Suraj Kumar",
    phone: "+91 98XXXXXX10",
    line: "Tower-B, 3rd Floor, Vibhuti Khand, Gomti Nagar",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226010",
    note: "Office delivery address.",
    primary: false,
  },
  {
    id: 3,
    type: "Family",
    name: "Suraj Kumar",
    phone: "+91 98XXXXXX10",
    line: "H.No. 12, Near City Mall, Aliganj",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pin: "226024",
    note: "Alternate address for family or personal use.",
    primary: false,
  },
];

export const REWARDS_TXNS = [
  { date: "06 Dec 2026, 11:24 AM", title: "Shopping Reward", sub: "Earned on order purchase", delta: "+120 pts", positive: true, ref: "AXK26873942", status: "Pending" },
  { date: "04 Dec 2026, 03:16 PM", title: "Reward Redemption", sub: "Used for order discount", delta: "-200 pts", positive: false, ref: "AXK26872110", status: "Completed" },
  { date: "02 Dec 2026, 09:32 AM", title: "AXKART Credit Added", sub: "Promotional credit", delta: "+₹150.00", positive: true, ref: "CRED-000458", status: "Available" },
  { date: "01 Dec 2026, 07:48 PM", title: "Shopping Reward", sub: "Earned on order purchase", delta: "+350 pts", positive: true, ref: "AXK26870450", status: "Completed" },
  { date: "28 Nov 2026, 11:00 PM", title: "Points Expired", sub: "Unused points expired", delta: "-50 pts", positive: false, ref: "EXP-000102", status: "Expired" },
];

const PRODUCT_IN_THE_BOX = {
  101: [
    { label: "1N Rockerz 550 Headphones", isMain: true },
    { label: "1N Micro-USB & AUX Cable", icon: "cable" },
    { label: "1N User Manual & Warranty Card", icon: "manual" },
  ],
  102: [
    { label: "1 Pair Running Shoes", isMain: true },
    { label: "1 Pair Extra Shoe Laces", icon: "sparkles" },
    { label: "1N Branded Shoe Box & Care Tag", icon: "package" },
  ],
  103: [
    { label: "1N 10000mAh Power Bank", isMain: true },
    { label: "1N USB-A to Type-C Cable", icon: "cable" },
    { label: "1N User Guide & Warranty Card", icon: "shield" },
  ],
  104: [
    { label: "1N ColorFit Pulse 2 Watch", isMain: true },
    { label: "1N Magnetic Charging Cable", icon: "charger" },
    { label: "1N Quick Start Guide & Warranty", icon: "manual" },
  ],
  105: [
    { label: "1N Airdopes 141 + Charging Case", isMain: true },
    { label: "1N Type-C Cable & 2 Pair Ear Tips", icon: "cable" },
    { label: "1N User Manual & Warranty Card", icon: "manual" },
  ],
  106: [
    { label: "1N JBL Go 3 Portable Speaker", isMain: true },
    { label: "1N USB Type-C Charging Cable", icon: "cable" },
    { label: "1N Quick Start Guide & Safety Sheet", icon: "book" },
  ],
  107: [
    { label: "1N 25W USB-C Power Adapter", isMain: true },
    { label: "1N Detachable USB-C to C Cable", icon: "cable" },
    { label: "1N Quick Guide & Warranty Leaflet", icon: "manual" },
  ],
  108: [
    { label: "1N 32L Travel Backpack", isMain: true },
    { label: "1N Detachable Rain Cover", icon: "shield" },
    { label: "1N Care Guide & Warranty Tag", icon: "tag" },
  ],
  109: [
    { label: "1N Galaxy A15 5G Handset", isMain: true },
    { label: "1N USB Type-C Data Cable", icon: "cable" },
    { label: "1N SIM Ejector Pin & Quick Guide", icon: "manual" },
  ],
  110: [
    { label: "1N Apple iPhone 15 (128GB)", isMain: true },
    { label: "1N USB-C Charge Cable (1m)", icon: "cable" },
    { label: "1N Documentation & SIM Tool", icon: "manual" },
  ],
  111: [
    { label: "1N OnePlus Nord CE 4 5G", isMain: true },
    { label: "1N 100W SUPERVOOC Adapter & Cable", icon: "charger" },
    { label: "1N Protective Case & SIM Ejector", icon: "smartphone" },
  ],
  112: [
    { label: "1N Redmi Note 13 5G Handset", isMain: true },
    { label: "1N 33W Charger & Type-C Cable", icon: "charger" },
    { label: "1N Clear TPU Case & SIM Tool", icon: "shield" },
  ],
  113: [
    { label: "1N 100% Cotton Round Neck Tee", isMain: true },
    { label: "1N Brand Hangtag & Size Label", icon: "tag" },
    { label: "1N Wash & Garment Care Guide", icon: "shirt" },
  ],
  114: [
    { label: "1N Piqué Knit Polo T-Shirt", isMain: true },
    { label: "1N Spare Collar Button Pack", icon: "sparkles" },
    { label: "1N Authenticity Tag & Care Label", icon: "shield" },
  ],
  115: [
    { label: "1N 5L Digital Air Fryer Unit", isMain: true },
    { label: "1N Non-Stick Crisper Basket & Tray", icon: "utensils" },
    { label: "1N Recipe Booklet & Warranty Card", icon: "book" },
  ],
  116: [
    { label: "1N 750W Motor Base Unit", isMain: true },
    { label: "3N Stainless Steel Jars + Lids", icon: "layers" },
    { label: "1N Spatula, Manual & Warranty Card", icon: "manual" },
  ],
  117: [
    { label: "1N SlimBook Pro 15.6\" Laptop", isMain: true },
    { label: "1N 65W AC Power Adapter & Cord", icon: "charger" },
    { label: "1N Setup Guide & Warranty Booklet", icon: "book" },
  ],
  118: [
    { label: "1N Polarized UV400 Sunglasses", isMain: true },
    { label: "1N Hard Zippered Carry Case", icon: "case" },
    { label: "1N Microfiber Cleaning Cloth", icon: "sparkles" },
  ],
  119: [
    { label: "1N Cordless Trimmer Handle", isMain: true },
    { label: "6N Beard, Nose & Body Combs", icon: "sliders" },
    { label: "1N Cleaning Brush, Pouch & Charger", icon: "charger" },
  ],
  120: [
    { label: "1N Vitamin C Face Wash (100ml)", isMain: true },
    { label: "1N Day Serum & Moisturizer", icon: "droplets" },
    { label: "1N Daily Skincare Routine Card", icon: "manual" },
  ],
  121: [
    { label: "1N Almonds & Cashews Pack", isMain: true },
    { label: "1N Cold-Pressed Honey & Green Tea", icon: "coffee" },
    { label: "1N Resealable Freshness Pouches", icon: "package" },
  ],
  122: [
    { label: "1N Size-5 Match Football", isMain: true },
    { label: "1N Dual-Action Hand Air Pump", icon: "wind" },
    { label: "2N Inflation Needles & Carry Net", icon: "package" },
  ],
  123: [
    { label: "1N Smart Fitness Band", isMain: true },
    { label: "1N Clip-On USB Charging Dock", icon: "charger" },
    { label: "1N Extra Sport Strap & Manual", icon: "watch" },
  ],
  124: [
    { label: "3N Paperback Bestseller Books", isMain: true },
    { label: "2N Magnetic Quote Bookmarks", icon: "bookmark" },
    { label: "1N Protective Shrink-Wrap Box", icon: "package" },
  ],
  125: [
    { label: "1N ISI-Certified Riding Helmet", isMain: true },
    { label: "1N Anti-Scratch Clear Visor", icon: "shield" },
    { label: "1N Drawstring Helmet Carry Bag", icon: "package" },
  ],
  126: [
    { label: "1N Soft Plush Teddy Bear", isMain: true },
    { label: "1N Alphabet & Number Puzzle Set", icon: "puzzle" },
    { label: "1N Gift-Ready Carry Pouch", icon: "gift" },
  ],
  127: [
    { label: "1N Upholstered Accent Chair Body", isMain: true },
    { label: "4N Solid Wood Legs + Allen Key", icon: "wrench" },
    { label: "1N Assembly Guide & 3-Yr Warranty", icon: "manual" },
  ],
  128: [
    { label: "1N Fastrack Analog Wristwatch", isMain: true },
    { label: "1N Branded Presentation Watch Box", icon: "package" },
    { label: "1N 2-Year Warranty Card & Cushion", icon: "shield" },
  ],
  129: [
    { label: "1N Vitamin C Face Serum (30ml)", isMain: true },
    { label: "1N Glass Dropper Applicator", icon: "droplets" },
    { label: "1N Usage & Skincare Guide", icon: "manual" },
  ],
  130: [
    { label: "1N Velora Day Cream Jar (50g)", isMain: true },
    { label: "1N Inner Protective Seal", icon: "shield" },
    { label: "1N Daily Routine Leaflet", icon: "manual" },
  ],
  131: [
    { label: "1N Silk Matte Lipstick (Rose)", isMain: true },
    { label: "1N Protective Outer Carton", icon: "package" },
    { label: "1N Shade & Care Card", icon: "sparkles" },
  ],
  132: [
    { label: "3.5kg Organic Produce Basket", isMain: true },
    { label: "1N Breathable Eco-Mesh Bag", icon: "package" },
    { label: "1N Farm Harvest Quality Tag", icon: "tag" },
  ],
  133: [
    { label: "1N Arabica Roast Coffee Jar (200g)", isMain: true },
    { label: "1N Aroma-Lock Freshness Lid", icon: "coffee" },
    { label: "1N Brewing Guide Card", icon: "manual" },
  ],
  134: [
    { label: "1N Size-7 Match Basketball", isMain: true },
    { label: "1N Hand Air Pump + 2 Needles", icon: "wind" },
    { label: "1N Mesh Ball Carry Net", icon: "package" },
  ],
  135: [
    { label: "1 Pair Sprint Training Shoes", isMain: true },
    { label: "1 Pair Extra Performance Laces", icon: "sparkles" },
    { label: "1N Branded Shoe Box & Care Tag", icon: "package" },
  ],
  136: [
    { label: "1N Pro Resistance & Gym Kit", isMain: true },
    { label: "1 Pair Wrist Wraps + Jump Rope", icon: "sliders" },
    { label: "1N Drawstring Gym Carry Bag", icon: "package" },
  ],
  137: [
    { label: "3N Hardcover Strategy Books", isMain: true },
    { label: "2N Magnetic Quote Bookmarks", icon: "bookmark" },
    { label: "1N Collector's Slipcase Box", icon: "package" },
  ],
  138: [
    { label: "1N Mindset Bestseller Paperback", isMain: true },
    { label: "1N Ribbed Reading Bookmark", icon: "bookmark" },
    { label: "1N Protective Sleeve", icon: "book" },
  ],
  139: [
    { label: "1N Collector's Literature Edition", isMain: true },
    { label: "1N Gold-Foil Ribbon Bookmark", icon: "bookmark" },
    { label: "1N Hardbound Gift Slipcase", icon: "gift" },
  ],
  140: [
    { label: "1N Matte Riding Jacket", isMain: true },
    { label: "1 Pair Knuckle-Guard Gloves", icon: "shield" },
    { label: "1N Detachable Rain Liner", icon: "package" },
  ],
  141: [
    { label: "1N Polarized Riding Goggles", isMain: true },
    { label: "1N Helmet-Fit Elastic Strap", icon: "sliders" },
    { label: "1N Microfiber Pouch & Cloth", icon: "sparkles" },
  ],
  142: [
    { label: "1N 10000mAh Rugged Power Bank", isMain: true },
    { label: "1N Heavy-Duty USB-C Cable", icon: "cable" },
    { label: "1N User Manual & 1-Yr Warranty", icon: "manual" },
  ],
};

export function getInTheBox(product) {
  if (!product) return [];
  if (PRODUCT_IN_THE_BOX[product.id]) {
    return PRODUCT_IN_THE_BOX[product.id];
  }
  return [
    { label: `1N ${product.name}`, isMain: true },
    { label: "1N Original Brand Packaging", icon: "package" },
    { label: "1N Care Guide & Warranty Card", icon: "shield" },
  ];
}

/* ---------- Stock & "Notify Me" (Flipkart-style) ---------- */
// stock: "in" (default) | "low" (only a few left) | "out" (sold out -> Notify Me)

export function getStockStatus(product) {
  if (!product) return "in";
  return product.stock || "in";
}

export function isOutOfStock(product) {
  return getStockStatus(product) === "out";
}

const NOTIFY_KEY = "axkart_notify_me";

export function loadNotifyList() {
  try {
    return JSON.parse(window.localStorage.getItem(NOTIFY_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveNotifyList(list) {
  try {
    window.localStorage.setItem(NOTIFY_KEY, JSON.stringify(list));
  } catch {}
}

export function isNotifying(productId) {
  return loadNotifyList().some((n) => n.id === productId);
}

export function toggleNotify(product) {
  const list = loadNotifyList();
  const idx = list.findIndex((n) => n.id === product.id);
  if (idx >= 0) {
    list.splice(idx, 1);
    saveNotifyList(list);
    return { notifying: false, message: "You will not be notified for this item" };
  }
  list.unshift({ id: product.id, name: product.name, at: new Date().toISOString() });
  saveNotifyList(list);
  return {
    notifying: true,
    message: `We will notify you when ${product.name} is back in stock`,
  };
}
