import React, { createContext, useContext, useEffect, useState } from "react";

const LangCtx = createContext({ lang: "EN", setLang: () => {} });

const HI_DICT = {
  // Top bar & Header
  "Welcome to": "स्वागत है",
  "Shop Smart. Live Better.": "स्मार्ट खरीदें, बेहतर जिएं।",
  "Free Delivery on Orders Above": "मुफ्त डिलीवरी — ऑर्डर ₹499 से अधिक पर",
  "Become a Seller": "विक्रेता बनें",
  "Customer Service": "ग्राहक सेवा",
  "Help Center": "सहायता केंद्र",
  "Track Order": "ऑर्डर ट्रैक करें",
  "Get the App": "ऐप डाउनलोड करें",
  "Download App": "ऐप डाउनलोड करें",
  "Deliver to": "डिलीवरी स्थान",
  "Choose your location": "अपना स्थान चुनें",
  "Delivery options and speeds may vary for different locations": "विभिन्न स्थानों के लिए डिलीवरी विकल्प और समय अलग हो सकते हैं",
  "Apply": "लागू करें",
  "Manage Saved Addresses →": "सहेजे गए पते प्रबंधित करें →",
  "All": "सभी",
  "All Categories": "सभी श्रेणियाँ",
  "All Products": "सभी उत्पाद",
  "Mobiles": "मोबाइल",
  "Mobiles & Smartphones": "मोबाइल और स्मार्टफोन",
  "Fashion": "फैशन",
  "Fashion & T-Shirts": "फैशन और टी-शर्ट",
  "Electronics": "इलेक्ट्रॉनिक्स",
  "Electronics & Audio": "इलेक्ट्रॉनिक्स और ऑडियो",
  "Home & Kitchen": "घर और रसोई",
  "Beauty & Personal Care": "सौंदर्य और व्यक्तिगत देखभाल",
  "Beauty": "सौंदर्य",
  "Grocery": "किराना",
  "Grocery & Fresh Mart": "किराना और फ्रेश मार्ट",
  "Sports": "खेल",
  "Sports & Fitness": "खेल और फिटनेस",
  "Books": "किताबें",
  "Books & Stationery": "किताबें और स्टेशनरी",
  "Automotive": "ऑटोमोटिव",
  "Automotive & Riding Gear": "ऑटोमोटिव और राइडिंग गियर",
  "Kids & Toys": "बच्चे और खिलौने",
  "Furniture": "फर्नीचर",
  "Furniture & Decor": "फर्नीचर और सजावट",
  "Accessories": "एक्सेसरीज़",
  "Watches & Accessories": "घड़ियाँ और एक्सेसरीज़",
  "Best Offers": "बेस्ट ऑफर्स",
  "Best Offers & Deals": "बेस्ट ऑफर्स और डील्स",
  "Today's Deals": "आज की डील्स",
  "Best Sellers": "बेस्ट सेलर्स",
  "Trending Now": "ट्रेंडिंग उत्पाद",
  "Flash Deals": "फ्लैश डील्स",
  "Top Categories": "प्रमुख श्रेणियाँ",
  "Shop by Category": "श्रेणी के अनुसार खरीदें",
  "View All →": "सभी देखें →",
  "Hello,": "नमस्ते,",
  "Sign In": "साइन इन",
  "Account & Lists": "खाता और सूचियाँ",
  "Account": "खाता",
  "My Account": "मेरा खाता",
  "My Orders": "मेरे ऑर्डर",
  "My Wishlist": "मेरी विशलिस्ट",
  "Wishlist": "विशलिस्ट",
  "Cart": "कार्ट",
  "Shopping Cart": "शॉपिंग कार्ट",
  "Rewards & Credits": "रिवॉर्ड्स और क्रेडिट्स",
  "Manage Addresses": "पते प्रबंधित करें",
  "Security & Profile": "सुरक्षा और प्रोफ़ाइल",
  "Notification Preferences": "सूचना प्राथमिकताएं",
  "Returns & Refunds": "रिटर्न और रिफंड",
  "Saved Payment Methods": "सहेजे गए भुगतान तरीके",
  "Help & Support": "सहायता और समर्थन",
  "Sign Out": "साइन आउट",
  "Login / Register": "लॉगिन / रजिस्टर",
  "Complete Profile": "प्रोफ़ाइल पूरी करें",
  "Search Products": "उत्पाद खोजें",
  "Home": "होम",

  // Product Cards & Actions
  "Add to Cart": "कार्ट में जोड़ें",
  "Buy Now": "अभी खरीदें",
  "Shop Now": "अभी खरीदें",
  "Explore": "एक्सप्लोर करें",
  "Explore All Categories": "सभी श्रेणियाँ देखें",
  "FREE Delivery by Tomorrow": "कल तक मुफ्त डिलीवरी",
  "Free Delivery": "मुफ्त डिलीवरी",
  "Prime": "प्राइम",
  "In Stock": "स्टॉक में उपलब्ध",
  "In stock": "स्टॉक में उपलब्ध",
  "In Stock · Ready to Ship": "स्टॉक में उपलब्ध · शिपिंग के लिए तैयार",
  "Out of Stock": "स्टॉक समाप्त",
  "Filters": "फ़िल्टर",
  "Clear All": "सभी हटाएं",
  "Category": "श्रेणी",
  "Price Range": "कीमत सीमा",
  "Customer Rating": "ग्राहक रेटिंग",
  "Sort by": "क्रमबद्ध करें",
  "Featured": "विशेष",
  "Price: Low to High": "कीमत: कम से ज़्यादा",
  "Price: High to Low": "कीमत: ज़्यादा से कम",
  "Top Rated": "शीर्ष रेटेड",
  "Discount": "छूट",
  "Similar Products": "समान उत्पाद",
  "Recently Viewed": "हाल ही में देखे गए",

  // PDP
  "Available Offers": "उपलब्ध ऑफर्स",
  "Colour:": "रंग:",
  "Size:": "आकार:",
  "Storage:": "स्टोरेज:",
  "Config:": "कॉन्फ़िग:",
  "Dial Size:": "डायल साइज:",
  "Strap Size:": "स्ट्रैप साइज:",
  "Size Chart": "साइज चार्ट",
  "Quantity:": "मात्रा:",
  "Add to Favourites": "पसंदीदा में जोड़ें",
  "Saved in Favourites": "पसंदीदा में सहेजा गया",
  "Save for Later": "बाद के लिए सहेजें",
  "Delivery & Service": "डिलीवरी और सेवा",
  "Check": "जांचें",
  "1 Year Manufacturer Warranty": "1 वर्ष की निर्माता वारंटी",
  "7 Days Replacement": "7 दिनों में आसान रिप्लेसमेंट",
  "On eligible products": "योग्य उत्पादों पर",
  "Cash on Delivery": "कैश ऑन डिलीवरी",
  "Available at your PIN": "आपके पिन कोड पर उपलब्ध",
  "Product Details": "उत्पाद विवरण",
  "Specifications": "विशेषताएँ",
  "Reviews": "समीक्षाएं",
  "Q&A": "प्रश्न और उत्तर",

  // Cart & Checkout
  "Deselect all items": "सभी आइटम अचयनित करें",
  "Select all items": "सभी आइटम चुनें",
  "Price": "कीमत",
  "Eligible for FREE Shipping": "मुफ्त शिपिंग के लिए योग्य",
  "This will be a gift": "यह एक उपहार होगा",
  "Delete": "हटाएं",
  "Move to Wishlist": "विशलिस्ट में ले जाएं",
  "Your AXKART Cart is empty.": "आपका AXKART कार्ट खाली है।",
  "Shop Today's Deals": "आज की डील्स देखें",
  "Proceed to Buy": "खरीदने के लिए आगे बढ़ें",
  "Order Summary": "ऑर्डर सारांश",
  "Subtotal": "उप-योग",
  "Delivery": "डिलीवरी",
  "Total": "कुल राशि",
  "Place Order": "ऑर्डर दें",

  // Account & Sections
  "ACCOUNT SETTINGS": "खाता सेटिंग्स",
  "MY SHOPPING": "मेरी खरीदारी",
  "PAYMENTS & REWARDS": "भुगतान और रिवॉर्ड्स",
  "SUPPORT": "सहायता",
  "Verified Customer": "सत्यापित ग्राहक",
  "Total Orders": "कुल ऑर्डर",
  "Active Orders": "सक्रिय ऑर्डर",
  "Saved Items": "सहेजे गए आइटम",
  "Price Drops": "कीमत में गिरावट",
  "Add New Address": "नया पता जोड़ें",
  "24×7 Help & Support": "24×7 सहायता और समर्थन",
  "We're here to help with orders, returns, payments and seller queries.": "हम ऑर्डर, रिटर्न, भुगतान और विक्रेता प्रश्नों में आपकी मदद के लिए यहाँ हैं।",

  // Footer
  "Fast & Reliable Delivery": "तेज़ और विश्वसनीय डिलीवरी",
  "At your doorstep": "सीधे आपके दरवाजे पर",
  "Secure Payments": "सुरक्षित भुगतान",
  "100% Safe & Encrypted": "100% सुरक्षित और एन्क्रिप्टेड",
  "Easy Returns": "आसान रिटर्न",
  "Hassle-free & Quick": "बिना झंझट और त्वरित",
  "24×7 Support": "24×7 सहायता",
  "We're here to help": "हम आपकी मदद के लिए तैयार हैं",
  "Back to top": "ऊपर जाएं",
  "Shop": "खरीदारी",
  "Deals & Offers": "डील्स और ऑफर्स",
  "Bestsellers": "बेस्टसेलर्स",
  "Rewards & Gift Cards": "रिवॉर्ड्स और गिफ्ट कार्ड्स",
  "24×7 Help Center": "24×7 सहायता केंद्र",
  "Track Your Order": "अपना ऑर्डर ट्रैक करें",
  "Sell on AXKART": "AXKART पर बेचें",
  "Policies": "नीतियां",
  "Terms & Conditions": "नियम और शर्तें",
  "Privacy Policy": "गोपनीयता नीति",
  "Shipping Policy": "शिपिंग नीति",
  "Cancellation & Refund": "रद्दीकरण और रिफंड",
  "My Profile": "मेरी प्रोफ़ाइल",
  "Saved Addresses": "सहेजे गए पते",
  "Download AXKART App": "AXKART ऐप डाउनलोड करें",
  "Secure Payment Options": "सुरक्षित भुगतान विकल्प",
  "GET IT ON": "प्राप्त करें",
  "Google Play": "गूगल प्ले",
  "Download on the": "डाउनलोड करें",
  "App Store": "ऐप स्टोर",
  "AXKART is your one-stop online shopping destination for mobiles, electronics, fashion, home & kitchen, grocery, sports and more.": "AXKART मोबाइल, इलेक्ट्रॉनिक्स, फैशन, घर और रसोई, किराना, खेल और अन्य उत्पादों के लिए आपका वन-स्टॉप ऑनलाइन शॉपिंग डेस्टिनेशन है।",

  // Brand & Payment Pills
  "AXKART Prime": "AXKART प्राइम",
  "UPI": "यूपीआई",
  "VISA": "वीज़ा",
  "Mastercard": "मास्टरकार्ड",
  "RuPay": "रुपे",
  "NetBanking": "नेटबैंकिंग",
  "COD": "सीओडी",

  // All 28 Product Names
  "boAt Rockerz 550 Wireless Headphones": "बोट रॉकरज़ 550 वायरलेस हेडफ़ोन",
  "Men's Classic Running Shoes": "पुरुषों के क्लासिक रनिंग शूज़",
  "10000mAh Fast Charging Power Bank": "10000mAh फास्ट चार्जिंग पावर बैंक",
  "Noise ColorFit Pulse 2 Smartwatch": "नॉइज़ कलरफिट पल्स 2 स्मार्टवॉच",
  "boAt Airdopes 141 True Wireless": "बोट एयरडोप्स 141 ट्रू वायरलेस",
  "JBL Go 3 Portable Bluetooth Speaker": "जेबीएल गो 3 पोर्टेबल ब्लूटूथ स्पीकर",
  "Samsung 25W Fast Charger": "सैमसंग 25W फास्ट चार्जर",
  "AXKART Travel Backpack (32L)": "एएक्सकार्ट ट्रैवल बैकपैक (32L)",
  "Samsung Galaxy A15 5G": "सैमसंग गैलेक्सी A15 5G",
  "Apple iPhone 15 (128GB)": "एप्पल आईफोन 15 (128GB)",
  "OnePlus Nord CE 4 5G": "वनप्लस नॉर्ड CE 4 5G",
  "Xiaomi Redmi Note 13 5G": "शाओमी रेडमी नोट 13 5G",
  "Roadster Men's Round Neck Cotton T-Shirt": "रोडस्टर पुरुषों की राउंड नेक कॉटन टी-शर्ट",
  "U.S. Polo Assn. Men's Polo T-Shirt": "यू.एस. पोलो एसोसिएशन पुरुषों की पोलो टी-शर्ट",
  "Digital Air Fryer 5L": "डिजिटल एयर फ्रायर 5L",
  "750W Pro Mixer Grinder": "750W प्रो मिक्सर ग्राइंडर",
  "SlimBook Pro Laptop (i5, 8GB, 512GB)": "स्लिमबुक प्रो लैपटॉप (i5, 8GB, 512GB)",
  "Polarized UV400 Sunglasses": "पोलराइज़्ड UV400 धूप का चश्मा",
  "Philips All-in-One Grooming & Trimmer Kit": "फिलिप्स ऑल-इन-वन ग्रूमिंग और ट्रिमर किट",
  "Glow & Care Daily Skincare Combo": "ग्लो एंड केयर डेली स्किनकेयर कॉम्बो",
  "Organic Daily Grocery & Dry Fruits Hamper": "ऑर्गेनिक डेली किराना और ड्राई फ्रूट्स हैम्पर",
  "Pro Tournament Football & Pump Combo": "प्रो टूर्नामेंट फुटबॉल और पंप कॉम्बो",
  "Smart Fitness Band & Sports Tracker": "स्मार्ट फिटनेस बैंड और स्पोर्ट्स ट्रैकर",
  "Bestselling Productivity & Finance Books Set": "बेस्टसेलिंग उत्पादकता और वित्त किताबों का सेट",
  "Full-Face Matte Black Riding Helmet": "फुल-फेस मैट ब्लैक राइडिंग हेलमेट",
  "Soft Plush Teddy & Kids Learning Toy Set": "सॉफ्ट प्लश टेडी और बच्चों का लर्निंग टॉय सेट",
  "Modern Fabric Single-Seater Accent Sofa": "मॉडर्न फैब्रिक सिंगल-सीटर एक्सेंट सोफा",
  "Classic Analog Leather Strap Watch": "क्लासिक एनालॉग लेदर स्ट्रैप घड़ी",

  // Colour Names
  "Ice Bolt": "आइस बोल्ट",
  "Midnight Navy": "मिडनाइट नेवी",
  "Slate Orange": "स्लेट ऑरेंज",
  "Aqua Mint": "एक्वा मिंट",
  "Cloud White": "क्लाउड व्हाइट",
  "Carbon Black": "कार्बन ब्लैक",
  "Royal Blue": "रॉयल ब्लू",
  "Crimson Red": "क्रिमसन रेड",
  "Olive Green": "ऑलिव ग्रीन",
  "Mustard Gold": "मस्टर्ड गोल्ड",
  "Jet Black": "जेट ब्लैक",
  "Classic White": "क्लासिक व्हाइट",
  "Classic Navy": "क्लासिक नेवी",
  "Maroon Red": "मैरून रेड",
  "Forest Teal": "फॉरेस्ट टील",
  "Titanium Blue": "टाइटेनियम ब्लू",
  "Obsidian Black": "ओब्सीडियन ब्लैक",
  "Desert Gold": "डेजर्ट गोल्ड",
  "Emerald Green": "एमराल्ड ग्रीन",
  "Rose Titanium": "रोज़ टाइटेनियम",
  "Blue Black": "ब्लू ब्लैक",
  "Light Blue": "हल्का नीला",
  "Champagne Gold": "शैम्पेन गोल्ड",
  "Dark Chrome": "डार्क क्रोम",
  "Celadon Marble": "सेलाडॉन मार्बल",
  "Glacier Blue": "ग्लेशियर ब्लू",
  "Cobalt Blue": "कोबाल्ट ब्लू",
  "Sunset Orange": "सनसेट ऑरेंज",
  "Two-Tone Gold": "टू-टोन गोल्ड",
  "Silver Steel": "सिल्वर स्टील",
  "Arctic Silver": "आर्कटिक सिल्वर",
  "Ocean Blue": "ओशन ब्लू",
  "Rose Gold": "रोज़ गोल्ड",
  "Forest Green": "फॉरेस्ट ग्रीन",
  "Active Black": "एक्टिव ब्लैक",
  "Pearl White": "पर्ल व्हाइट",
  "Midnight Black": "मिडनाइट ब्लैक",
  "Squad Blue": "स्क्वाड ब्लू",
  "Fiesta Red": "फिएस्टा रेड",
  "Charcoal Grey": "चारकोल ग्रे",
  "Classic Brown": "क्लासिक ब्राउन",

  // Brands & Sellers
  "AX Electronics": "एएक्स इलेक्ट्रॉनिक्स",
  "Urban Style Store": "अर्बन स्टाइल स्टोर",
  "Home Essentials": "होम एसेंशियल्स",
  "Verified Seller": "सत्यापित विक्रेता",
};

const WORD_DICT = {
  Wireless: "वायरलेस",
  Headphones: "हेडफ़ोन",
  Running: "रनिंग",
  Shoes: "जूते",
  Smartwatch: "स्मार्टवॉच",
  Smart: "स्मार्ट",
  Watch: "घड़ी",
  Speaker: "स्पीकर",
  Charger: "चार्जर",
  Backpack: "बैकपैक",
  Laptop: "लैपटॉप",
  Sunglasses: "धूप का चश्मा",
  Trimmer: "ट्रिमर",
  Football: "फुटबॉल",
  Helmet: "हेलमेट",
  Sofa: "सोफा",
  Books: "किताबें",
  Book: "किताब",
  Color: "रंग",
  Colour: "रंग",
  Size: "आकार",
  Quantity: "मात्रा",
  Price: "कीमत",
  Free: "मुफ्त",
  Delivery: "डिलीवरी",
  Shipping: "शिपिंग",
  Order: "ऑर्डर",
  Orders: "ऑर्डर",
  Cart: "कार्ट",
  Wishlist: "विशलिस्ट",
  Account: "खाता",
  Address: "पता",
  Addresses: "पते",
  Search: "खोजें",
  Offers: "ऑफर्स",
  Offer: "ऑफर",
  Deals: "डील्स",
  Deal: "डील",
  Save: "बचत",
  Saved: "सहेजा गया",
  Remove: "हटाएं",
  Edit: "संपादित करें",
  Add: "जोड़ें",
  View: "देखें",
  More: "अधिक",
  New: "नया",
  Best: "बेस्ट",
  Top: "शीर्ष",
  Ratings: "रेटिंग",
  Reviews: "समीक्षाएं",
  Warranty: "वारंटी",
  Replacement: "रिप्लेसमेंट",
  Available: "उपलब्ध",
  Products: "उत्पाद",
  Product: "उत्पाद",
  Found: "मिले",
  Total: "कुल",
  Discount: "छूट",
  Coupon: "कूपन",
  Applied: "लागू",
  Continue: "जारी रखें",
  Checkout: "चेकआउट",
  Payment: "भुगतान",
  Seller: "विक्रेता",
  Verified: "सत्यापित",
  English: "अंग्रेज़ी",
  Regular: "रेगुलर",
};

const HI_PLACEHOLDERS = {
  "Search AXKART.in for products, brands & more...": "AXKART.in पर उत्पाद, ब्रांड और अधिक खोजें...",
  "Search products, brands & more...": "उत्पाद, ब्रांड और अधिक खोजें...",
  "Enter 6-digit PIN code": "6 अंकों का पिन कोड दर्ज करें",
  "Enter PIN Code": "पिन कोड दर्ज करें",
};

function translateString(str) {
  if (!str) return str;
  const trimmed = str.trim();
  if (!trimmed) return str;

  if (HI_DICT[trimmed]) {
    return str.replace(trimmed, HI_DICT[trimmed]);
  }

  // Dynamic patterns
  let out = trimmed
    .replace(/^(\d+)% OFF$/i, "$1% छूट")
    .replace(/^(\d+)\s+Products Found$/i, "$1 उत्पाद मिले")
    .replace(/^Welcome back,\s*(.+)$/i, "वापसी पर स्वागत है, $1")
    .replace(/^View Favourites \((\d+)\)$/i, "पसंदीदा देखें ($1)")
    .replace(/^(.+?)\s*·\s*Visit the (.+?) Store$/i, "$1 · $2 स्टोर पर जाएं")
    .replace(/^Inclusive of all taxes\s*·\s*You Save:\s*(.+)$/i, "सभी करों सहित · आपकी बचत: $1")
    .replace(/^Delivery available to (.+?)\s*·\s*Free Delivery$/i, "$1 पर डिलीवरी उपलब्ध · मुफ्त डिलीवरी")
    .replace(/^Delivery by (.+?)\s*·\s*Free Delivery$/i, "$1 तक डिलीवरी · मुफ्त डिलीवरी")
    .replace(/^(\d[\d,]*)\s+Ratings\s*&\s*(\d[\d,]*)\s+Reviews$/i, "$1 रेटिंग और $2 समीक्षाएं")
    .replace(/^Ships from AXKART\s*·\s*Sold by (.+)$/i, "एएक्सकार्ट द्वारा शिप · विक्रेता: $1")
    .replace(/^Covered by (.+)$/i, "$1 द्वारा कवर")
    .replace(/^(\d+)\s+Saved$/i, "$1 सहेजे गए")
    .replace(/^(\d+)\s+Saved Items$/i, "$1 सहेजे गए आइटम")
    .replace(/^(\d+)\s+Orders$/i, "$1 ऑर्डर")
    .replace(/^(\d+)\s+Active Shipments$/i, "$1 सक्रिय शिपमेंट")
    .replace(/^(\d+)\s+Points$/i, "$1 पॉइंट्स")
    .replace(/^(\d+)\s+Price Drops$/i, "$1 कीमत में गिरावट")
    .replace(/^Sold by$/i, "विक्रेता:")
    .replace(/^Member since:$/i, "सदस्यता:")
    .replace(/^Customer ID:$/i, "ग्राहक आईडी:");

  if (out !== trimmed) {
    return str.replace(trimmed, out);
  }

  // Word-level fallback for any remaining English words (keeps numbers & symbols untouched)
  const wordReplaced = trimmed.replace(/\b[A-Za-z]{2,}\b/g, (w) => WORD_DICT[w] || w);
  if (wordReplaced !== trimmed) {
    return str.replace(trimmed, wordReplaced);
  }

  return str;
}

const ORIG_TEXT = new WeakMap();
const ORIG_ATTR = new WeakMap();

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return window.localStorage.getItem("axkart_lang") || "EN";
    } catch {
      return "EN";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem("axkart_lang", lang);
      document.documentElement.lang = lang === "HI" ? "hi" : "en";
    } catch {}
  }, [lang]);

  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    function processNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const parentTag = node.parentElement?.tagName;
        if (
          parentTag === "SCRIPT" ||
          parentTag === "STYLE" ||
          node.parentElement?.closest(".ax-logo") ||
          node.parentElement?.closest("[data-no-i18n]")
        )
          return;
        const val = node.nodeValue;
        if (!val || !val.trim()) return;

        if (lang === "HI") {
          if (!ORIG_TEXT.has(node)) {
            ORIG_TEXT.set(node, val);
          }
          const orig = ORIG_TEXT.get(node);
          const translated = translateString(orig);
          if (translated !== val) {
            node.nodeValue = translated;
          }
        } else if (ORIG_TEXT.has(node)) {
          const orig = ORIG_TEXT.get(node);
          if (node.nodeValue !== orig) {
            node.nodeValue = orig;
          }
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.hasAttribute("placeholder")) {
          const ph = node.getAttribute("placeholder");
          if (lang === "HI") {
            if (!ORIG_ATTR.has(node)) ORIG_ATTR.set(node, ph);
            const orig = ORIG_ATTR.get(node);
            if (HI_PLACEHOLDERS[orig] && ph !== HI_PLACEHOLDERS[orig]) {
              node.setAttribute("placeholder", HI_PLACEHOLDERS[orig]);
            }
          } else if (ORIG_ATTR.has(node)) {
            const orig = ORIG_ATTR.get(node);
            if (ph !== orig) node.setAttribute("placeholder", orig);
          }
        }
        for (let i = 0; i < node.childNodes.length; i++) {
          processNode(node.childNodes[i]);
        }
      }
    }

    processNode(root);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "characterData") {
          // If React updated text while in HI mode, refresh original if needed
          if (lang === "HI" && m.target.nodeType === Node.TEXT_NODE) {
            const cur = m.target.nodeValue;
            const tr = translateString(cur);
            if (tr !== cur) {
              ORIG_TEXT.set(m.target, cur);
              m.target.nodeValue = tr;
            }
          }
        } else if (m.type === "childList") {
          m.addedNodes.forEach((n) => processNode(n));
        }
      }
    });

    observer.observe(root, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang]);

  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  return useContext(LangCtx);
}
