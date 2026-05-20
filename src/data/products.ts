export type ProductType = "script" | "subscription";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  type: ProductType;
  priceId?: string; // Stripe Price ID (would be populated from Stripe dashboard in a real app)
}

export const products: Product[] = [
  // Scripts
  {
    id: "script-1",
    name: "Advanced Police System",
    description: "A comprehensive police MDT, dispatch, and evidence system for Rage MP.",
    price: 35.0,
    type: "script",
    priceId: "price_1_dummy_script1",
  },
  {
    id: "script-2",
    name: "Dynamic Economy & Inventory",
    description: "Robust inventory UI with crafting, durability, and a dynamic economy simulation.",
    price: 49.99,
    type: "script",
    priceId: "price_1_dummy_script2",
  },
  {
    id: "script-3",
    name: "Custom Vehicles Pack Script",
    description: "Utility script to manage, tune, and persist custom vehicles seamlessly.",
    price: 19.99,
    type: "script",
    priceId: "price_1_dummy_script3",
  },
  {
    id: "script-4",
    name: "Housing & Real Estate System",
    description: "Allow players to buy, decorate, and sell properties with persistent interiors.",
    price: 29.99,
    type: "script",
    priceId: "price_1_dummy_script4",
  },

  // Subscriptions
  {
    id: "sub-1",
    name: "Starter Tier",
    description: "Basic access to essential scripts and community support.",
    price: 9.99,
    type: "subscription",
    priceId: "price_1_dummy_sub1",
  },
  {
    id: "sub-2",
    name: "Pro Tier",
    description: "Full access to all scripts, priority support, and weekly updates.",
    price: 24.99,
    type: "subscription",
    priceId: "price_1_dummy_sub2",
  },
  {
    id: "sub-3",
    name: "Enterprise Tier",
    description: "Everything in Pro plus custom script requests and 1-on-1 server setup help.",
    price: 59.99,
    type: "subscription",
    priceId: "price_1_dummy_sub3",
  },
];
