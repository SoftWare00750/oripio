// Local catalog data for the Oripio demo backend.
// Photos are sourced from Pexels (free license, no attribution required)
// via their stable images.pexels.com CDN, matching the warm, styled food
// photography look of the reference designs. No downloading/hosting is
// required — React Native fetches them directly at runtime.

function pexels(id, width = 900) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;
}

function avatar(name, { background = "D62400", color = "fff", rounded = true } = {}) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=${background}&color=${color}&bold=true&size=256&rounded=${rounded}`;
}

export const IMAGES = {
  burgerClassic: pexels(35628176),
  burgerCheddar: pexels(35628183),
  burgerSalsa: pexels(35628179),
  burgerCrispy: pexels(35628175),
  burgerRustic: pexels(35628177),
  burgerPlate: pexels(35628169),
  burgerGuac: pexels(35628184),
  chickenBurger1: pexels(35628172),
  chickenBurger2: pexels(35628181),
  burgerBlackPlate: pexels(35628167),
  burgerDecor: pexels(35628170),
  burgerGuacFries: pexels(35628171),
  burgerRelish: pexels(35628178),
  friedChicken: pexels(5474676),
  pizzaBoard: pexels(2762942),
  pizzaPepperoni: pexels(2741457),
  pizzaCloseup: pexels(17800186),
  iceCreamCone: pexels(1978181),
  steakFries: pexels(1352264),
  steakPlated: pexels(769289),
  seafoodGrilled: pexels(29617469),
  seafoodSashimi: pexels(2871757),
  pasta: pexels(1279330),
  salad: pexels(1640777),
  pancakes: pexels(376464),
  hotDog: pexels(4113456),
};

// Kept as an alias so any older references still resolve.
IMAGES.bigCheeseburger = IMAGES.burgerRelish;

export const categories = [
  { id: "burger", name: "Burger" },
  { id: "seafood", name: "Sea Food" },
  { id: "dessert", name: "Dessert" },
  { id: "steak", name: "Steak" },
  { id: "pizza", name: "Pizza" },
  { id: "appetizer", name: "Starters" },
  { id: "nigerian", name: "Nigerian" },
  { id: "pasta", name: "Pasta" },
  { id: "salad", name: "Salads" },
  { id: "breakfast", name: "Breakfast" },
];

export const restaurants = [
  {
    id: "spicecraft",
    name: "SpiceCraft",
    cover: IMAGES.burgerRustic,
    logo: avatar("S"),
    followers: "128K",
    products: "2.310",
    rating: 4.9,
    deliveryTime: "15-25 min",
    charge: "2.5",
    minOrder: "20",
  },
  {
    id: "byte-bistro",
    name: "Byte Bistro",
    cover: IMAGES.pizzaBoard,
    logo: avatar("B"),
    followers: "96K",
    products: "1.842",
    rating: 4.8,
    deliveryTime: "20-30 min",
    charge: "3.0",
    minOrder: "25",
  },
  {
    id: "ramen-asian-kitchen",
    name: "Ramen, Asian Kitchen",
    cover: IMAGES.chickenBurger1,
    logo: avatar("R"),
    followers: "154K",
    products: "3.021",
    rating: 4.9,
    deliveryTime: "10-20 min",
    charge: "2.0",
    minOrder: "18",
  },
  {
    id: "bkbites-hub",
    name: "BkBite's Hub",
    cover: IMAGES.burgerBlackPlate,
    logo: avatar("b"),
    followers: "234K",
    products: "5.467",
    rating: 4.8,
    deliveryTime: "10-20 min",
    charge: "3.5",
    minOrder: "37",
  },
];

const R = Object.fromEntries(restaurants.map((r) => [r.id, r]));

// Every item includes the fields needed across the whole app: cards,
// category browsing, restaurant menus, and the product detail screen.
export const menuItems = [
  {
    id: "classic-burger",
    name: "Classic Burger",
    category: "burger",
    restaurantId: R.spicecraft.id,
    restaurantName: R.spicecraft.name,
    price: 4.0,
    rating: 4.9,
    reviews: 120,
    deliveryTime: "20 Min",
    ingredients: "Beef patty, brioche bun, cheddar, lettuce, tomato, house sauce.",
    image: IMAGES.burgerClassic,
  },
  {
    id: "bbq-burger",
    name: "BBQ Burger",
    category: "burger",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 3.0,
    rating: 4.9,
    reviews: 98,
    deliveryTime: "25 Min",
    ingredients: "Beef patty, smoky BBQ glaze, onion rings, cheddar, brioche bun.",
    image: IMAGES.burgerCrispy,
  },
  {
    id: "beef-burger",
    name: "Beef Burger",
    category: "burger",
    restaurantId: R["ramen-asian-kitchen"].id,
    restaurantName: R["ramen-asian-kitchen"].name,
    price: 1.0,
    rating: 4.9,
    reviews: 64,
    deliveryTime: "18 Min",
    ingredients: "Grilled beef patty, pickles, mustard, ketchup, sesame bun.",
    image: IMAGES.burgerPlate,
  },
  {
    id: "chicken-burger",
    name: "Chicken Burger",
    category: "burger",
    restaurantId: R["ramen-asian-kitchen"].id,
    restaurantName: R["ramen-asian-kitchen"].name,
    price: 4.0,
    rating: 4.9,
    reviews: 77,
    deliveryTime: "20 Min",
    ingredients: "Crispy chicken fillet, slaw, spicy mayo, toasted bun.",
    image: IMAGES.chickenBurger1,
  },
  {
    id: "smoky-burger",
    name: "Smoky Burger",
    category: "burger",
    restaurantId: R["ramen-asian-kitchen"].id,
    restaurantName: R["ramen-asian-kitchen"].name,
    price: 4.0,
    rating: 4.9,
    reviews: 55,
    deliveryTime: "22 Min",
    ingredients: "Double beef patty, smoked cheese, caramelized onion, bacon.",
    image: IMAGES.burgerGuac,
  },
  {
    id: "big-mac-burger",
    name: "Big Mac Burger",
    category: "burger",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 3.0,
    rating: 4.9,
    reviews: 143,
    deliveryTime: "20 Min",
    ingredients: "Double beef patty, lettuce, cheese, pickles, special sauce, sesame bun.",
    image: IMAGES.burgerDecor,
  },
  {
    id: "beef-spicy-burger",
    name: "Beef Spicy Burger",
    category: "burger",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 4.0,
    rating: 4.8,
    reviews: 100,
    deliveryTime: "30 Min",
    ingredients:
      "Ground beef, hamburger buns, salt, pepper, optional: cheese, lettuce, tomato, onion, pickles mayonnaise.",
    image: IMAGES.burgerRelish,
  },
  {
    id: "fried-chicken",
    name: "Fried Chicken",
    category: "appetizer",
    restaurantId: R.spicecraft.id,
    restaurantName: R.spicecraft.name,
    price: 4.0,
    rating: 4.9,
    reviews: 88,
    deliveryTime: "18 Min",
    ingredients: "Crispy fried chicken pieces, house spice blend, dipping sauce.",
    image: IMAGES.friedChicken,
  },
  {
    id: "hotdog-plater",
    name: "Hotdog Plater",
    category: "appetizer",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 4.0,
    rating: 4.7,
    reviews: 41,
    deliveryTime: "20 Min",
    ingredients: "Grilled sausage, toasted bun, mustard, ketchup, crispy onions.",
    image: IMAGES.hotDog,
  },
  {
    id: "margherita-pizza",
    name: "Margherita Pizza",
    category: "pizza",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 7.5,
    rating: 4.8,
    reviews: 132,
    deliveryTime: "25 Min",
    ingredients: "San Marzano tomato, fresh mozzarella, basil, olive oil, wood-fired crust.",
    image: IMAGES.pizzaBoard,
  },
  {
    id: "supreme-pizza",
    name: "Ultimate Crispy Crunch Pizza",
    category: "pizza",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 9.0,
    rating: 4.8,
    reviews: 210,
    deliveryTime: "28 Min",
    ingredients: "Pepperoni, mushroom, bell pepper, mozzarella, house tomato sauce.",
    image: IMAGES.pizzaPepperoni,
  },
  {
    id: "pepperoni-slice",
    name: "Pepperoni Slice",
    category: "pizza",
    restaurantId: R.spicecraft.id,
    restaurantName: R.spicecraft.name,
    price: 3.5,
    rating: 4.7,
    reviews: 59,
    deliveryTime: "15 Min",
    ingredients: "Double pepperoni, mozzarella, oregano, crispy thin crust.",
    image: IMAGES.pizzaCloseup,
  },
  {
    id: "vanilla-ice-cream",
    name: "Venila Ice Cream",
    category: "dessert",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 3.0,
    rating: 4.8,
    reviews: 76,
    deliveryTime: "15 Min",
    ingredients: "250g (1 Cup) — creamy vanilla soft serve in a crisp waffle cone.",
    image: IMAGES.iceCreamCone,
  },
  {
    id: "raspberry-ice-cream",
    name: "Raspberry Swirl Cone",
    category: "dessert",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 3.5,
    rating: 4.7,
    reviews: 48,
    deliveryTime: "15 Min",
    ingredients: "Black raspberry ice cream, waffle cone, berry swirl.",
    image: IMAGES.iceCreamCone,
  },
  {
    id: "grilled-ribeye-steak",
    name: "Grilled Ribeye Steak",
    category: "steak",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 14.5,
    rating: 4.9,
    reviews: 91,
    deliveryTime: "30 Min",
    ingredients: "Ribeye steak, garlic butter, rosemary, roasted potatoes.",
    image: IMAGES.steakFries,
  },
  {
    id: "t-bone-steak",
    name: "T-Bone Steak",
    category: "steak",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 16.0,
    rating: 4.8,
    reviews: 67,
    deliveryTime: "32 Min",
    ingredients: "T-bone cut, cracked pepper crust, herb butter, grilled vegetables.",
    image: IMAGES.steakPlated,
  },
  {
    id: "grilled-shrimp-skewers",
    name: "Grilled Shrimp Skewers",
    category: "seafood",
    restaurantId: R["ramen-asian-kitchen"].id,
    restaurantName: R["ramen-asian-kitchen"].name,
    price: 8.5,
    rating: 4.8,
    reviews: 54,
    deliveryTime: "22 Min",
    ingredients: "Jumbo shrimp, garlic chili marinade, lime, fresh herbs.",
    image: IMAGES.seafoodGrilled,
  },
  {
    id: "grilled-salmon",
    name: "Grilled Salmon",
    category: "seafood",
    restaurantId: R["byte-bistro"].id,
    restaurantName: R["byte-bistro"].name,
    price: 11.0,
    rating: 4.9,
    reviews: 83,
    deliveryTime: "25 Min",
    ingredients: "Atlantic salmon fillet, lemon butter sauce, seasonal greens.",
    image: IMAGES.seafoodSashimi,
  },
  {
    id: "salmon-fillet-plate",
    name: "Salmon Fillet Plate",
    category: "seafood",
    restaurantId: R["bkbites-hub"].id,
    restaurantName: R["bkbites-hub"].name,
    price: 10.5,
    rating: 4.7,
    reviews: 39,
    deliveryTime: "25 Min",
    ingredients: "Pan-seared salmon fillet, herb rice, citrus glaze.",
    image: IMAGES.seafoodGrilled,
  },
  {
    id: "chicken-rice",
    name: "Chicken Rice",
    category: "appetizer",
    restaurantId: R["ramen-asian-kitchen"].id,
    restaurantName: R["ramen-asian-kitchen"].name,
    price: 6.5,
    rating: 4.8,
    reviews: 72,
    deliveryTime: "20 Min",
    ingredients: "Poached chicken, fragrant rice, ginger-scallion sauce, cucumber.",
    image: IMAGES.chickenBurger2,
  },
];

const EXTRA = `nigerian|chickenBurger2|Jollof Rice & Chicken,6;Fried Rice & Turkey,7;Pounded Yam & Egusi,8;Amala & Ewedu,6;Beef Suya,5;Pepper Soup,5.5
pasta|pasta|Spaghetti Bolognese,8;Chicken Alfredo,9;Seafood Linguine,11;Penne Arrabbiata,7
salad|salad|Caesar Salad,6;Greek Salad,6;Avocado Chicken Bowl,8
breakfast|pancakes|Buttermilk Pancakes,5;Berry Pancake Stack,6;Honey Banana Pancakes,5.5
pizza|pizzaCloseup|BBQ Chicken Pizza,9.5;Veggie Pizza,8
appetizer|friedChicken|Spicy Wings,5;Chicken Tenders,5`;
EXTRA.split("\n").forEach((line, c) => {
  const [category, photo, list] = line.split("|");
  list.split(";").forEach((entry, i) => {
    const [name, price] = entry.split(",");
    const r = restaurants[(c + i) % restaurants.length];
    menuItems.push({
      id: `${category}-x${i}`, name, category, price: Number(price),
      restaurantId: r.id, restaurantName: r.name, rating: 4.7,
      reviews: 30 + i * 7, deliveryTime: "25 Min",
      ingredients: `${name}, freshly made to order.`, image: IMAGES[photo],
    });
  });
});

export function getMenuItemById(id) {
  return menuItems.find((m) => m.id === id) || null;
}

export function getRestaurantById(id) {
  return restaurants.find((r) => r.id === id) || null;
}

export const courier = {
  name: "David Willamson",
  rating: 4.8,
  photo: avatar("David Willamson", { background: "1a1a1a" }),
};

export default {
  categories,
  restaurants,
  menuItems,
  getMenuItemById,
  getRestaurantById,
  courier,
};
