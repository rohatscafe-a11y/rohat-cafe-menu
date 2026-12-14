/* ==========================================================
   Rohat's Cafe – menu content
   Edit prices, items and cafe details here. Nothing else
   needs to change. Prices are in euro.
   ========================================================== */

window.CAFE = {
  name: "Rohat's Cafe",
  strapline: "Breakfast · Coffee · Pastries",
  // Leave a field empty ("" or []) and it is hidden on the page.
  address: "",          // e.g. "12 Main Street, Dublin 1"
  mapsUrl: "",          // Google Maps link
  instagram: "",        // e.g. "rohatscafe" (without @)
  phone: "",            // e.g. "+353 1 234 5678"
  hours: []             // e.g. [["Mon – Fri", "7:30 – 17:00"], ["Sat – Sun", "9:00 – 16:00"]]
};

/* Option prices (from the printed drinks menu "Extras") */
window.EXTRAS = {
  large:  { label: "Make it large", price: 0.30 },
  milks: [
    { id: "dairy",  label: "Whole milk",  price: 0 },
    { id: "oat",    label: "Oat milk",    price: 0.50 },
    { id: "almond", label: "Almond milk", price: 0.50 },
    { id: "soya",   label: "Soya milk",   price: 0.50 }
  ],
  syrup: { label: "Flavoured syrup", price: 0.50 }
};

/*
  Item fields
  - prices: { s, r } for two sizes, or { one } for single size
  - icon: cup | mug | espresso | tulip | cezve | iced | can | bottle | juice | teacup
  - milk: true  -> offers milk choice
  - syrup: true -> offers flavoured syrup
  - large: true -> offers "Make it large"
*/
window.MENU = [
  {
    id: "hot",
    title: "Hot Drinks",
    kicker: "Freshly pulled",
    sizeLabel: "Regular · 12 oz",
    items: [
      { id: "americano", name: "Americano", icon: "mug", prices: { one: 3.90 }, syrup: true, large: true,
        desc: "Espresso lengthened with hot water. Clean, bold and smooth." },
      { id: "cappuccino", name: "Cappuccino", icon: "cup", prices: { one: 4.50 }, milk: true, syrup: true, large: true,
        desc: "Espresso with steamed milk under a deep cap of velvety foam." },
      { id: "latte", name: "Latte", icon: "mug", prices: { one: 4.50 }, milk: true, syrup: true, large: true,
        desc: "Espresso with silky steamed milk and a light layer of foam." },
      { id: "mocha", name: "Mocha", icon: "mug", prices: { one: 5.10 }, milk: true, syrup: true, large: true,
        desc: "Espresso, rich chocolate and steamed milk. The best of both." },
      { id: "hotchoc", name: "Hot Chocolate", icon: "mug", prices: { one: 4.90 }, milk: true, syrup: true, large: true,
        desc: "Creamy, rich and comforting. Made for an Irish winter's day." },
      { id: "chailatte", name: "Chai Latte", icon: "mug", prices: { one: 4.75 }, milk: true, large: true,
        desc: "Spiced chai with steamed milk." }
    ]
  },
  {
    id: "single",
    title: "Single Size",
    kicker: "Classics & house favourites",
    items: [
      { id: "flatwhite", name: "Flat White", note: "8 oz", icon: "cup", prices: { one: 4.15 }, milk: true, syrup: true,
        desc: "Espresso with a thin layer of silky microfoam, for a stronger coffee taste." },
      { id: "espresso", name: "Espresso", icon: "espresso", prices: { one: 3.90 },
        desc: "A short, intense shot. The heart of every coffee we make." },
      { id: "irishtea", name: "Irish Breakfast Tea", icon: "teacup", prices: { one: 3.40 },
        desc: "A proper strong cuppa. Just ask if you'd like milk." },
      { id: "herbal", name: "Herbal Tea", icon: "teacup", prices: { one: 3.55 },
        desc: "A gentle infusion. Ask our team for today's selection." },
      { id: "turkcoffee", name: "Turkish Coffee", icon: "cezve", prices: { one: 3.50 }, special: true,
        desc: "Finely ground coffee brewed slowly in a traditional cezve and served unfiltered, crowned with its own rich foam." },
      { id: "turktea", name: "Turkish Tea", icon: "tulip", prices: { one: 2.00 }, special: true,
        desc: "Brewed strong and served the traditional way, in a tulip-shaped glass." }
    ]
  },
  {
    id: "iced",
    title: "Iced Drinks",
    kicker: "Over ice",
    sizeLabel: "Regular · 12 oz",
    items: [
      { id: "icedamericano", name: "Iced Americano", icon: "iced", prices: { one: 3.90 }, syrup: true, large: true,
        desc: "Espresso and cold water poured over ice. Crisp and refreshing." },
      { id: "icedlatte", name: "Iced Latte", icon: "iced", prices: { one: 4.50 }, milk: true, syrup: true, large: true,
        desc: "Espresso and cold milk over ice. Smooth and easy." },
      { id: "icedmocha", name: "Iced Mocha", icon: "iced", prices: { one: 5.10 }, milk: true, syrup: true, large: true,
        desc: "Espresso, chocolate and cold milk over ice." },
      { id: "icedchailatte", name: "Iced Chai Latte", icon: "iced", prices: { one: 4.75 }, milk: true, large: true,
        desc: "Spiced chai with cold milk, served over ice." }
    ]
  },
  {
    id: "cold",
    title: "Cold Drinks",
    kicker: "Chilled",
    items: [
      { id: "fizzy", name: "Fizzy Drinks", icon: "can", prices: { one: 2.50 },
        desc: "Ask our team for today's chilled selection." },
      { id: "water", name: "Still or Sparkling Water", icon: "bottle", prices: { one: 2.50 },
        desc: "Still or sparkling, nicely chilled." },
      { id: "oj", name: "Orange Juice", icon: "juice", prices: { one: 3.50 },
        desc: "Chilled orange juice." }
    ]
  }
];
