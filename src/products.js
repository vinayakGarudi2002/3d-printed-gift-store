// The words and pictures of every product. The order form comes from
// supabase/functions/_shared/catalogue.js. How to add a product: README.md.
//
// flow decides how a customer starts:
//   design  copy a prompt, make the artwork, upload it
//   photo   upload a photo
//   choose  pick one of our designs, nothing to upload
//   custom  describe an idea, picture optional
import { rulesFor } from "../supabase/functions/_shared/catalogue.js";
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
const ownDesign = [
  "Can I upload my own design?",
  "Yes. Upload your artwork directly and we’ll review its suitability for production. Choose a clear, front-facing black-and-white design you have permission to use. Keep lines bold and check all the spelling. We’ll flag details that may be too fine to print.",
];
const lamps = [
  {
    id: "wave",
    title: "Ocean Wave",
    story: "A rolling sea that comes alive when the light goes on.",
    image: "lamp-wave",
    alt: "Black shoji lamp with white glowing panels showing a tall wave and blossom",
  },
  {
    id: "blossom",
    title: "Blossom Branch",
    story: "Spring on your table, all year long.",
    image: "lamp-blossom",
    alt: "Black shoji lamp with white glowing panels showing a blossom branch and bamboo",
  },
  {
    id: "mountain",
    title: "Quiet Mountains",
    story: "Two peaks, a still lake and a calm evening.",
    image: "lamp-mountain",
    alt: "Black shoji lamp with white glowing panels showing mountains, a lake and bamboo",
  },
];
const lithophanes = [
  {
    id: "couple",
    title: "Someone Special",
    story: "Our bench, our tree, our evening.",
    image: "litho-bench",
    alt: "Backlit photo panel in a black frame showing two people on a bench under a tree",
  },
  {
    id: "place",
    title: "A Place You Love",
    story: "The lake we promised to go back to.",
    image: "litho-lake",
    alt: "Wide backlit photo panel in a black frame showing a mountain lake",
  },
  {
    id: "city",
    title: "A Night to Remember",
    story: "The city, the moon and nowhere to be.",
    image: "litho-city",
    alt: "Backlit photo panel in a black frame showing a city skyline at night",
  },
];
export const products = [
  {
    id: "STORY_CIRCLE",
    slug: "circle",
    name: "Story Circle",
    available: true,
    flow: "design",
    preview: "circle",
    tile: themes[0],
    short: "Your story as raised art, on its own stand.",
    from: "From " + startingPrice,
    sheet: "Tell ChatGPT your story and create your design.",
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
      ownDesign,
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
    flow: "design",
    preview: "card",
    tile: {
      image: "card-tile",
      alt: "A white and a black raised business card",
    },
    short: "Your name and logo, raised so people can feel it.",
    from: "Custom quote",
    sheet: "Describe your brand and create your card.",
    discuss: "Discuss your cards on WhatsApp",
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
      ownDesign,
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
  {
    id: "SHOJI_LAMP",
    slug: "lamps",
    name: "Shoji Lamp",
    available: true,
    flow: "choose",
    preview: "plain",
    tile: lamps[0],
    short: "A soft night light with picture panels.",
    from: "Custom quote",
    examples: lamps,
    cta: "Choose this lamp",
    helper: "Pick a design, a size and a frame colour.",
    price: "Custom quote · Based on size and quantity",
    free: "picture",
    intro:
      "A temple, your pet, your home town. Tell us what you want on the panels and we’ll tell you if we can make it.",
    collection: lamps[1],
    detail: lamps[2],
    description:
      "A table lamp inspired by Japanese paper lanterns. White panels carry black artwork and glow softly when the light is on.",
    specs: [
      "Small, about 12 cm tall, or Standard, about 17 cm tall",
      "Black or white frame, white panels, black artwork",
      "Made for a low-voltage USB LED light",
    ],
    upload: "Choose your design and tell us how you would like it.",
    ask: "Order your lamp",
    ready: "Choose a design and we’ll send you a quote.",
    chat: "a Shoji Lamp",
    discuss: "Ask about lamps on WhatsApp",
    steps: [
      ["Choose your lamp", "Pick a design, a size and a frame colour."],
      ["Get your quote", "We check your order and confirm the price with you."],
      ["Light it up", "We print, assemble and deliver your lamp."],
    ],
    faq: [
      [
        "Is the light included?",
        "We confirm the light and the plug type with your quote. The lamp is made for a low-voltage USB LED light. Please never use a mains bulb in it.",
      ],
      [
        "Can I have my own picture on the panels?",
        "Yes, if it can be printed well. Send us your idea with a custom request and we’ll check it.",
      ],
      [
        "Which colours can I choose?",
        "The frame comes in black or white. The panels are white with black artwork.",
      ],
    ],
  },
  {
    id: "LITHOPHANE",
    slug: "lithophanes",
    name: "Photo Lithophane",
    available: true,
    flow: "photo",
    preview: "panel",
    tile: lithophanes[0],
    short: "Your photo, hidden in white until light shines through.",
    from: "Custom quote",
    examples: lithophanes,
    cta: "Upload your photo",
    helper: "Send one clear photo. We do the rest.",
    price: "Custom quote · Based on size and quantity",
    free: "shape",
    intro:
      "A photo lamp, a set of panels or something bigger. Tell us your idea and we’ll tell you if we can make it.",
    collection: lithophanes[1],
    detail: lithophanes[2],
    description:
      "A lithophane is a thin white panel with your photo printed as thick and thin areas. Put a light behind it and the photo appears in soft shades of grey.",
    specs: [
      "Small, about 10 × 7.5 cm, or Standard, about 15 × 10 cm",
      "White photo panel with a black or white frame",
      "Needs a light or a bright window behind it",
    ],
    upload:
      "Choose a clear, bright photo with the faces close to the camera. Colour photos are fine. They print in shades of grey.",
    ask: "Send your photo",
    ready: "Send us your favourite photo and we’ll take it from here.",
    chat: "a Photo Lithophane",
    discuss: "Ask about photos on WhatsApp",
    steps: [
      ["Send your photo", "Upload one clear photo and choose a size."],
      [
        "Get your quote",
        "We check the photo, suggest changes if needed and confirm the price.",
      ],
      ["See it glow", "We print your panel, frame it and deliver it."],
    ],
    faq: [
      [
        "Which photos work best?",
        "Bright, sharp photos with a clear subject. Very dark or blurred photos lose detail. We tell you before printing if a photo will not work.",
      ],
      [
        "Will it be in colour?",
        "No. The panel is white and the photo shows in shades of grey when light shines through it.",
      ],
      [
        "Is the light included?",
        "We confirm this with your quote. The panel also works in front of a bright window.",
      ],
    ],
  },
  {
    id: "CUSTOM",
    slug: "custom",
    name: "Custom Request",
    available: true,
    listed: false,
    flow: "custom",
    preview: "plain",
    examples: [],
    ideas: [
      "A name plate for your door",
      "A trophy or medal for your event",
      "A key ring with your logo",
      "A gift that no shop sells",
    ],
    headline: "Have something else in mind?",
    cta: "Describe your idea",
    helper: "A picture helps, but you don’t need one.",
    price: "Free to ask · We reply with a price or tell you why we can’t",
    upload:
      "Tell us what you have in mind. We check every request before you pay anything.",
    ask: "Tell us your idea",
    chat: "a custom 3D printed piece",
    discuss: "Talk to us on WhatsApp",
    submit: "Send my request",
    steps: [
      [
        "Describe it",
        "Tell us what you want, the size and when you need it. Add a picture if you have one.",
      ],
      [
        "We check it",
        "We look at whether it can be printed well. We may ask you for a change.",
      ],
      [
        "You decide",
        "If we can make it, you get a price. If we can’t, we tell you why. You pay nothing until you agree.",
      ],
    ],
    faq: [
      [
        "What can you make?",
        "Most solid pieces up to about 17 cm on each side. Bigger pieces can be made in parts. We print in black and white today.",
      ],
      [
        "What do you not make?",
        "We don’t make weapons or parts of weapons, copies of branded products or characters without permission, or anything unsafe.",
      ],
    ],
  },
];
for (const product of products) product.rules = rulesFor(product.id);
// Products shown in the catalogue. Custom requests have their own section.
export const listed = products.filter((p) => p.available && p.listed !== false);
export const productOf = (s) =>
  products.find((p) => p.id === (s?.product_type || "STORY_CIRCLE")) || {
    // A product that was removed from the site. Old requests still open.
    ...products.find((p) => p.id === "CUSTOM"),
    name: "Aayam piece",
  };
export const homeSteps = [
  [
    "Choose a product",
    "Pick something from the shop, or describe an idea of your own.",
  ],
  [
    "Make it yours",
    "Add your story, your photo or your choices. We check every request by hand.",
  ],
  [
    "Approve and relax",
    "Agree the price on WhatsApp. We print it and deliver it to you.",
  ],
];
export const sharedFaq = [
  [
    "Where do you deliver?",
    "Currently we deliver within Maharashtra, including Mumbai. We confirm your exact delivery address and timing with you on WhatsApp.",
  ],
  [
    "How do I pay and track my order?",
    "Confirm your quote and delivery location with us on WhatsApp. Pay 50% by UPI before printing and the balance before dispatch. We check payments manually. Track progress in My Creations.",
  ],
  [
    "Who can see what I send?",
    "Your picture stays on this device until submission. Your pictures and details are stored privately for you and Aayam. Contact us on WhatsApp about changes or deletion.",
  ],
];
