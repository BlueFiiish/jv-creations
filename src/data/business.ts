// Sweet Jasmine - core business config (single source of truth).
// The site reads the brand name from `business.name` ONLY, so the name is swappable.
// Status: working content. Items marked TODO need confirmation from Jasmine before launch.

export const business = {
  name: "J.V. Creations",           // working name (chosen 2026-06-27, "for now"). Initials of Jazmine V. Marie.
  owner: "Jazmine V. Marie",        // goes by Jazmine
  tagline: "Custom cakes, made to order",
  shortBlurb:
    "Home-baked custom celebration cakes. Vintage buttercream, character themes, " +
    "and made-to-order designs for birthdays, baby showers, and every reason to celebrate.",

  contact: {
    email: "J.v.marie874@gmail.com",
    phone: null,                    // TODO: ask Jasmine if she wants a public number
    socials: {                      // TODO: handles pending from Jasmine
      instagram: null,
      tiktok: null,
      facebook: null,
    },
  },

  location: {
    city: "Rosenberg, TX",
    serviceArea: "Rosenberg / Fort Bend / Greater Houston",
    homeBased: true,                // TODO: confirm - drives cottage-food disclosure
  },

  ordering: {
    method: "inquiry-form",         // custom/made-to-order; NOT a checkout
    leadTimeDays: 7,                // orders at least 1 week in advance
    rushFeeUsd: 10,                 // under a week = rush order
    deposit: "50% due at booking; balance any time before pickup (unless paying cash)",
    payments: ["Cash App", "Zelle"],
    fulfillment: "Pickup only",     // currently no delivery
    bakeSalePreorders: true,
  },

  // Texas cottage-food note: if home-based, the site needs a disclosure line, e.g.:
  cottageFoodDisclosure:
    "Made in a home kitchen not inspected by the Texas Department of State Health Services.", // TODO confirm exact required wording / applicability

  status: {
    reopening: "August-September 2026 (exact date TBD)",
    acceptingOrders: false,         // flip true at reopen
  },
} as const;

// --- Email helpers (single source of truth for how the email is shown + linked) ---
// Display the address lowercase everywhere; the mailto target stays fully functional.
export const emailDisplay = business.contact.email.toLowerCase();
// Every mailto carries a pre-filled subject so inquiries are easy to spot in her inbox.
export const mailtoHref = `mailto:${business.contact.email}?subject=${encodeURIComponent(
  "Custom cake inquiry - J.V. Creations"
)}`;
