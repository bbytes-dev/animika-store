// =====================================================
// PRODUCT DATA — Animika
// =====================================================

// Curated Unsplash photos (figures, toys, lifestyle, anime-aesthetic)
const IMG = {
  // Figure / collectible photos (toy photography, action figures, dolls)
  fig1: "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?w=800&q=80",
  fig2: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=80",
  fig3: "https://images.unsplash.com/photo-1601814933824-fd0b574dd592?w=800&q=80",
  fig4: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=800&q=80",
  fig5: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=800&q=80",
  fig6: "https://images.unsplash.com/photo-1559765444-bc6e1ff7f4cf?w=800&q=80",
  fig7: "https://images.unsplash.com/photo-1611605645802-c21be743c321?w=800&q=80",
  fig8: "https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=800&q=80",

  // Apparel
  hoodie1: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
  hoodie2: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
  tee1: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
  tee2: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80",
  jacket1: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",

  // Posters / prints
  poster1: "https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=800&q=80",
  poster2: "https://images.unsplash.com/photo-1610337673044-720471f83677?w=800&q=80",

  // Books / manga
  book1: "https://images.unsplash.com/photo-1612036781124-847f8939b154?w=800&q=80",
  book2: "https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?w=800&q=80",

  // Accessories
  acc1: "https://images.unsplash.com/photo-1606293459360-e9b6f0fb3d63?w=800&q=80",
  acc2: "https://images.unsplash.com/photo-1599443015574-be5fe8a05783?w=800&q=80",

  // Lifestyle / hero
  hero1: "https://images.unsplash.com/photo-1578632292113-1078d3950c5b?w=1200&q=80",
  hero2: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=1200&q=80",
  hero3: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=1200&q=80",
  city: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=1200&q=80",
  shibuya: "https://images.unsplash.com/photo-1554797589-7241bb691973?w=1200&q=80",
};

const CATEGORIES = [
  { id: "figures", name: "Figures", count: 124, img: IMG.fig1 },
  { id: "apparel", name: "Apparel", count: 86, img: IMG.hoodie1 },
  { id: "posters", name: "Art Prints", count: 52, img: IMG.poster1 },
  { id: "manga", name: "Manga", count: 218, img: IMG.book1 },
  { id: "accessories", name: "Accessories", count: 67, img: IMG.acc1 },
];

const SERIES = [
  "One Piece", "Demon Slayer", "Jujutsu Kaisen", "Attack on Titan",
  "Naruto", "My Hero Academia", "Chainsaw Man", "Spy x Family", "Dragon Ball"
];

// Big product list — name, series, type, price, etc.
const PRODUCTS = [
  // FIGURES
  {
    id: "p01", name: "Roronoa Zoro Three-Sword Style", series: "One Piece",
    category: "figures", type: "Scale Figure", scale: "1/7",
    price: 189, originalPrice: 219, rating: 4.9, reviews: 142,
    img: IMG.fig1, gallery: [IMG.fig1, IMG.fig2, IMG.fig3, IMG.fig4],
    tag: "BESTSELLER", featured: true, inStock: true,
    sizes: null, colors: null,
    blurb: "Limited edition Zoro 1/7 scale figure capturing his Santoryu stance. Hand-painted PVC with detailed katana effects and a custom diorama base.",
    specs: { Material: "PVC, ABS", Height: "260mm", Scale: "1/7", Manufacturer: "Bandai Spirits", Edition: "Limited 5,000pc" }
  },
  {
    id: "p02", name: "Tanjiro Water Breathing", series: "Demon Slayer",
    category: "figures", type: "Statue", scale: "1/8",
    price: 159, rating: 4.8, reviews: 98,
    img: IMG.fig2, gallery: [IMG.fig2, IMG.fig3, IMG.fig1, IMG.fig5],
    tag: "NEW", featured: true, inStock: true,
    blurb: "Tanjiro mid-strike with translucent water breathing effect. Premium statue with LED-lit base option.",
    specs: { Material: "PVC, ABS, PMMA", Height: "240mm", Scale: "1/8", Manufacturer: "Aniplex", Edition: "Standard" }
  },
  {
    id: "p03", name: "Gojo Satoru Domain Expansion", series: "Jujutsu Kaisen",
    category: "figures", type: "Premium Figure", scale: "1/6",
    price: 289, rating: 5.0, reviews: 211,
    img: IMG.fig3, gallery: [IMG.fig3, IMG.fig1, IMG.fig4, IMG.fig6],
    tag: "EXCLUSIVE", featured: true, inStock: true,
    blurb: "Highly detailed Gojo figure with Infinite Void domain expansion effect parts. Removable blindfold and two interchangeable face plates.",
    specs: { Material: "PVC, ABS", Height: "320mm", Scale: "1/6", Manufacturer: "Megahouse", Edition: "Exclusive" }
  },
  {
    id: "p04", name: "Levi Ackerman ODM Gear", series: "Attack on Titan",
    category: "figures", type: "Action Figure", scale: "1/8",
    price: 145, originalPrice: 175, rating: 4.7, reviews: 76,
    img: IMG.fig4, gallery: [IMG.fig4, IMG.fig5, IMG.fig2],
    tag: "SALE", inStock: true,
    blurb: "Captain Levi in full ODM gear pose. Articulated joints and detachable swords.",
    specs: { Material: "PVC, ABS", Height: "180mm", Scale: "1/8", Manufacturer: "Good Smile Co.", Edition: "Standard" }
  },
  {
    id: "p05", name: "Naruto Sage Mode Nendoroid", series: "Naruto",
    category: "figures", type: "Nendoroid",
    price: 65, rating: 4.6, reviews: 312,
    img: IMG.fig5, gallery: [IMG.fig5, IMG.fig6, IMG.fig1],
    inStock: true,
    blurb: "Chibi Naruto in Sage Mode with three interchangeable face plates and Rasengan effect.",
    specs: { Material: "ABS, PVC", Height: "100mm", Scale: "Nendoroid", Manufacturer: "Good Smile Co.", Edition: "Standard" }
  },
  {
    id: "p06", name: "Deku One For All", series: "My Hero Academia",
    category: "figures", type: "Scale Figure", scale: "1/8",
    price: 175, rating: 4.8, reviews: 134,
    img: IMG.fig6, gallery: [IMG.fig6, IMG.fig3, IMG.fig4],
    tag: "NEW", inStock: true,
    blurb: "Midoriya at 100% with electric effect. Plus Ultra detailing throughout.",
    specs: { Material: "PVC, ABS", Height: "240mm", Scale: "1/8", Manufacturer: "Banpresto", Edition: "Standard" }
  },
  {
    id: "p07", name: "Denji Chainsaw Form", series: "Chainsaw Man",
    category: "figures", type: "Premium Figure", scale: "1/7",
    price: 219, rating: 4.9, reviews: 88,
    img: IMG.fig7, gallery: [IMG.fig7, IMG.fig3, IMG.fig1],
    tag: "EXCLUSIVE", inStock: true,
    blurb: "Denji in his iconic chainsaw devil form with weathered finish.",
    specs: { Material: "PVC, ABS", Height: "260mm", Scale: "1/7", Manufacturer: "Kotobukiya", Edition: "Limited 3,000pc" }
  },
  {
    id: "p08", name: "Anya Forger Waku Waku", series: "Spy x Family",
    category: "figures", type: "Nendoroid",
    price: 72, rating: 4.9, reviews: 401,
    img: IMG.fig8, gallery: [IMG.fig8, IMG.fig5, IMG.fig6],
    tag: "BESTSELLER", inStock: true,
    blurb: "Anya with three peanuts, signature spy hat, and her telepathic 'waku waku' face.",
    specs: { Material: "ABS, PVC", Height: "100mm", Scale: "Nendoroid", Manufacturer: "Good Smile Co.", Edition: "Standard" }
  },

  // APPAREL
  {
    id: "p09", name: "Akatsuki Cloud Hoodie", series: "Naruto",
    category: "apparel", type: "Hoodie",
    price: 89, rating: 4.7, reviews: 287,
    img: IMG.hoodie1, gallery: [IMG.hoodie1, IMG.hoodie2, IMG.tee1],
    tag: "NEW", inStock: true,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Cream"],
    blurb: "Heavyweight 400gsm cotton hoodie with embroidered Akatsuki cloud and inner-lining motif.",
    specs: { Material: "100% Cotton", Weight: "400gsm", Fit: "Oversized", Made: "Designed in Tokyo" }
  },
  {
    id: "p10", name: "Demon Slayer Corps Tee", series: "Demon Slayer",
    category: "apparel", type: "T-Shirt",
    price: 38, originalPrice: 45, rating: 4.6, reviews: 154,
    img: IMG.tee1, gallery: [IMG.tee1, IMG.tee2],
    tag: "SALE", inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Charcoal"],
    blurb: "Heavyweight cotton tee featuring the Demon Slayer Corps emblem screen-printed front and back.",
    specs: { Material: "Heavyweight cotton", Weight: "240gsm", Fit: "Boxy", Made: "Made in Japan" }
  },
  {
    id: "p11", name: "Straw Hat Bomber Jacket", series: "One Piece",
    category: "apparel", type: "Jacket",
    price: 165, rating: 4.8, reviews: 67,
    img: IMG.jacket1, gallery: [IMG.jacket1, IMG.hoodie2],
    tag: "EXCLUSIVE", inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black"],
    blurb: "Premium MA-1 silhouette with embroidered Straw Hat crew patches and silk lining.",
    specs: { Material: "Nylon shell, polyester fill", Weight: "—", Fit: "Regular", Made: "Limited drop" }
  },
  {
    id: "p12", name: "Cursed Energy Crewneck", series: "Jujutsu Kaisen",
    category: "apparel", type: "Crewneck",
    price: 78, rating: 4.5, reviews: 92,
    img: IMG.hoodie2, gallery: [IMG.hoodie2, IMG.hoodie1],
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy"],
    blurb: "Glow-in-the-dark cursed energy print on premium loopback cotton crewneck.",
    specs: { Material: "100% Cotton", Weight: "350gsm", Fit: "Regular", Made: "Designed in Osaka" }
  },

  // POSTERS
  {
    id: "p13", name: "Mugen Train Riso Print", series: "Demon Slayer",
    category: "posters", type: "Art Print",
    price: 32, rating: 4.9, reviews: 213,
    img: IMG.poster1, gallery: [IMG.poster1, IMG.poster2],
    tag: "NEW", inStock: true,
    sizes: ["A3", "A2", "A1"],
    blurb: "Three-color riso print on heavyweight uncoated stock. Numbered edition of 200.",
    specs: { Material: "Uncoated 250gsm", Weight: "—", Fit: "Unframed", Made: "Printed in Berlin" }
  },
  {
    id: "p14", name: "Wano Country Skyline", series: "One Piece",
    category: "posters", type: "Art Print",
    price: 42, rating: 4.8, reviews: 78,
    img: IMG.poster2, gallery: [IMG.poster2, IMG.poster1],
    inStock: true,
    sizes: ["A3", "A2", "A1"],
    blurb: "Giclée print of Wano in ukiyo-e style. Open edition.",
    specs: { Material: "Hahnemühle 308gsm", Weight: "—", Fit: "Unframed", Made: "Printed on demand" }
  },

  // MANGA
  {
    id: "p15", name: "Chainsaw Man Vol. 1-12 Box", series: "Chainsaw Man",
    category: "manga", type: "Box Set",
    price: 145, originalPrice: 168, rating: 4.9, reviews: 322,
    img: IMG.book1, gallery: [IMG.book1, IMG.book2],
    tag: "SALE", inStock: true,
    blurb: "Complete Part 1 box set with exclusive poster, sticker pack, and slipcase art.",
    specs: { Material: "Paperback box set", Weight: "—", Fit: "12 volumes", Made: "VIZ Media" }
  },
  {
    id: "p16", name: "Berserk Deluxe Edition Vol. 1", series: "Berserk",
    category: "manga", type: "Hardcover",
    price: 49, rating: 5.0, reviews: 188,
    img: IMG.book2, gallery: [IMG.book2, IMG.book1],
    tag: "BESTSELLER", inStock: true,
    blurb: "Oversized hardcover collecting volumes 1-3 of Kentaro Miura's masterpiece. Full bleed printing.",
    specs: { Material: "Hardcover", Weight: "1.4kg", Fit: "672 pages", Made: "Dark Horse" }
  },

  // ACCESSORIES
  {
    id: "p17", name: "Cosplay Wig — Ronin Pink", series: "Universal",
    category: "accessories", type: "Cosplay Wig",
    price: 58, rating: 4.4, reviews: 56,
    img: IMG.acc1, gallery: [IMG.acc1, IMG.acc2],
    inStock: true,
    colors: ["Sakura Pink", "Black", "Silver", "Crimson"],
    blurb: "Heat-resistant fiber wig with adjustable cap. 70cm length.",
    specs: { Material: "Heat-resistant fiber", Weight: "320g", Fit: "Adjustable cap", Made: "—" }
  },
  {
    id: "p18", name: "Cursed Talisman Earrings", series: "Jujutsu Kaisen",
    category: "accessories", type: "Earrings",
    price: 28, rating: 4.7, reviews: 98,
    img: IMG.acc2, gallery: [IMG.acc2, IMG.acc1],
    tag: "NEW", inStock: true,
    blurb: "Sterling silver dangle earrings inspired by cursed talismans. Hypoallergenic posts.",
    specs: { Material: "Sterling Silver", Weight: "—", Fit: "Pierced", Made: "Handmade Japan" }
  },
];

// Reviews sample data
const REVIEW_SAMPLES = [
  { author: "Kenji M.", date: "Apr 12, 2026", rating: 5, text: "Insane detail. The katana effect parts feel like they came straight out of the anime. Worth every penny." },
  { author: "Aiko T.", date: "Apr 03, 2026", rating: 5, text: "Packaging was immaculate, figure arrived in perfect condition. The translucent effects are stunning under proper lighting." },
  { author: "Marcus R.", date: "Mar 28, 2026", rating: 4, text: "Excellent piece. Subtracting one star only because the base scuffed slightly during install — easy fix though." },
  { author: "Yuki S.", date: "Mar 19, 2026", rating: 5, text: "Animika ships fast and the quality control is on another level. Already pre-ordered the next drop." },
];

window.ANIMIKA_DATA = { IMG, CATEGORIES, SERIES, PRODUCTS, REVIEW_SAMPLES };
