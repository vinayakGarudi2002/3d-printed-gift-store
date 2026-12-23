import { themes, freestyle, startingPrice, storyPrompt } from "./story.js";
const cardPrompt = `You are my creative partner for designing a personalised Aayam Business Card.
Transform my professional identity, personality or business into a distinctive, memorable and physically printable business card.

PHASE 1 — UNDERSTAND MY IDENTITY
Unless I have supplied sufficient details, begin by naturally asking about my business, profession or personal brand. Let me answer in any language. Ask one question at a time and collect only what you genuinely need. Name or business name, industry, logo, contact details to display, visual personality, symbols and ideas are optional. Avoid lengthy questionnaires. Never invent names, numbers, emails or business details. Preserve my exact spelling and contact information.

PHASE 2 — CREATIVE DESIGN
Think like a premium brand designer. Create an original composition for my identity using creative negative space, integrated illustration, bold typography, asymmetric layouts, meaningful silhouettes, distinctive brand elements, geometry and visual storytelling. Avoid generic templates with a logo above a name and phone number. Design a collectible someone would keep.

PHASE 3 — MANUFACTURING CONSTRAINTS
Bambu Lab A1 Mini, 0.4 mm nozzle and one manual filament change. Landscape single-sided card approximately 85.6 mm wide and 54 mm high with rounded corners. Solid base approximately 1.2 mm thick and raised artwork approximately 0.6 mm high. Exactly two physical height levels. Exactly two colours, pure black base with pure white artwork or the reverse. All foreground artwork at one uniform raised height. No gradients, photographic shading, colour blending, recesses, overlapping raised heights or excessively fine lines. Prefer strokes of at least 0.8 mm and gaps of at least 0.6 mm. Keep lettering large and bold with safe margins. Simplify complex logos while retaining their identity. Avoid excessive text at this physical size.

PHASE 4 — FINAL OUTPUT
Generate a clean, flat, front-facing, undistorted image of the entire card with correct landscape proportions on a plain contrasting background. No hands, unrelated objects, multiple cards, perspective distortion or studio setting. Make it suitable for conversion into a two-level 3D printable model. Exclude manufacturing instructions, dimensions and annotations from the artwork. When approved, remind me to save it and return to https://aayam-aia.pages.dev/#cards

Selected creative direction (inspiration only, adapt freely to my identity):
`;
const examples = [
  {
    id: "forma",
    title: "The First Impression",
    story: "Your work speaks for itself. Let your card do the same.",
    image: "card-forma",
    alt: "FORMA architecture card with a raised white skyline on black",
    direction:
      "Use precise architectural geometry, asymmetric type and a skyline-like silhouette carved out by negative space.",
  },
  {
    id: "frame",
    title: "The Creative Signature",
    story: "A little piece of your creativity, in every introduction.",
    image: "card-frame",
    alt: "Frame by Arin card with black mountains inside a camera aperture",
    direction:
      "Blend a creative tool and a landscape into one expressive black silhouette on white, like mountains in a camera aperture.",
  },
  {
    id: "iron",
    title: "The Bold Identity",
    story: "Built for people who want to be remembered.",
    image: "card-iron",
    alt: "Iron Mile motorcycle workshop card with white raised lettering",
    direction:
      "Draw on the energy of a motorcycle workshop with dynamic diagonals, an iconic silhouette and bold industrial lettering.",
  },
];
export const products = [
  {
    id: "STORY_CIRCLE",
    slug: "circle",
    name: "Story Circle",
    available: true,
    preview: "circle",
    quantity: false,
    examples: themes,
    freestyle,
    prompt: storyPrompt,
    cta: "Create your Story Circle",
    helper: "Copy the prompt. Tell ChatGPT your story.",
    price: "From " + startingPrice + " · Display stand included",
    free: "story",
    intro:
      "A dream, a favourite place, an inside joke or something only you understand. Every story deserves its own dimension.",
    collection: {
      image: "story-collection",
      alt: "Digital mockups of all three Story Circles",
    },
    detail: {
      image: "story-finish-closeup",
      alt: "Raised black artwork on a white Story Circle",
    },
    description:
      "A personalised 3D-printed keepsake with raised artwork in our signature black and white finish.",
    specs: [
      "Approximately 150 mm in diameter",
      "Display stand included",
      "Starting from " + startingPrice,
    ],
    upload: "Check the spelling and make sure the whole circle is visible.",
    chat: "a personalised Story Circle",
    steps: [
      [
        "Tell your story",
        "Copy a prompt, paste it into ChatGPT and share your story in your own words.",
      ],
      [
        "Create your design",
        "Generate and refine your artwork until it feels just right.",
      ],
      [
        "Make it real",
        "Upload your design. We'll review it, confirm your quote and bring your Story Circle to life.",
      ],
    ],
    faq: [
      [
        "Does my Story Circle need a name?",
        "No. Your Story Circle can be entirely visual or include names, dates and messages. It's completely up to you.",
      ],
      [
        "What kind of story can I create?",
        "Anything meaningful to you, from childhood memories and relationships to hobbies, favourite places and dreams.",
      ],
      [
        "Do I need design experience?",
        "No. Copy one of our prompts, paste it into ChatGPT and describe your story in your own words.",
      ],
      [
        "Will my final product look exactly like the generated image?",
        "We review every design for printability. Minor adjustments may be required to preserve detail and produce a clean finish.",
      ],

      [
        "What will I receive?",
        "A personalised 3D-printed Story Circle with a display stand. We review your artwork with you before printing so you can agree on the details and size.",
      ],
      [
        "How much does a keepsake cost?",
        `Story Circles start at ${startingPrice}. Artwork complexity, customisation and delivery affect your final quote. Requesting a quote is free. We share the price and timeline on WhatsApp before you decide.`,
      ],
    ],
  },
  {
    id: "BUSINESS_CARD",
    slug: "cards",
    name: "Business Card",
    available: true,
    preview: "card",
    quantity: true,
    examples,
    freestyle: {
      id: "freestyle",
      direction:
        "Start from scratch and follow my brand identity without imposing a theme.",
    },
    prompt: (t) => cardPrompt + t.direction,
    cta: "Create your Business Card",
    helper: "Copy the prompt. Describe your brand.",
    price: "Custom quote · Based on design and quantity",
    free: "brand",
    intro:
      "Start with your own ideas, from a familiar logo to a completely new visual identity.",
    collection: examples[1],
    detail: examples[2],
    description:
      "A business card that feels like you. Personalised with your identity, brought to life with raised details and a distinctive finish.",
    specs: [
      "Approximately 85.6 × 54 mm · 1.8 mm thick",
      "Rounded corners · Black and white finish",
      "Single-sided, 3D-printed with raised artwork",
      "Your name, logo and contact details",
    ],
    upload:
      "Use a landscape design. Please verify your name and contact details before submitting.",
    chat: "personalised Business Cards",
    steps: [
      [
        "Share your identity",
        "Tell ChatGPT about your business, profession or personal brand using our prompt.",
      ],
      [
        "Create your card",
        "Explore and refine a design that reflects who you are.",
      ],
      [
        "Make it real",
        "Upload your design, select your quantity and receive a personalised quote.",
      ],
    ],
    faq: [
      [
        "Can I use my own logo?",
        "Yes. Include it in your artwork or send a reference on WhatsApp with your request ID.",
      ],
      [
        "Can I customise both colours?",
        "Choose a black base with white artwork or a white base with black artwork.",
      ],
      [
        "What is the size of the card?",
        "Approximately 85.6 × 54 mm and 1.8 mm thick.",
      ],
      [
        "Can I order multiple cards?",
        "Yes. Enter the quantity when uploading your design.",
      ],
      [
        "How is pricing calculated?",
        "We review design complexity and quantity, then confirm your quote and delivery charges.",
      ],
      [
        "Can I request different names for a team?",
        "Mention the variations in your requirements so we can discuss them before quoting.",
      ],
      [
        "Will the printed card match my design?",
        "Fine details may need adjustments for raised printing. We’ll review them with you.",
      ],
      [
        "How do I confirm my contact details?",
        "Check the artwork before submitting and confirm the final details with us on WhatsApp.",
      ],
    ],
  },
];
export const productOf = (s) =>
  products.find((p) => p.id === s?.product_type) || products[0];
export const sharedFaq = [
  [
    "Can I upload my own design?",
    "Yes. Upload your artwork directly and we’ll review its suitability for production. Choose a clear, front-facing black-and-white design you have permission to use. Keep lines bold and check all the spelling. We’ll flag details that may be too fine to print.",
  ],
  [
    "Where do you deliver?",
    "Currently we deliver within Maharashtra, including Mumbai. We confirm your exact delivery address and timing with you on WhatsApp.",
  ],
  [
    "How do I pay and track my order?",
    "Confirm your quote and delivery location with us on WhatsApp. Pay 50% by UPI before printing and the balance before dispatch. We check payments manually. Track progress in My Creations.",
  ],
  [
    "Who can see my design?",
    "The preview stays on this device until submission. Your artwork is stored privately for you and Aayam. Contact us on WhatsApp about changes or deletion.",
  ],
];
