const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        minlength: 2
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    discountPercentage: {
        type: Number,
        default: 0
    },

    rating: {
        type: Number,
        default: 0
    },

    stock: {
        type: Number,
        default: 0
    },

    brand: String,

    category: String,

    thumbnail: String,

    images: [String]

});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;