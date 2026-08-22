const mongoose = require('mongoose');
const { seedProductsIfEmpty } = require('../seed/products.seed.js');

const connection = () => {
    mongoose.connect('mongodb://localhost:27017/ecommerce')
        .then(async () => {
            console.log('DB connected');
            await seedProductsIfEmpty();
        })
        .catch((err) => {
            console.log('DB connection error:', err);
        });
};

module.exports = connection;