import React from "react";

const IMAGE_MAP = {
  headphones: "/assets/prod-headphones.jpg",
  "gaming-headset": "/assets/prod-gaming-headset.webp",
  smartwatch: "/assets/prod-smartwatch.jpg",
  watch: "/assets/prod-watch-analog.webp",
  shoes: "/assets/prod-shoes.jpg",
  earbuds: "/assets/prod-earbuds.jpg",
  speaker: "/assets/prod-speaker.jpg",
  phone: "/assets/prod-smartphone.webp",
  samsung: "/assets/prod-samsung.jpg",
  iphone: "/assets/prod-iphone.jpg",
  oneplus: "/assets/prod-oneplus.jpg",
  redmi: "/assets/prod-redmi.webp",
  laptop: "/assets/prod-laptop.jpg",
  airfryer: "/assets/prod-airfryer.jpg",
  mixer: "/assets/prod-mixer.webp",
  tshirt: "/assets/prod-tshirt-hd.jpg",
  polo: "/assets/prod-polo.jpg",
  backpack: "/assets/prod-backpack.jpg",
  powerbank: "/assets/prod-powerbank.jpg",
  charger: "/assets/prod-charger.jpg",
  sunglasses: "/assets/prod-sunglasses-hd.jpg",
  goggles: "/assets/prod-goggles.jpg",
  "powerbank-auto": "/assets/prod-powerbank-auto.jpg",
  "cable-usbc": "/assets/cat-accessories.webp",
  socks: "/assets/prod-socks.jpg",
  coffee: "/assets/prod-coffee.jpg",
  band: "/assets/prod-band-hd.jpg",
  neckband: "/assets/prod-neckband.webp",
  trimmer: "/assets/prod-trimmer.svg",
  default: "/assets/cat-home.webp",
  "cat-fashion": "/assets/cat-fashion.webp",
  "cat-mobiles": "/assets/cat-mobiles.webp",
  "cat-electronics": "/assets/cat-electronics.webp",
  "cat-home": "/assets/cat-home.webp",
  "cat-beauty": "/assets/cat-beauty.webp",
  "cat-grocery": "/assets/cat-grocery.webp",
  "cat-sports": "/assets/cat-sports.webp",
  "cat-books": "/assets/cat-books.jpg",
  "cat-toys": "/assets/cat-toys.jpg",
  "cat-furniture": "/assets/cat-furniture.webp",
  "cat-accessories": "/assets/cat-accessories.webp",
  "cat-automotive": "/assets/cat-automotive.webp",
  "beauty-serum": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=90",
  "beauty-cream": "/assets/prod-cream.jpg",
  "beauty-lipstick": "/assets/prod-lipstick.jpg",
  "beauty-skincare": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=90",
  "grocery-produce": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=90",
  "sports-basketball": "/assets/prod-basketball.jpg",
  "sports-runner": "/assets/prod-runner-hd.jpg",
  "sports-gym": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=90",
  "books-hardcover": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=90",
  "books-novel": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=90",
  "books-classic": "https://images.unsplash.com/photo-1525097487452-6278ff080c31?auto=format&fit=crop&w=1200&q=90",
  "auto-cruiser": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=90",
};

/**
 * Renders clean Amazon-style studio product / category photo.
 */
export default function ProductVisual({
  type = "headphones",
  src = "",
  alt = "AXKART product",
  className = "",
  filter = "",
  tint = "",
}) {
  const imgSrc = src || IMAGE_MAP[type] || "/assets/prod-headphones.jpg";

  return (
    <div className={`prod-visual ${className}`}>
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        className="prod-visual-img"
        style={filter ? { filter } : undefined}
        onError={(e) => {
          if (e.currentTarget.dataset.fallbackApplied) return;
          e.currentTarget.dataset.fallbackApplied = "1";
          e.currentTarget.src = "/assets/cat-home.webp";
        }}
      />
      {tint && (
        <span
          className="prod-color-tint"
          style={{ backgroundColor: tint }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
