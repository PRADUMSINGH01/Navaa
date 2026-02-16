import { config } from "dotenv";
import { resolve } from "path";

// Load env vars explicitly
const envPath = resolve(process.cwd(), ".env.local");
console.log(`Loading env from: ${envPath}`);
config({ path: envPath });

const categories = [
    { name: "Kurtis", slug: "kurtis", description: "Elegant everyday wear" },
    { name: "Kurta Sets", slug: "kurta-sets", description: "Complete ethnic ensembles" },
    { name: "Bottom Wear", slug: "bottom-wear", description: "Comfortable palazzos and pants" },
    { name: "Dresses", slug: "dresses", description: "Indo-western fusion dresses" },
    { name: "Sarees", slug: "sarees", description: "Traditional six yards of grace" },
];

const COLORS = ["Red", "Blue", "Green", "Pink", "Yellow", "Black", "White", "Gold"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const TAGS = ["New Arrivals", "Bestseller", "Sale", "Wedding", "Office Wear", "Casual"];

// Helper to get random items from an array
const getRandom = <T>(arr: T[], count: number = 1): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

const getRandomInt = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Base product data to generate variations from
const productTemplates = [
    {
        namePrefix: "Embroidered Anarkali",
        category: "kurtis",
        basePrice: 2000,
        images: ["https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Floral Print Straight",
        category: "kurtis",
        basePrice: 800,
        images: ["https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Festive Silk",
        category: "kurta-sets",
        basePrice: 4000,
        images: ["https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Cotton Palazzo",
        category: "bottom-wear",
        basePrice: 600,
        images: ["https://images.unsplash.com/photo-1623608753234-58673a901031?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Georgette Maxi",
        category: "dresses",
        basePrice: 1500,
        images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Banarasi Silk",
        category: "sarees",
        basePrice: 5000,
        images: ["https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Chikankari",
        category: "kurtis",
        basePrice: 1200,
        images: ["https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=1000&auto=format&fit=crop"],
    },
    {
        namePrefix: "Velvet Party",
        category: "kurta-sets",
        basePrice: 3500,
        images: ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop"],
    }
];

async function seed() {
    // Check Env
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
    const privateKey = process.env.FIREBASE_PRIVATE_KEY;

    if (!projectId || !clientEmail || !privateKey) {
        console.error("❌ Mising Env Vars:", {
            hasProjectId: !!projectId,
            hasClientEmail: !!clientEmail,
            hasPrivateKey: !!privateKey
        });
        process.exit(1);
    }

    console.log(`Connecting to Project ID: ${projectId}`);

    // Dynamic import to ensure env vars are loaded first
    const { db } = await import("../lib/firebase-admin");

    console.log("Seeding Firestore with Professional Schema...");

    try {
        // 1. Seed Categories
        console.log("Seeding Categories...");
        const catBatch = db.batch();
        for (const cat of categories) {
            const ref = db.collection("categories").doc(cat.slug);
            catBatch.set(ref, { ...cat, createdAt: new Date() });
        }
        await catBatch.commit();
        console.log("Categories seeded.");

        // 2. Generate and Seed Products
        console.log("Generating products...");
        const productsToSeed: any[] = [];

        // Generate ~40 products
        for (let i = 0; i < 40; i++) {
            const template = productTemplates[i % productTemplates.length];
            const color = getRandom(COLORS)[0]; // Pick one primary color
            const sizes = getRandom(SIZES, getRandomInt(3, 6)); // Random available sizes
            const tags = getRandom(TAGS, getRandomInt(1, 2)); // Random 1-2 tags

            // Adjust price slightly for randomness
            const price = template.basePrice + getRandomInt(-200, 500);

            // Create a unique name
            const name = `${template.namePrefix} ${color} ${template.category === 'sarees' ? 'Saree' : template.category === 'bottom-wear' ? 'Pants' : 'Kurta'}`;
            const slug = name.toLowerCase().replace(/ /g, "-") + `-${getRandomInt(100, 999)}`;

            // Build Product Object
            const product = {
                name: name,
                slug: slug,
                description: `Experience elegance with our ${name}. Crafted with premium fabric, this piece is perfect for your wardrobe.`,
                price: price,
                category: template.category,
                images: template.images, // In a real scenario, we'd vary images by color
                colors: [color], // For filtering
                sizes: sizes, // For filtering
                tags: tags, // For filtering
                variants: sizes.map(size => ({ size, color, stock: getRandomInt(0, 20) })), // Detailed variants
                isFeatured: Math.random() > 0.8, // 20% chance to be featured
                createdAt: new Date(),
            };

            productsToSeed.push(product);
        }

        // Batch write products
        console.log(`Seeding ${productsToSeed.length} products...`);
        const prodBatch = db.batch();
        for (const prod of productsToSeed) {
            const ref = db.collection("products").doc(prod.slug);
            prodBatch.set(ref, prod);
        }
        await prodBatch.commit();
        console.log("Products seeded successfully.");

        console.log("Seed completed!");
        process.exit(0);
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
}

seed();
