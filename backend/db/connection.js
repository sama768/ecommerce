const mongoose = require('mongoose');

const connection = () => {
    mongoose.connect('mongodb://localhost:27017/ecommerce')
        .then(() => {
            console.log('DB connected');
        })
        .catch((err) => {
            console.log('DB connection error:', err);
        });
};

module.exports = connection;