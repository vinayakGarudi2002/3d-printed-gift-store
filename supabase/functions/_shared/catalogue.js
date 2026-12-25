// What each product's order form asks for. The website draws its form from this
// file and the server checks every order against it, so both always agree.
// To add a product: add its rules here, then its words and pictures in
// src/products.js. No database change is needed. See README.md.

export const OWN_DESIGN = "own";

// Add a colour here once it is in stock.
export const colours = ["Black", "White"];

const quantity = {
  id: "quantity",
  type: "number",
  label: "Quantity",
  min: 1,
  max: 100000,
  start: "1",
  required: true,
};
const notes = {
  id: "notes",
  type: "textarea",
  label: "Additional requirements (optional)",
  max: 600,
};
const choice = (id, label, options, more) => ({
  id,
  type: "select",
  label,
  options,
  ...more,
});

// image: "required", "optional" or "own", needed only for the customer's own
// design, chosen as OWN_DESIGN instead of one of ours.
// designs: allowed example ids. designRequired: the customer must pick one.
export const catalogue = {
  STORY_CIRCLE: {
    image: "required",
    designs: ["memory", "world", "people", "freestyle"],
    fields: [],
  },
  BUSINESS_CARD: {
    image: "required",
    designs: ["forma", "frame", "iron", "freestyle"],
    fields: [
      {
        id: "scale",
        type: "range",
        label: "Artwork fit",
        unit: "%",
        min: 60,
        max: 100,
        start: 100,
        required: true,
      },
      quantity,
      choice("colour", "Preferred base colour", colours, {
        empty: "As designed",
      }),
      notes,
    ],
  },
  SHOJI_LAMP: {
    image: "own",
    designs: ["wave", "blossom", "mountain", OWN_DESIGN],
    designRequired: true,
    fields: [
      choice("size", "Size", ["Small", "Standard"], { required: true }),
      choice("colour", "Frame colour", colours, { required: true }),
      quantity,
      notes,
    ],
  },
  LITHOPHANE: {
    image: "required",
    designs: [],
    fields: [
      choice("size", "Size", ["Small", "Standard"], { required: true }),
      choice("shape", "Shape", ["Portrait", "Landscape"], { required: true }),
      choice("colour", "Frame colour", colours, { required: true }),
      quantity,
      notes,
    ],
  },
  CUSTOM: {
    image: "optional",
    designs: [],
    fields: [
      {
        id: "idea",
        type: "textarea",
        label: "What would you like us to make?",
        hint: "Tell us what it is, what it is for and roughly how big.",
        max: 1000,
        rows: 5,
        required: true,
      },
      quantity,
      choice("colour", "Preferred colour", [...colours, "Black and white"], {
        empty: "No preference",
      }),
      {
        id: "budget",
        type: "text",
        label: "Your budget (optional)",
        max: 60,
      },
      {
        id: "needed",
        type: "text",
        label: "When do you need it? (optional)",
        max: 60,
      },
    ],
  },
};

export const rulesFor = (id) =>
  Object.hasOwn(catalogue, id) ? catalogue[id] : undefined;

// Whether this order needs a picture: "required", "optional" or "none".
export const pictureFor = (rules, selected) =>
  rules.image !== "own"
    ? rules.image
    : selected === OWN_DESIGN
      ? "required"
      : "none";

// Reads and checks the answers. get(name) returns the raw value.
// Returns { options } when everything is fine, or { error } for the customer.
export function readOptions(id, get) {
  const rules = rulesFor(id);
  if (!rules) return { error: "Choose a valid product." };
  const selected = String(get("selected") ?? "");
  if (selected ? !rules.designs.includes(selected) : rules.designRequired)
    return { error: "Choose one of our designs." };
  const options = { selected };
  for (const field of rules.fields) {
    const text = String(get(field.id) ?? "").trim();
    const name = field.label.replace(" (optional)", "");
    if (!text) {
      if (field.required) return { error: "Please fill in: " + name };
      options[field.id] = "";
    } else if (field.type === "number" || field.type === "range") {
      const n = Number(text);
      if (!Number.isSafeInteger(n) || n < field.min || n > field.max)
        return { error: "Please check: " + name };
      options[field.id] = n;
    } else if (field.type === "select") {
      if (!field.options.includes(text))
        return { error: "Please check: " + name };
      options[field.id] = text;
    } else {
      if (text.length > field.max)
        return { error: `${name}: use up to ${field.max} characters.` };
      options[field.id] = text;
    }
  }
  return { options };
}
