// Sweet Jazmine - menu data: flavors, fillings, shapes, tiers, and the serving chart.
// All from Jazmine's own flavor/policy cards. Prices in USD; "+N" = upcharge over base.

export const flavors = [
  { name: "Vanilla", upchargeUsd: 0 },
  { name: "Chocolate", upchargeUsd: 0 },
  { name: "Strawberry", upchargeUsd: 0 },
  { name: "Lemon", upchargeUsd: 0 },
  { name: "Red Velvet", upchargeUsd: 0 },
  { name: "Confetti", upchargeUsd: 0 },
  { name: "Coffee", upchargeUsd: 0 },
  { name: "Carrot", upchargeUsd: 5 },
  { name: "Oreo", upchargeUsd: 5 },
  { name: "Marble", upchargeUsd: 5 },
  { name: "Tres Leches", upchargeUsd: 5 },
  { name: "Custom", upchargeUsd: null }, // priced per request
] as const;

export const fillings = [
  "Fresh Fruit (of choice)",
  "Cream Cheese",
  "Fresas con Crema",
  "Cookies n Cream",
  "Chocolate Ganache",
  "White Chocolate Ganache",
  "Nutella Mousse",
  "Peanut Butter Mousse",
  "Bavarian Cream",
  "Dulce de Leche Mousse",
  "Custom",
] as const;

export const shapes = ["Round", "Heart", "Square", "Sheet"] as const;

export const tiers = ["Single tier", "2 tier", "3 tier"] as const;

// Serving chart (servings by diameter x layers). Source: reference chart Jazmine wants shown.
// NOTE: numbers come from a generic TikTok chart she referenced - confirm they match HER cuts before publishing.
export const servingChart = [
  { size: '6"', layers1: 5, layers2: 10, layers3: 15 },
  { size: '7"', layers1: 7, layers2: 15, layers3: 20 },
  { size: '8"', layers1: 10, layers2: 20, layers3: 30 },
  { size: '9"', layers1: 15, layers2: 30, layers3: 45 },
  { size: '10"', layers1: 18, layers2: 35, layers3: 50 },
  { size: '12"', layers1: 25, layers2: 50, layers3: 75 },
] as const;

export const servingChartNote =
  "Serving counts are approximate and based on standard party-size slices."; // TODO confirm wording

export const addOns = {
  rushOrderUsd: 10, // orders placed under 1 week out
  note: "Custom flavors, fillings, and designs are quoted per request.",
} as const;
