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
  milks: [
    { id: "dairy",  label: "Whole milk",  price: 0 },
    { id: "oat",    label: "Oat milk",    price: 0.60 },
    { id: "almond", label: "Almond milk", price: 0.60 },
    { id: "soya",   label: "Soya milk",   price: 0.60 },
    { id: "coconut", label: "Coconut milk", price: 0.60 }
  ],
  syrup: { label: "Flavoured syrup", price: 0.60, flavours: ["Vanilla", "Hazelnut", "Caramel", "Chai"] }
};

/*
  Item fields
  - prices: { s, r } for two sizes, or { one } for single size
  - icon: cup | mug | espresso | tulip | cezve | iced | can | bottle | juice | teacup
  - milk: true  -> offers milk choice
  - syrup: true -> offers flavoured syrup
*/
window.MENU = [
  {
    id: "hot",
    title: "Hot Drinks",
    kicker: "Freshly pulled",
    sizeLabel: "Regular · 12 oz",
    items: [
      { id: "americano", name: "Americano", icon: "mug", prices: { one: 3.90 }, syrup: true,
        desc: "Espresso lengthened with hot water. Clean, bold and smooth." },
      { id: "cappuccino", name: "Cappuccino", icon: "cup", prices: { one: 4.20 }, milk: true, syrup: true,
        desc: "Espresso with steamed milk under a deep cap of velvety foam." },
      { id: "latte", name: "Latte", icon: "mug", prices: { one: 4.20 }, milk: true, syrup: true,
        desc: "Espresso with silky steamed milk and a light layer of foam." },
      { id: "mocha", name: "Mocha", icon: "mug", prices: { one: 4.80 }, milk: true, syrup: true,
        desc: "Espresso, rich chocolate and steamed milk. The best of both." },
      { id: "hotchoc", name: "Hot Chocolate", icon: "mug", prices: { one: 4.60 }, milk: true, syrup: true,
        desc: "Creamy, rich and comforting. Made for an Irish winter's day." },
      { id: "chailatte", name: "Chai Latte", icon: "mug", prices: { one: 4.60 }, milk: true,
        desc: "Spiced chai with steamed milk." }
    ]
  },
  {
    id: "single",
    title: "Single Size",
    kicker: "Classics & house favourites",
    items: [
      { id: "flatwhite", name: "Flat White", note: "8 oz", icon: "cup", prices: { one: 4.00 }, milk: true, syrup: true,
        desc: "Espresso with a thin layer of silky microfoam, for a stronger coffee taste." },
      { id: "espresso", name: "Espresso", icon: "espresso", prices: { one: 3.40 },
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
      { id: "icedamericano", name: "Iced Americano", icon: "iced", prices: { one: 3.90 }, syrup: true,
        desc: "Espresso and cold water poured over ice. Crisp and refreshing." },
      { id: "icedlatte", name: "Iced Latte", icon: "iced", prices: { one: 4.20 }, milk: true, syrup: true,
        desc: "Espresso and cold milk over ice. Smooth and easy." },
      { id: "icedmocha", name: "Iced Mocha", icon: "iced", prices: { one: 4.80 }, milk: true, syrup: true,
        desc: "Espresso, chocolate and cold milk over ice." },
      { id: "icedchailatte", name: "Iced Chai Latte", icon: "iced", prices: { one: 4.60 }, milk: true,
        desc: "Spiced chai with cold milk, served over ice." }
    ]
  },
  {
    id: "cold",
    title: "Cold Drinks",
    kicker: "Chilled",
    items: [
      { id: "fizzy", name: "Fizzy Drinks", icon: "can", prices: { one: 2.75 },
        desc: "Ask our team for today's chilled selection." },
      { id: "water", name: "Still or Sparkling Water", icon: "bottle", prices: { one: 2.50 },
        desc: "Still or sparkling, nicely chilled." },
      { id: "oj", name: "Orange Juice", icon: "juice", prices: { one: 3.50 },
        desc: "Chilled orange juice." },
      { id: "caprisunorange", name: "Capri-Sun Orange", icon: "juice", prices: { one: 2.00 },
        desc: "Orange-flavoured Capri-Sun, served chilled." }
    ]
  },
  {
    "id": "breakfast",
    "title": "Breakfast Menu",
    "coffeeSupplement": 3.00,
    "items": [
      {
        "id": "irishbreakfast",
        "name": "Irish Breakfast",
        "icon": "croissant",
        "prices": {
          "one": 14.95
        },
        "desc": "Two Irish sausages, two rashers, black and white pudding, two fried eggs, two hash browns, mushrooms, grilled tomato and baked beans. Served with bread and butter. Includes a cup of tea."
      },
      {
        "id": "turkishbreakfast",
        "name": "Turkish Breakfast",
        "icon": "croissant",
        "prices": {
          "one": 14.95
        },
        "desc": "Two eggs (scrambled or fried), a potato hash brown, tomato, cucumber, Turkish sucuk (spicy beef sausage), black olives, crispy diced potatoes, feta and Cheddar cheese, butter and jam. Served with toast. Includes a cup of tea."
      },
      {
        "id": "omelette",
        "name": "Omelette with Toast",
        "icon": "croissant",
        "prices": {
          "one": 10.95
        },
        "desc": "Four-egg cheese omelette, made with butter, salt and pepper. Served with toast. Includes a cup of tea."
      },
      {
        "id": "vegetarianbreakfast",
        "name": "Vegetarian Breakfast",
        "icon": "croissant",
        "prices": {
          "one": 10.95
        },
        "desc": "Two eggs, two hash browns, tomato, mushrooms, baked beans and butter. Served with toast. Includes a cup of tea."
      },
      {
        "id": "menemen",
        "name": "Turkish Menemen",
        "icon": "croissant",
        "prices": {
          "one": 14.95
        },
        "desc": "Two eggs cooked with chopped tomatoes and peppers, served with yoghurt and toast. Optional beef chorizo – ask our team for details. Includes a cup of tea."
      }
    ]
  },
  {
    "id": "sandwich",
    "title": "Sandwich Menu",
    "items": [
      {
        "id": "chickenpesto",
        "name": "Chicken Pesto",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Chicken, pesto, cheese and rocket."
      },
      {
        "id": "chickentikka",
        "name": "Chicken Tikka",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Chicken tikka, cheese and rocket."
      },
      {
        "id": "mozzarellapanini",
        "name": "Mozzarella Panini",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Mozzarella, tomato, pesto sauce and rocket."
      },
      {
        "id": "smokedsalmon",
        "name": "Smoked Salmon Sandwich",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Avocado, cream cheese, cucumber and smoked salmon."
      },
      {
        "id": "avocadosandwich",
        "name": "Avocado Sandwich",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Avocado, mozzarella, tomato and rocket."
      },
      {
        "id": "halloumitoastie",
        "name": "Mediterranean Halloumi",
        "icon": "croissant",
        "prices": {
          "one": 7.95
        },
        "desc": "Halloumi, sun-dried tomatoes, basil pesto and fresh rocket."
      },
      {
        "id": "hamcheese",
        "name": "Ham & Cheese",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Ham and cheese."
      }
    ]
  },
  {
    "id": "dessert",
    "title": "Dessert Menu",
    "items": [
      {
        "id": "sutlac",
        "name": "Turkish Rice Pudding – Sütlaç",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Traditional creamy rice pudding made with milk, rice, sugar and a hint of vanilla."
      },
      {
        "id": "carrotwalnutcake",
        "name": "Carrot & Walnut Cake",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Moist carrot cake made with walnuts and aromatic cinnamon."
      },
      {
        "id": "tiramisu",
        "name": "Tiramisu",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Layers of coffee-soaked ladyfinger biscuits and smooth mascarpone cream, finished with a dusting of cocoa powder."
      },
      {
        "id": "revani",
        "name": "Revani – Turkish Semolina Cake",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Traditional Turkish semolina cake infused with lemon and soaked in a sweet lemon syrup."
      },
      {
        "id": "almondcake",
        "name": "Almond Cake",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "A soft and fluffy homemade cake with a hint of lemon, topped with flaked almonds."
      },
      {
        "id": "sansebastian",
        "name": "San Sebastian Cheesecake",
        "icon": "croissant",
        "prices": {
          "one": 5.95
        },
        "desc": "Rich and creamy Basque-style cheesecake with a beautifully caramelised top and a smooth, velvety centre."
      },
      {
        "id": "dubaichocolatedessert",
        "name": "Dubai Chocolate & Pistachio Dessert",
        "icon": "croissant",
        "prices": {
          "one": 6.95
        },
        "desc": "Rich and creamy chocolate pudding layered with crispy kataifi pastry, pistachio cream and tahini, topped with pistachios."
      },
      {
        "id": "lemonmuffin",
        "name": "Lemon Muffin",
        "icon": "croissant",
        "prices": {
          "one": 3.65
        },
        "desc": "A soft and moist cake with a refreshing lemon flavour."
      },
      {
        "id": "chocolatemuffin",
        "name": "Chocolate Muffin",
        "icon": "croissant",
        "prices": {
          "one": 3.65
        },
        "desc": "A rich and indulgent chocolate cake with a soft, moist texture."
      }
    ]
  }
];
