const mongoose = require('mongoose');
const Product = require('../models/product.model.js');

// Reliable placeholder images (no external hotlinking / licensing concerns).
// Each product gets a distinct color + label so they're easy to tell apart in the UI.
const image = (label, bg, fg) =>
    `https://placehold.co/600x600/${bg}/${fg}?text=${encodeURIComponent(label)}`;

const sampleProducts = [
    {
        title: 'iPhone 15',
        description: 'Apple iPhone 15 with a 6.1" Super Retina XDR display, A16 Bionic chip and a 48MP main camera.',
        price: 799,
        discountPercentage: 0,
        rating: 4.6,
        stock: 25,
        brand: 'Apple',
        category: 'Smartphones',
        thumbnail: image('iPhone 15', '1d1d1f', 'ffffff'),
        images: [image('iPhone 15', '1d1d1f', 'ffffff')]
    },
    {
        title: 'iPhone 15 Pro',
        description: 'Apple iPhone 15 Pro featuring a titanium design, A17 Pro chip and a 48MP Pro camera system.',
        price: 999,
        discountPercentage: 5,
        rating: 4.8,
        stock: 18,
        brand: 'Apple',
        category: 'Smartphones',
        thumbnail: image('iPhone 15 Pro', '2b2b2f', 'ffffff'),
        images: [image('iPhone 15 Pro', '2b2b2f', 'ffffff')]
    },
    {
        title: 'iPhone 16',
        description: 'Apple iPhone 16 with an improved A18 chip, Camera Control button and all-day battery life.',
        price: 899,
        discountPercentage: 0,
        rating: 4.7,
        stock: 20,
        brand: 'Apple',
        category: 'Smartphones',
        thumbnail: image('iPhone 16', '111111', 'ffffff'),
        images: [image('iPhone 16', '111111', 'ffffff')]
    },
    {
        title: 'Samsung Galaxy S24',
        description: 'Samsung Galaxy S24 with a 6.2" Dynamic AMOLED 2X display, Snapdragon 8 Gen 3 and Galaxy AI features.',
        price: 799,
        discountPercentage: 10,
        rating: 4.5,
        stock: 30,
        brand: 'Samsung',
        category: 'Smartphones',
        thumbnail: image('Galaxy S24', '5a2d82', 'ffffff'),
        images: [image('Galaxy S24', '5a2d82', 'ffffff')]
    },
    {
        title: 'Samsung Galaxy S24 Ultra',
        description: 'Samsung Galaxy S24 Ultra with a built-in S Pen, 200MP camera and a titanium frame.',
        price: 1299,
        discountPercentage: 8,
        rating: 4.9,
        stock: 15,
        brand: 'Samsung',
        category: 'Smartphones',
        thumbnail: image('Galaxy S24 Ultra', '3b1f5c', 'ffffff'),
        images: [image('Galaxy S24 Ultra', '3b1f5c', 'ffffff')]
    },
    {
        title: 'Google Pixel 9',
        description: 'Google Pixel 9 with the Tensor G4 chip, a clean Android experience and standout computational photography.',
        price: 699,
        discountPercentage: 0,
        rating: 4.4,
        stock: 22,
        brand: 'Google',
        category: 'Smartphones',
        thumbnail: image('Pixel 9', '174ea6', 'ffffff'),
        images: [image('Pixel 9', '174ea6', 'ffffff')]
    },
    {
        title: 'Xiaomi 14',
        description: 'Xiaomi 14 with Leica-tuned cameras, a Snapdragon 8 Gen 3 chip and 90W fast charging.',
        price: 649,
        discountPercentage: 12,
        rating: 4.3,
        stock: 27,
        brand: 'Xiaomi',
        category: 'Smartphones',
        thumbnail: image('Xiaomi 14', 'e05d00', 'ffffff'),
        images: [image('Xiaomi 14', 'e05d00', 'ffffff')]
    },
    {
        title: 'OnePlus 12',
        description: 'OnePlus 12 with a 2K LTPO display, Snapdragon 8 Gen 3 and 100W SUPERVOOC fast charging.',
        price: 729,
        discountPercentage: 0,
        rating: 4.5,
        stock: 19,
        brand: 'OnePlus',
        category: 'Smartphones',
        thumbnail: image('OnePlus 12', 'b30000', 'ffffff'),
        images: [image('OnePlus 12', 'b30000', 'ffffff')]
    }
];

/**
 * Seeds sample phone products, but only if the collection is currently empty.
 * Safe to call every time the server starts - it will never duplicate or
 * overwrite existing products.
 */
async function seedProductsIfEmpty() {

    try {

        const count = await Product.countDocuments();

        if (count > 0) {
            return;
        }

        await Product.insertMany(sampleProducts);

        console.log(`Seeded ${sampleProducts.length} sample products.`);

    } catch (error) {

        console.log('Product seeding skipped due to an error:', error.message);

    }
}

// Allow running directly: `node seed/products.seed.js`
if (require.main === module) {

    mongoose.connect('mongodb://localhost:27017/ecommerce')
        .then(async () => {

            const count = await Product.countDocuments();

            if (count > 0) {
                console.log(`Products collection already has ${count} document(s). Nothing to do.`);
            } else {
                await Product.insertMany(sampleProducts);
                console.log(`Seeded ${sampleProducts.length} sample products.`);
            }

            await mongoose.disconnect();
            process.exit(0);

        })
        .catch((error) => {
            console.log('Seeding failed:', error.message);
            process.exit(1);
        });
}

module.exports = { seedProductsIfEmpty, sampleProducts };
