// Sweet Jazmine - custom-order inquiry form spec.
// Exactly the fields Jazmine asked to collect. This is a quote/inquiry form, NOT a checkout.
// Render with a free backend (Web3Forms / Formspree) that supports file upload for inspo pics.

export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "date" | "time" | "select" | "textarea" | "file";
  required: boolean;
  options?: readonly string[];
  help?: string;
}

export const orderForm: FormField[] = [
  { name: "name", label: "Your name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone (optional)", type: "tel", required: false },

  { name: "shape", label: "Cake shape", type: "select", required: true,
    options: ["Round", "Heart", "Square", "Sheet"] },
  { name: "tiers", label: "Tiers", type: "select", required: true,
    options: ["Single tier", "2 tier", "3 tier"] },
  { name: "servings", label: "Number of servings needed", type: "number", required: true,
    help: "See the serving chart if you're not sure." },

  { name: "flavor", label: "Cake flavor", type: "select", required: true, options: ["See flavor list"] },
  { name: "filling", label: "Filling", type: "select", required: false, options: ["See filling list"] },
  { name: "colorTheme", label: "Color theme", type: "text", required: true,
    help: "e.g. sage green + cream, pastel pink, black" },

  { name: "pickupDate", label: "Pickup date", type: "date", required: true,
    help: "Please order at least 1 week ahead. Under a week = $10 rush fee." },
  { name: "pickupTime", label: "Preferred pickup time (optional)", type: "time", required: false },

  { name: "inspo", label: "Inspo picture(s)", type: "file", required: false,
    help: "Upload any reference photos for the look you want." },
  { name: "details", label: "Anything else?", type: "textarea", required: false,
    help: "Theme, age/name on the cake, dietary notes, etc." },
];

export const orderFormIntro =
  "Tell me about your cake and I'll get back to you with a quote. A 50% deposit books your date; " +
  "the balance is due before pickup. I accept Cash App and Zelle. Pickup only for now.";
