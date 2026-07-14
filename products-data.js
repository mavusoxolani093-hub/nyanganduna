/* Shared static product data for the site.
   Used by products.html, product.html, and cart.html. */

const PRODUCTS = [
    {
        id: "inner-peace-oil",
        name: "Umuthi Wokuthu'a",
        sub: "Steadiness & Focus Oil",
        category: "oils",
        price: 250,
        featured: true,
        image: "assets/products/oil.svg",
        description: "A traditional oil prepared for steadiness, focus and resolve when pressure, confusion or repeated setbacks make it difficult to act. Use as directed during prayer or before important decisions."
    },
    {
        id: "protection-powder",
        name: "Inhlosi Protection Powder",
        sub: "Spiritual Protection",
        category: "powders",
        price: 180,
        featured: true,
        image: "assets/products/powder.svg",
        description: "Traditional protection powder prepared for cleansing unwanted influences and strengthening spiritual boundaries around the person, home or workplace."
    },
    {
        id: "cleansing-bundle",
        name: "Ancestral Cleansing Bundle",
        sub: "Smoke Cleansing",
        category: "bundles",
        price: 220,
        featured: true,
        image: "assets/products/bundle.svg",
        description: "A bundle of cleansing herbs used to clear a heavy home or workplace, remove stagnant influences and prepare the space for ancestral prayer."
    },
    {
        id: "grounding-oil",
        name: "Umuthi Wempilo",
        sub: "Work & Opportunity Oil",
        category: "oils",
        price: 280,
        image: "assets/products/oil.svg",
        description: "An oil prepared for work, business and opportunity matters where roads feel blocked. Use with prayer while continuing the practical effort your goal requires."
    },
    {
        id: "clarity-powder",
        name: "Inhlamvu Yokukhanya",
        sub: "Road-Opening Powder",
        category: "powders",
        price: 160,
        image: "assets/products/powder.svg",
        description: "A traditional powder for road-opening, clearer decisions and movement after repeated delays. Use only according to the provided instructions."
    },
    {
        id: "lineage-bundle",
        name: "Lineage Honouring Bundle",
        sub: "Ancestral Connection",
        category: "bundles",
        price: 320,
        image: "assets/products/bundle.svg",
        description: "A prepared bundle of impepho and indigenous herbs for ancestral acknowledgement, family matters and strengthening the connection to the lineage."
    },
    {
        id: "amber-stone",
        name: "Amber Stone",
        sub: "Protection Crystal",
        category: "stones",
        price: 140,
        image: "assets/products/stone.svg",
        description: "A polished amber stone traditionally kept for protection and strengthening. Carry it close or place it near the entrance of the home or business."
    },
    {
        id: "obsidian-stone",
        name: "Black Obsidian",
        sub: "Blockage-Breaking Stone",
        category: "stones",
        price: 190,
        image: "assets/products/stone.svg",
        description: "A grounding stone used during work focused on stubborn blockages, protection and breaking repeated negative patterns. Cleanse it regularly with smoke."
    },
    {
        id: "impepho-herb",
        name: "Impepho Dried Herb",
        sub: "Sacred Herb",
        category: "herbs",
        price: 90,
        image: "assets/products/herb.svg",
        description: "Traditional impepho, dried and prepared for ancestral prayer, consultation and household cleansing. Use with respect and proper ventilation."
    },
    {
        id: "white-sage",
        name: "White Sage",
        sub: "Cleansing Herb",
        category: "herbs",
        price: 110,
        image: "assets/products/herb.svg",
        description: "A white sage bundle for clearing a heavy space before prayer or protective work. Use respectfully and with proper ventilation."
    },
    {
        id: "rose-oil",
        name: "Umuthi Wothando",
        sub: "Relationship Restoration Oil",
        category: "oils",
        price: 260,
        image: "assets/products/oil.svg",
        description: "Rose and traditional herbs prepared for reconciliation, restored communication and willing relationship work. It is not intended to force or control another person."
    },
    {
        id: "rooting-powder",
        name: "Imithi Yamandla",
        sub: "Strength & Authority Powder",
        category: "powders",
        price: 170,
        image: "assets/products/powder.svg",
        description: "A rooting powder prepared for strength, resolve and personal authority in demanding work, business or family situations."
    },
    {
        id: "rose-quartz",
        name: "Rose Quartz",
        sub: "Reconciliation Stone",
        category: "stones",
        price: 130,
        image: "assets/products/stone.svg",
        description: "A rose quartz used in willing reconciliation work and the restoration of respectful communication. Keep it in a clean, private place."
    },
    {
        id: "new-moon-bundle",
        name: "New Moon Bundle",
        sub: "Road-Opening Ritual",
        category: "bundles",
        price: 290,
        image: "assets/products/bundle.svg",
        description: "A road-opening bundle for stalled plans, delayed opportunities and serious new beginnings. Includes impepho, a candle and a prepared stone."
    }
];

const CATEGORIES = [
    { id: "all", label: "All" },
    { id: "oils", label: "Oils" },
    { id: "powders", label: "Powders" },
    { id: "bundles", label: "Bundles" },
    { id: "stones", label: "Stones" },
    { id: "herbs", label: "Herbs" }
];

const getProductById = (id) => PRODUCTS.find((p) => p.id === id);
const formatPrice = (amount) => `R${amount}`;
